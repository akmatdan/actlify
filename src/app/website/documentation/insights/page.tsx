import React from "react";
import Navbar from "../../components/global/navbar";
import Footer from "../../components/global/Footer";
import ResourceHeroSection from "../../components/documentation/insights/ResourceHeroSection";
import ResourceListSection from "../../components/documentation/insights/ResourceListSection";

const ResourcesPage = () => {
  return (
    <main className="flex flex-col items-center bg-black min-h-screen text-white">
      <Navbar />
      <div className="flex-grow container mx-auto px-4 py-16 md:py-24">
        <ResourceHeroSection />
        <ResourceListSection />
      </div>
      <Footer />
    </main>
  );
};

export default ResourcesPage;
