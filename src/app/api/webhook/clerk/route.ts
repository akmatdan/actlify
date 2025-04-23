import { headers } from "next/headers";
import { NextResponse } from "next/server";
import { Webhook } from "svix";
import type { WebhookEvent } from "@clerk/nextjs/server";
import { client } from "@/lib/prisma";
import Stripe from "stripe";

const webhookSecret = process.env.CLERK_WEBHOOK_SECRET;
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!);

export async function POST(req: Request) {
  if (!webhookSecret) {
    console.error("🔴 Clerk Webhook Error: Secret not configured.");
    return NextResponse.json(
      { error: "Webhook secret not configured" },
      { status: 500 }
    );
  }

  // Get the headers
  const headerPayload = headers();
  const svix_id = headerPayload.get("svix-id");
  const svix_timestamp = headerPayload.get("svix-timestamp");
  const svix_signature = headerPayload.get("svix-signature");

  // If there are no headers, error out
  if (!svix_id || !svix_timestamp || !svix_signature) {
    console.error("🔴 Clerk Webhook Error: Missing svix headers.");
    return new Response("Error occured -- no svix headers", {
      status: 400,
    });
  }

  // Get the body
  const payload = await req.json();
  const body = JSON.stringify(payload);

  // Create a new Svix instance with your secret.
  const wh = new Webhook(webhookSecret);

  let evt: WebhookEvent;

  // Verify the payload with the headers
  try {
    evt = wh.verify(body, {
      "svix-id": svix_id,
      "svix-timestamp": svix_timestamp,
      "svix-signature": svix_signature,
    }) as WebhookEvent;
  } catch (err) {
    console.error("🔴 Error verifying Clerk webhook:", err);
    return new Response("Error occured", {
      status: 400,
    });
  }

  const eventType = evt.type;
  console.log(`✅ Clerk Webhook Received: ${eventType}`);

  // --- Handle User Deletion Event ---
  if (eventType === "user.deleted") {
    const { id: clerkId } = evt.data; // Clerk ID of the deleted user

    if (!clerkId) {
      console.error(
        "🔴 Clerk Webhook Error: Missing user ID in 'user.deleted' payload."
      );
      return NextResponse.json({ error: "Missing user ID" }, { status: 400 });
    }

    console.log(`🗑️ Processing deletion for Clerk User ID: ${clerkId}`);

    try {
      // 1. Find User and Stripe Subscription ID
      const userToDelete = await client.user.findUnique({
        where: { clerkid: clerkId },
        select: {
          id: true, // Internal UUID
          stripeSubscriptionId: true,
        },
      });

      if (!userToDelete) {
        console.warn(
          `⚠️ Clerk Webhook: User with Clerk ID ${clerkId} not found in DB for deletion.`
        );
        // Still return 200 OK to Clerk, as the user doesn't exist in our system anyway.
        return NextResponse.json({ received: true });
      }

      const internalUserId = userToDelete.id;
      const stripeSubscriptionId = userToDelete.stripeSubscriptionId;

      // 2. Cancel Stripe Subscription (if exists)
      if (stripeSubscriptionId) {
        try {
          console.log(
            `📞 Cancelling Stripe Subscription ID: ${stripeSubscriptionId}`
          );
          await stripe.subscriptions.cancel(stripeSubscriptionId);
          console.log(
            `✅ Stripe Subscription ${stripeSubscriptionId} cancelled.`
          );
        } catch (stripeError: any) {
          // Log Stripe error but continue with DB cleanup
          if (stripeError.code === "resource_missing") {
            console.warn(
              `⚠️ Stripe Warning: Subscription ${stripeSubscriptionId} already deleted or invalid.`
            );
          } else {
            console.error(
              `🔴 Stripe API Error cancelling subscription ${stripeSubscriptionId}:`,
              stripeError
            );
            // Optionally, you might want to halt deletion if Stripe cancellation fails critically,
            // but often it's better to clean up the DB anyway.
          }
        }
      }

      // 3. Perform Cascading Deletes in Prisma Transaction
      console.log(
        `🧹 Starting Prisma transaction for internal user ID: ${internalUserId}`
      );
      await client.$transaction(async (prisma) => {
        // Delete related items NOT handled by schema cascade ON `User` deletion

        // Invites (sent or received)
        await prisma.invite.deleteMany({
          where: {
            OR: [{ senderId: internalUserId }, { recieverId: internalUserId }],
          },
        });
        console.log(` - Deleted Invites for user ${internalUserId}`);

        // Memberships in other workspaces
        await prisma.member.deleteMany({ where: { userId: internalUserId } });
        console.log(` - Deleted Memberships for user ${internalUserId}`);

        // Notifications
        await prisma.notification.deleteMany({
          where: { userId: internalUserId },
        });
        console.log(` - Deleted Notifications for user ${internalUserId}`);

        // Media (Studio settings)
        await prisma.media.deleteMany({ where: { userId: internalUserId } });
        console.log(` - Deleted Media for user ${internalUserId}`);

        // User Integrations
        await prisma.userIntegration.deleteMany({
          where: { userId: internalUserId },
        });
        console.log(` - Deleted UserIntegrations for user ${internalUserId}`);

        // Extracted Tasks (if directly linked to user)
        await prisma.extractedTask.deleteMany({
          where: { userId: internalUserId },
        });
        console.log(` - Deleted ExtractedTasks for user ${internalUserId}`);

        // Workspaces owned by the user (this triggers further cascades based on schema)
        await prisma.workSpace.deleteMany({
          where: { userId: internalUserId },
        });
        console.log(
          ` - Deleted WorkSpaces owned by user ${internalUserId} (triggers cascades)`
        );

        // Finally, delete the User record itself
        // This triggers cascades defined on the User model (e.g., Comments)
        await prisma.user.delete({ where: { id: internalUserId } });
        console.log(
          `✅ Successfully deleted User ${internalUserId} and associated data.`
        );
      }); // End Transaction
    } catch (error) {
      console.error(
        `🔴 Error processing 'user.deleted' webhook for Clerk ID ${clerkId}:`,
        error
      );
      // Return 500 to signal an issue to Clerk
      return NextResponse.json(
        { error: "Internal server error during user deletion" },
        { status: 500 }
      );
    }
  } // End if (eventType === 'user.deleted')

  // Return 200 OK for handled events or events we don't care about
  return NextResponse.json({ received: true });
}
