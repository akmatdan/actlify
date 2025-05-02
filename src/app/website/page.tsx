import Navbar from "./components/global/navbar";
import ResultsSection from "./components/global/ResultsSection";
import HowItWorksSection from "./components/global/HowItWorksSection";
// import PricingSection from "./components/global/PricingSection"; // Keep commented if not ready
// import CtaSection from "./components/global/CtaSection"; // Keep commented if not ready
import Footer from "./components/global/Footer";
import React from "react";
import { ContainerScroll } from "./components/global/container-scroll-animation";
import PricingSection from "./components/global/PricingSection";
import CtaSection from "./components/global/CtaSection";
import { InfiniteMovingCards } from "./components/global/infinite-moving-cards";
import { MOVING_CARDS } from "@/constants";

export default function Home() {
  return (
    <main className="flex flex-col bg-black py-10">
      <Navbar />
      <ContainerScroll />
      <ResultsSection />
      <HowItWorksSection />
      {/* <PricingSection /> */}
      {/* <CtaSection /> */}
      <Footer />
    </main>
  );
}
