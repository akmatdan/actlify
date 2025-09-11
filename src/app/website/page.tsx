import Navbar from "./components/global/navbar";
import HowItWorksSection from "./components/global/HowItWorksSection";
import Footer from "./components/global/Footer";
import React from "react";
import BetaAccessPage from "./components/global/beta-access";
import ServicesSection from "./components/global/ServicesSection";
import ClientReviewsSection from "./components/global/ClientReviewsSection";
import FooterCTA from "./components/global/FooterCTA";
import { Component as RaycastAnimatedBackground } from "@/components/ui/raycast-animated-blue-background";
import HeroOverlay from "./components/global/HeroOverlay";

export default function Home() {
  return (
    <main className="flex flex-col bg-black min-h-screen overflow-x-hidden">
      <Navbar />
      <div className="relative overflow-hidden">
        <RaycastAnimatedBackground />
        <HeroOverlay />
      </div>
      <HowItWorksSection />
      <BetaAccessPage />
      <ServicesSection />
      {/* <ClientReviewsSection /> */}
      <FooterCTA />
      <Footer />
    </main>
  );
}
