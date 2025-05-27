import React from "react";
import Navbar from "../components/global/navbar";
import Footer from "../components/global/Footer";
import PricingSection from "../components/global/PricingSection";

const PricingPage = () => {
  return (
    <main className="flex flex-col items-center justify-center bg-black min-h-screen text-white">
      <Navbar />
      <div className="flex-grow w-full pt-24">
        <section className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Agency Pricing
          </h1>
          <p className="text-lg text-neutral-400 max-w-2xl mx-auto">
            Choose your partnership tier. All plans include unlimited automation
            requests, a senior automation team, and no long-term contracts.
            Scale your B2B growth with Actlify.
          </p>
        </section>
        <PricingSection />
      </div>
      <Footer />
    </main>
  );
};

export default PricingPage;
