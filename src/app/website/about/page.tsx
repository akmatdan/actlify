import React from "react";
import Navbar from "@/app/website/components/global/navbar";
import Footer from "@/app/website/components/global/Footer";

const AboutPage = () => {
  return (
    <div className="flex flex-col min-h-screen bg-black text-white pt-20">
      <Navbar />
      <main className="flex-grow container mx-auto px-4 py-12">
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-center mb-12">
          About Actlify
        </h1>
        <div className="max-w-3xl mx-auto text-center text-neutral-300 space-y-6">
          <p>
            Actlify is an AI automation agency dedicated to building growth
            systems for B2B companies. We help our clients unlock new revenue,
            streamline operations, and scale faster using advanced automation
            and AI.
          </p>
          <p>
            Our mission is to empower ambitious businesses with custom-built
            automation for lead generation, project management, hiring, and
            sales administration. We believe every company deserves the leverage
            of a world-class automation team—without the overhead.
          </p>
          <p>
            With deep expertise in AI, process automation, and B2B growth, our
            team has helped companies achieve results like 8x revenue growth,
            50K+ new followers, and 7-figure content systems. We partner closely
            with our clients to deliver measurable impact, fast.
          </p>
          <p>
            Whether you want to automate outbound, onboarding, fulfillment, or
            sales, Actlify is your senior automation partner. No contracts.
            Unlimited requests. Cancel anytime.
          </p>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default AboutPage;
