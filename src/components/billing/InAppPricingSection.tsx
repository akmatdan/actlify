"use client";

import * as React from "react";
import { motion } from "framer-motion";
import NumberFlow from "@number-flow/react";
import {
  BadgeCheck,
  ArrowRight,
  CheckIcon, // Using CheckIcon consistent with original PricingSection
} from "lucide-react";

import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import PaymentButton from "@/components/global/payment-button"; // Import the PaymentButton

// --- Types ---
export interface PricingTier {
  id: string; // Added id for key prop
  name: string;
  price: Record<string, number | string>;
  description: string;
  features: string[];
  cta: string;
  highlighted?: boolean;
  popular?: boolean;
  disabled?: boolean; // Added disabled state for current plan
}

// --- Data ---

const ACTLIFY_FREQUENCIES = ["monthly", "yearly"];

// Updated Tiers based on public pricing + in-app context
const ACTLIFY_TIERS: PricingTier[] = [
  {
    id: "free",
    name: "Free",
    price: {
      monthly: 0, // Use number for NumberFlow
      yearly: 0,
    },
    description:
      "Prove your meetings aren't useless. Upgrade when you're ready to fix them.",
    features: [
      "3 Basic AI analytics/month",
      "1 Personal workspace",
      // Removed negative features for cleaner in-app view
    ],
    cta: "Current Plan",
    disabled: true, // Assuming user is on free plan
  },
  {
    id: "pro",
    name: "Pro",
    price: {
      monthly: 19,
      yearly: 190, // 19 * 12 * 0.8 (20% discount)
    },
    description:
      "What's 2 hours/week of reclaimed time worth? Probably more than $19.",
    features: [
      "Public workspace & team collab (3 workspaces)",
      "Unlimited AI tools",
      "Dashboard",
      "Basic integrations (Slack, Trello, Notion, Linear)",
      "AI Nagging™ (email/Slack)",
    ],
    cta: "Upgrade to Pro",
    popular: true,
  },
  {
    id: "business", // Added Business Tier
    name: "Business",
    price: {
      monthly: 49,
      yearly: 490, // 49 * 12 * 0.8 (20% discount)
    },
    description:
      "Automate workflows, not just tasks. For teams tired of app-switching hell.",
    features: [
      "Advanced integrations (Salesforce, Jira, HubSpot)",
      "Custom AI models",
      "Granular permissions",
      "Manager escalation",
      "API access (read-only)",
    ],
    cta: "Upgrade to Business",
    highlighted: false, // Explicitly false
  },
  {
    id: "enterprise",
    name: "Enterprise",
    price: {
      monthly: "Custom",
      yearly: "Custom",
    },
    description:
      "Your workflows, your rules. For enterprises where 'good enough' isn't enough.",
    features: [
      "Everything in Business, plus:",
      "White-label branding",
      "Custom SLAs (99.99% uptime, 3-hour support)",
      "On-premise deployment option",
      "Dedicated AI training",
      "Full API Access",
    ],
    cta: "Contact Sales",
    highlighted: false,
  },
];

// --- Components ---

interface TabProps {
  text: string;
  selected: boolean;
  setSelected: (text: string) => void;
  discount?: boolean;
}

function Tab({ text, selected, setSelected, discount = false }: TabProps) {
  return (
    <button
      onClick={() => setSelected(text)}
      className={cn(
        "relative w-fit px-4 py-2 text-sm font-semibold capitalize",
        "text-neutral-300 transition-colors", // Adjusted text color
        discount && "flex items-center justify-center gap-2.5"
      )}
    >
      <span className="relative z-10">{text}</span>
      {selected && (
        <motion.span
          layoutId="tab"
          transition={{ type: "spring", duration: 0.4 }}
          // Adjusted background for dark theme tab selection
          className="absolute inset-0 z-0 rounded-full bg-neutral-700 shadow-sm"
        />
      )}
      {discount && (
        <Badge
          variant="secondary"
          className={cn(
            "relative z-10 whitespace-nowrap shadow-none",
            // Adjusted badge style for dark theme
            selected
              ? "bg-neutral-600 text-neutral-200"
              : "bg-neutral-700 text-neutral-300"
          )}
        >
          Save 20%
        </Badge>
      )}
    </button>
  );
}

interface PricingCardProps {
  tier: PricingTier;
  paymentFrequency: string;
}

