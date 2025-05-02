import React from "react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

const ProductHeroSection = () => {
  return (
    <section className="text-center mb-16 md:mb-24 pt-20">
      <h1 className="text-4xl md:text-6xl font-bold tracking-tighter leading-tight mb-4">
        Transform Talk into <span className="text-purple-400">Traction</span>
      </h1>
      <p className="text-lg md:text-xl text-neutral-400 max-w-3xl mx-auto mb-8">
        Actlify is the AI-powered platform that automatically captures insights,
        tracks action items, and ensures every meeting drives measurable
        results. Stop chasing notes, start achieving goals.
      </p>
      <p className="text-sm text-neutral-500 mt-4">
        Unlock peak productivity. No credit card required.
      </p>
    </section>
  );
};

export default ProductHeroSection;
