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
        const subscription =
          await stripe.subscriptions.retrieve(subscriptionId);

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
        // Ensure plan type matches the Plan enum (from the User model's perspective)
        const plan: Plan = priceId
          ? (priceIdToPlanMap[priceId] ?? Plan.FREE)
          : Plan.FREE;

        if (!priceId || plan === Plan.FREE) {
          console.warn(
            `⚠️ Webhook Warning: Could not determine valid plan from priceId (${priceId}) for updated subscription ${subscription.id}. User might be set to FREE.`
          );
          // Decide if you still want to update status below or break
        }

        // Convert Plan enum to SUBSCRIPTION_PLAN enum for the Subscription update
        let subscriptionPlan: SUBSCRIPTION_PLAN;
        switch (plan) {
          case Plan.PRO:
            subscriptionPlan = SUBSCRIPTION_PLAN.PRO;
            break;
          default:
            subscriptionPlan = SUBSCRIPTION_PLAN.FREE;
        }

        // 3. Update User record AND Subscription record
        try {
          // Combine updates in a transaction for atomicity (optional but good practice)
          await client.$transaction(async (tx) => {
            // Update User record (using Plan type)
            const updatedUser = await tx.user.update({
              where: { id: user.id },
              data: {
                plan: plan, // Uses Plan enum
                stripePriceId: priceId,
                stripeCurrentPeriodEnd: new Date(
                  subscription.current_period_end * 1000
                ),
                stripeSubscriptionStatus: subscription.status,
              },
              select: {
                id: true,
                clerkid: true,
                workspace: { select: { id: true }, take: 1 },
              },
            });

            // Update the corresponding Subscription record (using SUBSCRIPTION_PLAN type)
            await tx.subscription.updateMany({
              where: { userId: user.id },
              data: {
                plan: subscriptionPlan, // Uses correctly mapped SUBSCRIPTION_PLAN enum
              },
            });

            console.log(
              `[Webhook: subscription.updated] Successfully updated User ${user.id} and Subscription to plan: ${plan}`
            );

            // 4. Revalidate Billing Page Cache
            if (updatedUser.workspace && updatedUser.workspace[0]?.id) {
              const workspaceId = updatedUser.workspace[0].id;
              revalidatePath(`/dashboard/${workspaceId}/billing`);
              console.log(
                `✅ Revalidated path: /dashboard/${workspaceId}/billing`
              );
            } else {
              revalidatePath("/dashboard");
              console.warn(
                `⚠️ Could not find workspace ID for user ${user.clerkid}, revalidated /dashboard instead.`
              );
            }
          }); // End transaction
        } catch (dbError) {
          console.error(
            `🔴 Webhook DB Error: Failed to update user ${user.id} or subscription on subscription.updated event for ${subscription.id}:`,
            dbError
          );
          throw dbError; // Re-throw for Stripe retry
        }
        break;
      }

      case "customer.subscription.deleted": {
        const subscription = event.data.object as Stripe.Subscription;
        console.log("🗑️ Customer Subscription Deleted:", subscription.id);

        // 1. Find user by stripeSubscriptionId to get internal userId
        // Note: We need the internal user ID to update the Subscription record.
        // It's slightly less direct than updating User directly by stripeSubscriptionId,
        // but necessary if we want to update both in a transaction reliably.
        const user = await client.user.findUnique({
          where: { stripeSubscriptionId: subscription.id },
          select: { id: true, clerkid: true }, // Select internal ID and clerk ID for logging
        });

        if (!user) {
          console.warn(
            `⚠️ Webhook Warning: User with subscription ${subscription.id} not found for deletion update.`
          );
          // Don't throw an error, just break. The subscription might have been manually removed,
          // or the user deleted via Clerk webhook first.
          break;
        }

        // 2. Update User and Subscription records in a transaction
        try {
          await client.$transaction(async (tx) => {
            // Update User record
            await tx.user.update({
              where: { id: user.id }, // Use internal ID
              data: {
                plan: Plan.FREE,
                stripeSubscriptionId: null,
                stripePriceId: null,
                stripeCurrentPeriodEnd: null,
                stripeSubscriptionStatus: subscription.status, // Store final status like 'canceled'
                // Optionally reset other plan-specific fields if needed
              },
              // No select needed if we just log the clerkid
            });

            // Update Subscription record
            await tx.subscription.updateMany({
              // Use updateMany because we might not have a unique constraint directly on userId if upsert wasn't always used
              where: { userId: user.id },
              data: {
                plan: SUBSCRIPTION_PLAN.FREE, // Use the correct enum for Subscription model
                // customerId: null, // Decide if you want to nullify customerId here or keep it for history
              },
            });

            console.log(
              `✅ [Webhook: subscription.deleted] User ${user.clerkid} (ID: ${user.id}) and associated Subscription downgraded to FREE.`
            );

            // 3. Revalidate Billing Page Cache (Optional but good practice)
            // We need workspaceId for the specific path, fetch it if needed or use general path
            const updatedUserData = await tx.user.findUnique({
              where: { id: user.id },
              select: { workspace: { select: { id: true }, take: 1 } },
            });

            if (
              updatedUserData?.workspace &&
              updatedUserData.workspace[0]?.id
            ) {
              const workspaceId = updatedUserData.workspace[0].id;
              revalidatePath(`/dashboard/${workspaceId}/billing`);
              console.log(
                `✅ Revalidated path: /dashboard/${workspaceId}/billing`
              );
            } else {
              revalidatePath("/dashboard"); // Fallback
              console.warn(
                `⚠️ Could not find workspace ID for user ${user.clerkid}, revalidated /dashboard instead.`
              );
            }
          }); // End transaction
        } catch (dbError: any) {
          // Check if the error is because the user was already updated/deleted
          // Prisma's P2025 is "Record to update not found."
          if (dbError?.code === "P2025") {
            console.warn(
              `⚠️ Webhook Warning: User or Subscription record for User ID ${user.id} (Clerk: ${user.clerkid}) not found during deletion update transaction. Already processed?`
            );
          } else {
            console.error(
              `🔴 Webhook DB Error: Failed transaction for deleted subscription ${subscription.id} (User ID: ${user.id}):`,
              dbError
            );
            throw dbError; // Re-throw other errors to potentially trigger Stripe retry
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
