import Navbar from "./components/global/navbar";
import ResultsSection from "./components/global/ResultsSection";
import HowItWorksSection from "./components/global/HowItWorksSection";
import PricingSection from "./components/global/PricingSection";
import Footer from "./components/global/Footer";
import React from "react";
import { ContainerScroll } from "./components/global/container-scroll-animation";
import { InfiniteMovingCards } from "./components/global/infinite-moving-cards";
import { MOVING_CARDS } from "@/constants";
import ProductsPage from "./products/page";
import BetaAccessPage from "./components/global/beta-access";

export default function Home() {
  return (
    <main className="flex flex-col bg-black min-h-screen">
      <Navbar />
      <ContainerScroll />
      <ResultsSection />
      <HowItWorksSection />
      <BetaAccessPage />
      {/* <PricingSection /> */}
      <Footer />
    </main>
  );
}
