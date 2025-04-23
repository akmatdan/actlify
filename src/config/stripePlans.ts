export interface StripePlanConfig {
  id: string; // e.g., 'pro', 'business'
  name: string; // e.g., 'Pro', 'Business'
  priceIds: {
    monthly: string;
    yearly: string;
  };
}

// Ensure these environment variables are set in your .env files
// For local development (.env.local), use your Stripe Test mode Price IDs.
// For production, use your Stripe Live mode Price IDs.
// Example naming: NEXT_PUBLIC_STRIPE_PRO_MONTHLY_PRICE_ID, NEXT_PUBLIC_STRIPE_PRO_YEARLY_PRICE_ID, etc.

const stripePlans: Record<string, StripePlanConfig> = {
  pro: {
    id: "pro",
    name: "Pro",
    priceIds: {
      monthly: process.env.NEXT_PUBLIC_STRIPE_PRO_MONTHLY_PRICE_ID || "",
      yearly: process.env.NEXT_PUBLIC_STRIPE_PRO_YEARLY_PRICE_ID || "",
    },
  },
  business: {
    id: "business",
    name: "Business",
    priceIds: {
      monthly: process.env.NEXT_PUBLIC_STRIPE_BUSINESS_MONTHLY_PRICE_ID || "",
      yearly: process.env.NEXT_PUBLIC_STRIPE_BUSINESS_YEARLY_PRICE_ID || "",
    },
  },
  // Add other plans here if needed
};

export const getStripePriceId = (
  planId: string,
  frequency: "monthly" | "yearly"
): string | null => {
  const plan = stripePlans[planId.toLowerCase()];
  if (!plan) {
    console.error(`Stripe plan configuration not found for planId: ${planId}`);
    return null;
  }
  const priceId = plan.priceIds[frequency];
  if (!priceId) {
    console.error(
      `Stripe Price ID not found for planId: ${planId}, frequency: ${frequency}`
    );
    return null;
  }
  return priceId;
};

export default stripePlans;