function PricingCard({ tier, paymentFrequency }: PricingCardProps) {
  const price = tier.price[paymentFrequency];
  const isHighlighted = tier.highlighted;
  const isPopular = tier.popular;
  const isDisabled = tier.disabled; // Get disabled state

  return (
    <Card
      className={cn(
        "relative flex flex-col gap-6 md:gap-8 overflow-hidden p-6 bg-neutral-900 border border-neutral-800 rounded-xl", // Adjusted for dark theme
        isPopular && "ring-2 ring-purple-500", // Use accent color
        isDisabled && "opacity-60 cursor-not-allowed" // Style for disabled card
      )}
    >
      {isPopular && (
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(168,85,247,0.1),rgba(255,255,255,0))]">
          {/* Purple glow */}
        </div>
      )}

      <div className="flex items-center justify-between">
        <h2 className="flex items-center gap-3 text-xl font-medium capitalize text-white">
          {tier.name}
        </h2>
        {isPopular && (
          <Badge
            variant="secondary"
            className="z-10 bg-purple-500/20 text-purple-300 border border-purple-500/30"
          >
            Most Popular
          </Badge>
        )}
      </div>

      <div className="relative h-12 text-white">
        {typeof price === "number" ? (
          <>
            <NumberFlow
              format={{
                style: "currency",
                currency: "USD",
                trailingZeroDisplay: "stripIfInteger",
              }}
              value={price}
              className="text-4xl font-medium"
            />
            <p className="-mt-1 text-xs text-neutral-400">
              {paymentFrequency === "monthly"
                ? "Per user/month"
                : "Per user/year"}
            </p>
          </>
        ) : (
          <h1 className="text-4xl font-medium">{price}</h1>
        )}
      </div>

      <div className="flex-1 space-y-2">
        <h3 className="text-sm text-neutral-300">{tier.description}</h3>
        <ul className="space-y-2">
          {tier.features.map((feature, index) => (
            <li
              key={index}
              className={cn(
                "flex items-center gap-2 text-sm",
                "text-neutral-300" // Adjusted color
              )}
            >
              <CheckIcon className="h-4 w-4 text-emerald-400 flex-shrink-0" />{" "}
              {/* Consistent icon, added shrink */}
              <span>{feature}</span> {/* Wrapped in span for alignment */}
            </li>
          ))}
        </ul>
      </div>

      {/* Conditional Button Rendering */}
      {tier.id === "pro" ? (
        <PaymentButton /> // Use PaymentButton for Pro tier
      ) : (
        <Button
          variant={isPopular ? "default" : "outline"}
          disabled={isDisabled} // Disable button if card is disabled
          className={cn(
            "w-full",
            isPopular // Note: isPopular might be redundant here if only Pro is popular
              ? "bg-purple-600 hover:bg-purple-700 text-white"
              : "border-neutral-700 text-neutral-300 hover:bg-neutral-800 hover:text-white",
            isDisabled &&
              "bg-neutral-700 border-neutral-700 text-neutral-500 cursor-not-allowed"
          )}
          // TODO: Add onClick logic or Link wrapping for other tiers (Business, Enterprise)
        >
          {tier.cta}
          {!isDisabled && <ArrowRight className="ml-2 h-4 w-4" />}{" "}
          {/* Hide arrow on disabled */}
        </Button>
      )}
    </Card>
  );
}

interface InAppPricingSectionProps {
  // Renamed props interface
  title?: string;
  subtitle?: string;
}

export function InAppPricingSection({
  title = "Upgrade Your Plan",
  subtitle = "Choose the plan that best fits your team's needs.",
}: InAppPricingSectionProps) {
  // Renamed props interface usage
  const [selectedFrequency, setSelectedFrequency] = React.useState(
    ACTLIFY_FREQUENCIES[0]
  );

  return (
    <section className="flex flex-col items-center gap-10  w-full">
      <div className="space-y-7 text-center">
        <div className="space-y-4">
          <h1 className="text-3xl md:text-4xl font-medium text-white">
            {title}
          </h1>
          <p className="text-neutral-400">{subtitle}</p>
        </div>
        {ACTLIFY_FREQUENCIES.length > 1 && (
          <div className="mx-auto flex w-fit rounded-full bg-neutral-800 p-1 border border-neutral-700">
            {" "}
            {/* Dark theme tabs */}
            {ACTLIFY_FREQUENCIES.map((freq) => (
              <Tab
                key={freq}
                text={freq}
                selected={selectedFrequency === freq}
                setSelected={setSelectedFrequency}
                discount={freq === "yearly"} // Enable discount badge for yearly
              />
            ))}
          </div>
        )}
      </div>

      {/* Updated grid columns for 4 tiers */}
      <div className="grid w-full max-w-7xl gap-6 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-4">
        {" "}
        {/* Adjusted max-width and columns */}
        {ACTLIFY_TIERS.map((tier) => (
          <PricingCard
            key={tier.id}
            tier={tier}
            paymentFrequency={selectedFrequency}
          />
        ))}
      </div>
    </section>
  );
}

export default InAppPricingSection;
