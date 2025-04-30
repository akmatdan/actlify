import React from "react";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import Link from "next/link";
const CtaSection = () => {
  return (
    <section className="w-full py-20 flex flex-col items-center bg-black text-center px-4">
      <h2 className="text-4xl md:text-6xl font-bold bg-clip-text text-transparent bg-gradient-to-b from-white to-neutral-400 mb-4">
        Stop Being Polite About Wasted Time
      </h2>
      <p className="text-lg md:text-xl text-neutral-400 mb-12 max-w-2xl">
        Your team's productivity isn't a democracy. Take control.
      </p>

      {/* Shame-Free Guarantee Block */}
      <div className="border-2 border-purple-500 rounded-lg p-6 md:p-8 mb-10 max-w-md w-full bg-neutral-900 relative">
        {/* Optional: Consider adding a badge icon/SVG absolutely positioned */}
        <p className="text-white font-semibold text-xl mb-4">
          The Shame-Free Guarantee
        </p>
        <p className="text-neutral-300 text-base">
          Free access to Actlify. If we don't save you 2+ hours in the first
          week, cancel and we'll donate $50 to a charity you despise.*
        </p>
        <p className="text-xs text-neutral-600 mt-3">
          *Seriously. We'll ask for proof.
        </p>
      </div>

      {/* Final CTA Button */}
      <Button
        size={"lg"}
        className="p-6 md:p-8 text-lg md:text-xl w-full sm:w-fit border-t-2 rounded-full border-purple-700 bg-purple-600 hover:bg-purple-500 text-white group transition-all flex items-center justify-center gap-4 hover:shadow-xl hover:shadow-purple-500/50 duration-500"
      >
        <Link href="/auth/sign-in">
          <span>Start Your Shame-Free Trial</span>
        </Link>
      </Button>
    </section>
  );
};

export default CtaSection;
