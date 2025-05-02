import React from "react";
import Navbar from "../components/global/navbar";
import Footer from "../components/global/Footer";
import ClientHeroSection from "../components/clients/ClientHeroSection";
import ClientLogosSection from "../components/clients/ClientLogosSection";

const ClientsPage = () => {
  return (
    <main className="flex flex-col items-center justify-center bg-black min-h-screen text-white">
      <Navbar />
      <div className="flex-grow container mx-auto px-4 py-16 md:py-24">
        <ClientHeroSection />
        <ClientLogosSection />
      </div>
      <Footer />
    </main>
  );
};

export default ClientsPage;
