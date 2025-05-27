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
        <section className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Our Clients & Results
          </h1>
          <p className="text-lg text-neutral-400 max-w-2xl mx-auto">
            Actlify partners with ambitious B2B companies to deliver measurable
            growth through AI automation. See how our clients have scaled
            revenue, streamlined operations, and built world-class systems with
            our team.
          </p>
        </section>
        <ClientHeroSection />
        <ClientLogosSection />
      </div>
      <Footer />
    </main>
  );
};

export default ClientsPage;
