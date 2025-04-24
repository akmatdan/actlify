import Navbar from "./components/global/navbar";
import HeroSection from "./components/global/HeroSection";
import ResultsSection from "./components/global/ResultsSection";
import HowItWorksSection from "./components/global/HowItWorksSection";
// import PricingSection from "./components/global/PricingSection"; // Keep commented if not ready
// import CtaSection from "./components/global/CtaSection"; // Keep commented if not ready
import Footer from "./components/global/Footer";
import React from "react";

export default function Home() {
  return (
    <main className="flex items-center justify-center flex-col bg-black">
      {" "}
      {/* Restore original structure */}
      <Navbar />
      <HeroSection />
      <ResultsSection />
      <HowItWorksSection />
      {/* <PricingSection /> */}
      {/* <CtaSection /> */}
      <Footer />
    </main>
  );
}
