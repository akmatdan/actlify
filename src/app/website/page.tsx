import Navbar from "./components/global/navbar";
import HowItWorksSection from "./components/global/HowItWorksSection";
import Footer from "./components/global/Footer";
import React, { Suspense, lazy } from "react";
import BetaAccessPage from "./components/global/beta-access";
import ServicesSection from "./components/global/ServicesSection";
import FooterCTA from "./components/global/FooterCTA";
import { AuroraBackground } from "@/components/ui/aurora-background";
import HeroOverlay from "./components/global/HeroOverlay";
import ResultsSection from "./components/global/ResultsSection";
import HeroSection from "./components/global/HeroSection";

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
  return (
    <main className="flex flex-col bg-white min-h-screen overflow-x-hidden">
      <Navbar />
      <div className="relative overflow-hidden">
        <AuroraBackground>
          <HeroOverlay />
        </AuroraBackground>
      </div>
      {/* <HeroSection /> */}

      <BetaAccessPage />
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
