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
            We are dedicated to transforming meetings from time sinks into
            productive, actionable sessions.
          </p>
          <p>
            Our mission is to leverage cutting-edge AI to automatically capture
            insights, assign tasks, and ensure follow-through, freeing up teams
            to focus on what matters most.
          </p>
          <p>
            Founded by a team passionate about efficiency and clear
            communication, Actlify aims to be the essential tool for effective
            collaboration.
          </p>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default AboutPage;
