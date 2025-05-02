import React from "react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

const ProductPricingSnippetSection = () => {
  return (
    <section className="mb-16 md:mb-24 px-4 text-center bg-[#1a1a1a] py-16 rounded-lg border border-neutral-800">
      <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white">
        Simple, Transparent Pricing
      </h2>
      <p className="text-lg text-neutral-400 max-w-xl mx-auto mb-8">
        Choose the plan that fits your team's needs. Start free, upgrade
        anytime.
      </p>
      {/* Option 1: Link to a full pricing page */}
      <Link href="/pricing">
        <Button
          variant="outline"
          size="lg"
          className="border-purple-500 text-purple-400 hover:bg-purple-900/30 hover:text-purple-300"
        >
          View Pricing Details
        </Button>
      </Link>
      {/* Option 2: Briefly show tiers (Example - uncomment and adapt if needed)
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto mt-8">
        <div className="p-6 bg-[#111] rounded-lg border border-neutral-700">
          <h3 className="text-xl font-semibold mb-2">Free</h3>
          <p className="text-neutral-400">Basic features for individuals</p>
        </div>
         <div className="p-6 bg-[#111] rounded-lg border border-neutral-700">
          <h3 className="text-xl font-semibold mb-2">Pro</h3>
          <p className="text-neutral-400">Advanced features for teams</p>
        </div>
         <div className="p-6 bg-[#111] rounded-lg border border-neutral-700">
          <h3 className="text-xl font-semibold mb-2">Enterprise</h3>
          <p className="text-neutral-400">Custom solutions & support</p>
        </div>
      </div>
      */}
    </section>
  );
};

export default ProductPricingSnippetSection;
