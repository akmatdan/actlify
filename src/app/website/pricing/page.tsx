import React from "react";
import Navbar from "../components/global/navbar";
import Footer from "../components/global/Footer";
import PricingSection from "../components/global/PricingSection"; // Corrected import

const PricingPage = () => {
  return (
    <main className="flex flex-col items-center justify-center bg-black min-h-screen">
      <Navbar />
      <div className="flex-grow w-full pt-24">
        {" "}
        {/* Adjusted container for full width section */}
        <PricingSection />
      </div>
      <Footer />
    </main>
  );
};

export default PricingPage;
