import React from "react";
import Navbar from "../components/global/navbar";
import Footer from "../components/global/Footer";
import PricingSection from "../components/global/PricingSection";

const PricingPage = () => {
  return (
    <main className="flex flex-col items-center justify-center bg-black min-h-screen text-white">
      <Navbar />

      <PricingSection />

      <Footer />
    </main>
  );
};

export default PricingPage;
