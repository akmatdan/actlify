import React from "react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

const ProductCtaSection = () => {
  return (
    <div className="px-4">
      <section className="text-center p-8 md:p-12 ">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">
          Ready to Revolutionize Your Meetings?
        </h2>
        <p className="text-lg md:text-xl text-neutral-400 max-w-2xl mx-auto mb-8">
          Join thousands of teams saving hours and achieving more with Actlify.
          Experience the future of meeting productivity today.
        </p>
      </section>
    </div>
  );
};

export default ProductCtaSection;
