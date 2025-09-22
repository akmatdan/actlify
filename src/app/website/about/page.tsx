import React from "react";
import Navbar from "@/app/website/components/global/navbar";
import Footer from "@/app/website/components/global/Footer";

const AboutPage = () => {
  return (
    <div className="flex flex-col min-h-screen bg-white text-black pt-20">
      <Navbar />
      <main className="flex-grow container mx-auto px-4 py-12">
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-center mb-12">
          About Actlify
        </h1>
        <div className="max-w-4xl mx-auto text-center text-gray-600 space-y-8">
          <div className="space-y-6">
            <p className="text-lg leading-relaxed">
              Actlify is your AI-powered growth partner, transforming B2B
              companies through intelligent automation and strategic
              implementation. We don't just build systems—we architect
              sustainable growth engines that scale with your vision.
            </p>

            <p className="text-lg leading-relaxed">
              Our mission is simple: democratize enterprise-level automation for
              ambitious businesses. Every company deserves access to world-class
              growth systems—without the complexity, overhead, or learning
              curve.
            </p>
          </div>

          <div className="space-y-6">
            <p className="text-lg leading-relaxed">
              We specialize in the full spectrum of growth automation: from
              AI-powered lead generation and intelligent follow-up sequences to
              automated project management and sales administration. Our
              approach combines cutting-edge technology with battle-tested
              strategies.
            </p>

            <p className="text-lg leading-relaxed">
              <strong className="text-black">Our Promise:</strong> Secure
              contracts, unlimited requests, weekly progress updates, and the
              flexibility to cancel anytime. We're not just vendors—we're your
              senior automation partners, invested in your long-term success.
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default AboutPage;
