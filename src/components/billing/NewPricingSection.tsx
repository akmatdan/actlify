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
}

// --- Data ---

const ACTLIFY_FREQUENCIES = ["monthly", "yearly"]; // Example: Only monthly and yearly shown here

const ACTLIFY_TIERS: PricingTier[] = [
  {
    id: "free",
    name: "Free",
    price: {
      monthly: "$0",
      yearly: "$0", // Added yearly price
    },
    description:
      "Prove your meetings matter. Start turning talk into trackable tasks today.",
    features: [
      "3 Meetings Processed / Month",
      "1 Workspace",
      "Basic Task Board",
      "AI Task Extraction",
    ],
    cta: "Current Plan", // Changed CTA for current plan context
  },
  {
    id: "pro",
    name: "Pro",
    price: {
      monthly: 29, // Assuming $29 from original code
      yearly: 280, // Added yearly price (example discount)
    },
    description:
      "Turn talk into team momentum with unlimited processing and powerful AI features.",
    features: [
      "Unlimited Meetings Processed",
      "5 Workspaces",
      "AI Nudges & Reminders",
      "Voice Task Updates",
      "Accountability Scores",
    ],
    cta: "Upgrade to Pro",
    popular: true,
  },
  {
    id: "enterprise",
    name: "Enterprise",
    price: {
      monthly: "Custom",
      yearly: "Custom", // Added yearly price
    },
    description:
      "For large teams needing advanced security, custom models, and dedicated support.",
    features: [
      "Everything in Pro, plus:",
      "Unlimited Workspaces",
      "Dedicated Support Manager",
      "Custom AI Model Training",
      "SSO & Advanced Security",
      "API Access",
    ],
    cta: "Contact Sales",
    highlighted: false, // Can adjust if needed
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
          Save 20% {/* Example Discount Text */}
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

  return (
    <Card
      className={cn(
        "relative flex flex-col gap-6 md:gap-8 overflow-hidden p-6 bg-neutral-900 border border-neutral-800 rounded-xl", // Adjusted for dark theme
        isPopular && "ring-2 ring-purple-500" // Use accent color
      )}
    >
      {isPopular && (
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(168,85,247,0.1),rgba(255,255,255,0))]" /> // Purple glow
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
              <CheckIcon className="h-4 w-4 text-emerald-400" />{" "}
              {/* Consistent icon */}
              {feature}
            </li>
          ))}
        </ul>
      </div>

      <Button
        variant={isPopular ? "default" : "outline"} // Different button for popular
        className={cn(
          "w-full",
          isPopular
            ? "bg-purple-600 hover:bg-purple-700 text-white"
            : "border-neutral-700 text-neutral-300 hover:bg-neutral-800 hover:text-white"
        )}
        // TODO: Add onClick logic or Link wrapping
      >
        {tier.cta}
        <ArrowRight className="ml-2 h-4 w-4" />
      </Button>
    </Card>
  );
}

interface NewPricingSectionProps {
  title?: string;
  subtitle?: string;
}

export function NewPricingSection({
  title = "Upgrade Your Plan",
  subtitle = "Choose the plan that best fits your team's needs.",
}: NewPricingSectionProps) {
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

      {/* Adjusted grid columns for 3 tiers */}
      <div className="grid w-full max-w-6xl gap-6 sm:grid-cols-1 lg:grid-cols-3">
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

export default NewPricingSection;
