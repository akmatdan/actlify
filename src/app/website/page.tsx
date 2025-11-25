"use client";

import HowItWorksSection from "./components/global/HowItWorksSection";
import Footer from "./components/global/Footer";
import React, { Suspense, lazy, useEffect } from "react";
import BetaAccessPage from "./components/global/beta-access";
import ServicesSection from "./components/global/ServicesSection";
import FooterCTA from "./components/global/FooterCTA";
import ResultsSection from "./components/global/ResultsSection";
import ShaderHero from "@/components/ui/hero";

// Lazy load heavy components
const Features = lazy(() =>
  import("@/components/ui/features-8").then((module) => ({
    default: module.Features,
  }))
);

// Loading component for lazy loaded sections
const LoadingSpinner = () => (
  <div className="flex justify-center items-center py-16">
    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gray-900"></div>
  </div>
);

export default function Home() {
  useEffect(() => {
    // Handle hash scrolling when page loads
    const handleHashScroll = () => {
      const hash = window.location.hash;
      if (hash) {
        const elementId = hash.substring(1); // Remove the # symbol
        const element = document.getElementById(elementId);
        if (element) {
          // Add a small delay to ensure the page is fully loaded
          setTimeout(() => {
            element.scrollIntoView({
              behavior: "smooth",
              block: "start",
            });
          }, 100);
        }
      }
    };

    // Run on mount
    handleHashScroll();

    // Also listen for hash changes (in case user navigates with browser back/forward)
    window.addEventListener("hashchange", handleHashScroll);

    return () => {
      window.removeEventListener("hashchange", handleHashScroll);
    };
  }, []);

  return (
    <main className="flex flex-col bg-white min-h-screen overflow-x-hidden">
      <ShaderHero />
      {/* <BetaAccessPage /> */}
      <HowItWorksSection />
      <ServicesSection />
      <ResultsSection />
      <Suspense fallback={<LoadingSpinner />}>
        <Features />
      </Suspense>
      <FooterCTA />
      <Footer />
    </main>
  );
}
