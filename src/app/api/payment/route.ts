import { auth, currentUser } from "@clerk/nextjs/server";
import { NextRequest, NextResponse } from "next/server";
import Stripe from "stripe";
import { client } from "@/lib/prisma"; // Import Prisma client
import stripePlans from "@/config/stripePlans"; // Import the plans config

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!); // Use SECRET key for API calls

export async function POST(req: NextRequest) {
  // Changed to POST
  try {
    // Get user using auth() for server components/route handlers
    const { userId: clerkUserId } = await auth(); // Await the auth() call
    const user = await currentUser(); // Still needed for email/name

    if (!clerkUserId || !user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    // Read priceId from the request body
    let priceId: string | undefined;
    try {
      const body = await req.json();
      priceId = body.priceId;
    } catch (parseError) {
      console.error(
        "🔴 Payment API Error: Failed to parse request body:",
        parseError
      );
      return NextResponse.json(
        { error: "Invalid request body" },
        { status: 400 }
      );
    }

    // Validate the received priceId
    if (!priceId || typeof priceId !== "string") {
      console.error(
        "🔴 Payment API Error: Missing or invalid priceId in request body."
      );
      return NextResponse.json(
        { error: "Missing or invalid priceId" },
        { status: 400 }
      );
    }

    // Optional: Validate that the received priceId actually exists in your config
    const isValidPriceId = Object.values(stripePlans).some(
      (plan) =>
        plan.priceIds.monthly === priceId || plan.priceIds.yearly === priceId
    );
    if (!isValidPriceId) {
      console.error(
        `🔴 Payment API Error: Received priceId (${priceId}) does not match any configured plan price IDs.`
      );
      return NextResponse.json(
        { error: "Invalid plan selected" },
        { status: 400 }
      );
    }

    // Retrieve the user from your database to get the stripeCustomerId
    const userFromDb = await client.user.findUnique({
      where: { clerkid: clerkUserId },
      select: { stripeCustomerId: true },
    });

    let stripeCustomerId = userFromDb?.stripeCustomerId;

    // If the user doesn't have a Stripe Customer ID, create one
    if (!stripeCustomerId) {
      console.log(`Creating Stripe customer for user: ${clerkUserId}`);
      const customer = await stripe.customers.create({
        email: user.emailAddresses[0]?.emailAddress, // Use primary email
        name: user.fullName || `${user.firstName} ${user.lastName}`.trim(),
        metadata: {
          clerkUserId: clerkUserId, // Link Stripe customer to Clerk user
        },
      });
      stripeCustomerId = customer.id;

      // Save the new Stripe Customer ID to your database
      await client.user.update({
        where: { clerkid: clerkUserId },
        data: { stripeCustomerId: stripeCustomerId },
      });
      console.log(`✅ Stripe customer created and saved: ${stripeCustomerId}`);
    }

    // Create the Checkout Session using the priceId from the request body
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      mode: "subscription",
      customer: stripeCustomerId, // Associate session with the customer
      line_items: [
        {
          price: priceId, // Use the priceId from the request body
          quantity: 1,
        },
      ],
      // IMPORTANT: Include clerkUserId in metadata for the webhook
      metadata: {
        clerkUserId: clerkUserId,
      },
      success_url: `${process.env.NEXT_PUBLIC_BASE_URL}/dashboard?session_id={CHECKOUT_SESSION_ID}`, // Redirect to dashboard or specific page
      cancel_url: `${process.env.NEXT_PUBLIC_BASE_URL}/`, // Redirect to home or pricing page on cancel
    });

    if (session.url) {
      return NextResponse.json({ session_url: session.url });
    } else {
      console.error("🔴 Stripe Error: Failed to create checkout session.");
      return NextResponse.json(
        { error: "Failed to create checkout session" },
        { status: 500 }
      );
    }
  } catch (error) {
    console.error("🔴 Error in /api/payment route:", error);
    const errorMessage =
      error instanceof Error ? error.message : "Internal server error";
    return NextResponse.json({ error: errorMessage }, { status: 500 });
  }
}

// Remove the old GET handler if POST replaces its functionality
// export async function GET() { ... }
