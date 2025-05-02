import React from "react";
import Navbar from "../components/global/navbar";
import Footer from "../components/global/Footer";
import ProductHeroSection from "../components/products/ProductHeroSection";
import ProductFeaturesSection from "../components/products/ProductFeaturesSection";
import ProductHowItWorksSection from "../components/products/ProductHowItWorksSection";
import ProductUseCasesSection from "../components/products/ProductUseCasesSection";
import ProductIntegrationsSection from "../components/products/ProductIntegrationsSection";
import ProductDemoSection from "../components/products/ProductDemoSection";
import ProductPricingSnippetSection from "../components/products/ProductPricingSnippetSection";
import ProductCtaSection from "../components/products/ProductCtaSection";

const ProductsPage = () => {
  return (
    <main className="flex flex-col items-center justify-center bg-black min-h-screen text-white">
      <Navbar />
      <div className="flex-grow container mx-auto px-4 py-16 md:py-24">
        <ProductHeroSection />
        <ProductFeaturesSection />
        <ProductHowItWorksSection />
        <ProductUseCasesSection />
        {/* <ProductIntegrationsSection /> */}
        {/* <ProductDemoSection /> */}
        {/* <ProductPricingSnippetSection /> */}
        <ProductCtaSection />
      </div>
      <Footer />
    </main>
  );
};

export default ProductsPage;
