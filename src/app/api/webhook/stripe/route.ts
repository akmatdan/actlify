import { headers } from "next/headers";
import { NextRequest, NextResponse } from "next/server";
import Stripe from "stripe";
import { client } from "@/lib/prisma"; // Assuming prisma client is here
import { Plan, SUBSCRIPTION_PLAN } from "@prisma/client"; // Import Plan enum AND SUBSCRIPTION_PLAN
import { revalidatePath } from "next/cache"; // <-- Import revalidatePath

// Initialize Stripe (ensure STRIPE_SECRET_KEY is in your .env)
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: "2024-09-30.acacia", // Use the specific version from type error
  typescript: true,
});

// Get the webhook secret from environment variables
const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET!;

// Define Price ID to Plan mapping (replace with your actual Price IDs from .env)
const priceIdToPlanMap: Record<string, Plan> = {
  [process.env.NEXT_PUBLIC_STRIPE_PRO_MONTHLY_PRICE_ID || ""]: Plan.PRO,
  [process.env.NEXT_PUBLIC_STRIPE_BUSINESS_MONTHLY_PRICE_ID || ""]:
    Plan.BUSINESS,
  // Add other plans like ENTERPRISE if they have specific price IDs
};

export async function POST(req: NextRequest) {
  const body = await req.text(); // Get the raw request body as text
  const signature = headers().get("stripe-signature");

  if (!signature) {
    console.error("🔴 Stripe webhook error: Missing signature");
    return NextResponse.json(
      { error: "Missing stripe-signature header" },
      { status: 400 }
    );
  }

  if (!webhookSecret) {
    console.error("🔴 Stripe webhook error: Webhook secret not configured");
    return NextResponse.json(
      { error: "Webhook secret not configured" },
      { status: 500 }
    );
  }

  let event: Stripe.Event;

  try {
    event = stripe.webhooks.constructEvent(body, signature, webhookSecret);
    console.log(`✅ Stripe Webhook Received: ${event.type}`);
  } catch (err) {
    const errorMessage = err instanceof Error ? err.message : "Unknown error";
    console.error(
      `🔴 Stripe webhook signature verification failed: ${errorMessage}`
    );
    return NextResponse.json(
      { error: `Webhook Error: ${errorMessage}` },
      { status: 400 }
    );
  }

  // --- Handle Specific Stripe Events ---

  try {
    switch (event.type) {
      case "checkout.session.completed": {
        const session = event.data.object as Stripe.Checkout.Session;
        console.log("🛒 Checkout Session Completed:", session.id);

        // 1. Retrieve user ID from session metadata
        const clerkUserId = session.metadata?.clerkUserId;

        if (!clerkUserId) {
          console.error(
            "🔴 Webhook Error: Missing clerkUserId in checkout session metadata",
            session.id
          );
          break; // Don't proceed without user identifier
        }

        // 2. Get subscription and customer details
        const subscriptionId = session.subscription;
        const customerId = session.customer;

        if (
          typeof subscriptionId !== "string" ||
          typeof customerId !== "string"
        ) {
          console.error(
            `🔴 Webhook Error: Subscription ID (${subscriptionId}) or Customer ID (${customerId}) missing/invalid for session ${session.id}`
          );
          break;
        }

        // 3. Fetch the full subscription object to get plan details and period end
        const subscription = await stripe.subscriptions.retrieve(
          subscriptionId
        );

        // 4. Determine the plan based on the priceId
        const priceId = subscription.items.data[0]?.price.id;
        const plan = priceId ? priceIdToPlanMap[priceId] : Plan.FREE; // Default to FREE if priceId is unknown

        if (!priceId || plan === Plan.FREE) {
          console.warn(
            `⚠️ Webhook Warning: Could not determine valid plan from priceId (${priceId}) for subscription ${subscription.id}. User will remain on FREE.`
          );
          // Decide if you want to break here or still update other stripe fields for the user
        }

        console.log(` Determined Plan: ${plan} for priceId: ${priceId}`);

        // 5. Update User record in Prisma database
        try {
          const updatedUser = await client.user.update({
            where: { clerkid: clerkUserId },
            data: {
              plan: plan, // Update the plan based on the map
              stripeSubscriptionId: subscription.id,
              stripeCustomerId: customerId,
              stripePriceId: priceId, // Store the price ID associated with the subscription item
              stripeCurrentPeriodEnd: new Date(
                subscription.current_period_end * 1000
              ),
              stripeSubscriptionStatus: subscription.status, // Store status like 'active'
              aiAnalyticsUsage: 0, // Optionally reset usage on upgrade
            },
            select: {
              id: true,
              plan: true,
              workspace: { select: { id: true }, take: 1 },
            },
          });

          // --- START ADDITION: Logging before Subscription update ---
          console.log(
            `[Webhook: checkout.completed] Attempting to upsert Subscription for userId: ${updatedUser.id} with plan: ${plan} and customerId: ${customerId}`
          );
          // --- END ADDITION ---

          // 6. Also Create or Update the corresponding Subscription record
          await client.subscription.upsert({
            where: { userId: updatedUser.id }, // Find subscription by userId
            update: {
              plan: plan as SUBSCRIPTION_PLAN,
              customerId: customerId,
            },
            create: {
              userId: updatedUser.id,
              plan: plan as SUBSCRIPTION_PLAN,
              customerId: customerId,
            },
          });

          // --- START ADDITION: Logging after Subscription update ---
          console.log(
            `[Webhook: checkout.completed] Successfully upserted Subscription for userId: ${updatedUser.id}`
          );
          // --- END ADDITION ---

          // 7. Revalidate Billing Page Cache
          if (updatedUser.workspace && updatedUser.workspace[0]?.id) {
            const workspaceId = updatedUser.workspace[0].id;
            revalidatePath(`/dashboard/${workspaceId}/billing`);
            console.log(
              `✅ Revalidated path: /dashboard/${workspaceId}/billing`
            );
          } else {
            // Also revalidate general dashboard if workspace ID not found (less targeted)
            revalidatePath("/dashboard");
            console.warn(
              `⚠️ Could not find workspace ID for user ${clerkUserId}, revalidated /dashboard instead.`
            );
          }

          console.log(
            `✅ User ${clerkUserId} (DB ID: ${updatedUser.id}) and Subscription record updated to ${updatedUser.plan} plan.` // Updated log
          );
        } catch (dbError) {
          console.error(
            `🔴 Webhook DB Error: Failed to update user ${clerkUserId} or subscription for session ${session.id}:`, // Updated log
            dbError
          );
          // If the DB update fails, the webhook might retry. Consider specific error handling.
          throw dbError; // Re-throw to trigger 500 response and potential Stripe retry
        }
        break;
      }

      case "customer.subscription.updated": {
        const subscription = event.data.object as Stripe.Subscription;
        console.log(
          "🔄 Customer Subscription Updated:",
          subscription.id,
          "Status:",
          subscription.status
        );

        // --- TODO: Handle subscription changes (plan change, cancellation, reactivation) ---
        // 1. Find user by stripeSubscriptionId OR stripeCustomerId
        const user = await client.user.findFirst({
          where: {
            OR: [
              { stripeSubscriptionId: subscription.id },
              { stripeCustomerId: subscription.customer as string },
            ],
          },
          select: { id: true, clerkid: true },
        });

        if (!user) {
          console.error(
            `🔴 Webhook Error: User not found for updated subscription ${subscription.id} or customer ${subscription.customer}`
          );
          break;
        }

        // 2. Determine new plan based on priceId
        const priceId = subscription.items.data[0]?.price.id;
        const plan = priceId ? priceIdToPlanMap[priceId] : Plan.FREE;

        if (!priceId) {
          console.warn(
            `⚠️ Webhook Warning: Could not determine plan from priceId (${priceId}) for updated subscription ${subscription.id}.`
          );
        }

        // 3. Update User record
        try {
          const updatedUser = await client.user.update({
            where: { id: user.id },
            data: {
              plan: plan, // Update plan if it changed
              stripePriceId: priceId,
              stripeCurrentPeriodEnd: new Date(
                subscription.current_period_end * 1000
              ),
              stripeSubscriptionStatus: subscription.status, // Update status ('active', 'past_due', 'canceled', etc.)
            },
            select: {
              id: true,
              clerkid: true,
              workspace: { select: { id: true }, take: 1 },
            },
          });

          // --- START ADDITION: Logging before Subscription update ---
          console.log(
            `[Webhook: subscription.updated] Attempting to updateMany Subscription for userId: ${
              user.id
            } with plan: ${plan} and customerId: ${
              subscription.customer as string
            }`
          );
          // --- END ADDITION ---

          // 4. Also update the corresponding Subscription record
          await client.subscription.updateMany({
            where: { userId: user.id }, // Find subscription(s) linked to this user
            data: {
              plan: plan as SUBSCRIPTION_PLAN, // Update the plan
              customerId: subscription.customer as string, // Update customer ID
            },
          });

          // --- START ADDITION: Logging after Subscription update ---
          console.log(
            `[Webhook: subscription.updated] Successfully updated Subscription record(s) for userId: ${user.id}`
          );
          // --- END ADDITION ---

          // 5. Revalidate Billing Page Cache
          if (updatedUser.workspace && updatedUser.workspace[0]?.id) {
            const workspaceId = updatedUser.workspace[0].id;
            revalidatePath(`/dashboard/${workspaceId}/billing`);
            console.log(
              `✅ Revalidated path: /dashboard/${workspaceId}/billing`
            );
          } else {
            // Also revalidate general dashboard if workspace ID not found (less targeted)
            revalidatePath("/dashboard");
            console.warn(
              `⚠️ Could not find workspace ID for user ${updatedUser.clerkid}, revalidated /dashboard instead.`
            );
          }

          console.log(
            `✅ User ${user.clerkid} and associated Subscription record(s) for ${subscription.id} status updated to ${subscription.status}, plan: ${plan}.` // Updated log message
          );
        } catch (dbError) {
          console.error(
            `🔴 Webhook DB Error: Failed to update user ${user.clerkid} or subscription for updated subscription ${subscription.id}:`, // Updated log message
            dbError
          );
          throw dbError; // Re-throw
        }
        break;
      }

      case "customer.subscription.deleted": {
        const subscription = event.data.object as Stripe.Subscription;
        console.log("🗑️ Customer Subscription Deleted:", subscription.id);

        // --- TODO: Handle subscription cancellation ---
        // 1. Find user by stripeSubscriptionId
        try {
          const updatedUser = await client.user.update({
            where: { stripeSubscriptionId: subscription.id },
            data: {
              // Set plan back to FREE - check if subscription.cancel_at_period_end is true first?
              // If cancel_at_period_end is true, maybe only update the status now and downgrade plan when period ends?
              // Simpler approach: Downgrade immediately upon deletion event.
              plan: Plan.FREE,
              stripeSubscriptionId: null,
              stripePriceId: null,
              stripeCurrentPeriodEnd: null, // Clear period end
              stripeSubscriptionStatus: subscription.status, // Store final status like 'canceled'
            },
            select: { id: true, clerkid: true },
          });
          console.log(
            `✅ User ${updatedUser.clerkid} subscription ${subscription.id} marked as deleted, plan set to FREE.`
          );
        } catch (dbError: any) {
          if (dbError.code === "P2025") {
            // Prisma error code for record not found
            console.warn(
              `⚠️ Webhook Warning: User with subscription ${subscription.id} not found for deletion update (already processed or non-existent).`
            );
          } else {
            console.error(
              `🔴 Webhook DB Error: Failed to update user for deleted subscription ${subscription.id}:`,
              dbError
            );
            throw dbError; // Re-throw other errors
          }
        }
        break;
      }

      // ... handle other event types (e.g., invoice.payment_failed) as needed

      default:
        console.log(`Unhandled Stripe event type: ${event.type}`);
    }
  } catch (error) {
    console.error(`🔴 Error handling Stripe event ${event.type}:`, error);
    // Return 500 but don't block Stripe from retrying other events if one fails
    return NextResponse.json(
      { error: "Internal server error handling event" },
      { status: 500 }
    );
  }

  // Return a 200 response to acknowledge receipt of the event
  return NextResponse.json({ received: true });
}
