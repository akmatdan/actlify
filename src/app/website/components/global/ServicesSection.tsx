"use client";

import React from "react";
import { FeatureCarousel } from "@/components/ui/animated-feature-carousel";

const SERVICES_STEPS = [
  {
    id: "1",
    name: "Lead Generation",
    title: "AI-Powered Lead Generation",
    description:
      "Transform your outreach with intelligent cold email systems, automated application processes, and dynamic content generation that converts prospects into customers.",
  },
  {
    id: "2",
    name: "Project Management",
    title: "Automated Project Fulfillment",
    description:
      "Streamline your operations with AI-driven project management, automated onboarding systems, and intelligent workflow optimization that scales with your business.",
  },
  {
    id: "3",
    name: "Hiring Systems",
    title: "Smart Talent Acquisition",
    description:
      "Revolutionize your hiring process with AI-powered intake systems, intelligent candidate scoring, and comprehensive trial management that finds the perfect fit for your team.",
  },
  {
    id: "4",
    name: "Automation workflows",
    title: "Smart Automation workflows",
    description:
      "Maximize your workflow potential with custom integration of your tools, AI-generated assets, and automated nurture systems that get you results and grow your revenue.",
  },
];

const SERVICES_IMAGES = {
  alt: "Actlify Services",
  step1img1:
    "https://images.unsplash.com/photo-1551434678-e076c223a692?q=80&w=1740&auto=format&fit=crop&ixlib=rb-4.0.3",
  step1img2:
    "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1740&auto=format&fit=crop&ixlib=rb-4.0.3",
  step2img1:
    "https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=1740&auto=format&fit=crop&ixlib=rb-4.0.3",
  step2img2:
    "https://images.unsplash.com/photo-1553877522-43269d4ea984?q=80&w=1740&auto=format&fit=crop&ixlib=rb-4.0.3",
  step3img:
    "https://images.unsplash.com/photo-1521791136064-7986c2920216?q=80&w=1740&auto=format&fit=crop&ixlib=rb-4.0.3",
  step4img:
    "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1740&auto=format&fit=crop&ixlib=rb-4.0.3",
};

const ServicesSection = () => {
  return (
    <section
      id="services"
      className="relative w-full bg-black text-white py-32 overflow-hidden"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 relative z-10">
        <div className="mb-16 flex items-center gap-3">
          <span className="inline-flex h-8 items-center rounded-full bg-white/10 backdrop-blur-sm border border-white/20 px-4 text-sm font-medium text-white/90">
            <div className="w-2 h-2 bg-purple-400 rounded-full mr-2"></div>4
            <span className="ml-2 opacity-80">Our Services</span>
          </span>
        </div>
        <h2 className="text-3xl sm:text-4xl md:text-6xl font-semibold tracking-tight mb-10 text-white leading-tight">
          What we specialize in.
        </h2>

        <div className="mt-16">
          <FeatureCarousel image={SERVICES_IMAGES} steps={SERVICES_STEPS} />
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
