"use client";

import React from "react";
import { FeatureCarousel } from "@/components/ui/animated-feature-carousel";

const SERVICES_STEPS = [
  {
    id: "1",
    name: "Lead Generation",
    title: "Stop Losing Potential Customers",
    description:
      "Problem: Your sales team spends hours manually researching and reaching out to prospects, but most emails get ignored. Solution: Our AI automatically finds your ideal customers, writes personalized emails, and follows up until they respond. Result: 3x more qualified leads in half the time.",
  },
  {
    id: "2",
    name: "Project Management",
    title: "Eliminate Project Chaos",
    description:
      "Problem: Projects are constantly delayed, team members don't know what to do next, and clients are frustrated with missed deadlines. Solution: Our AI creates clear project roadmaps, assigns tasks automatically, and tracks progress in real-time. Result: Projects finish on time, every time.",
  },
  {
    id: "3",
    name: "Hiring Systems",
    title: "Find the Right People Faster",
    description:
      "Problem: You're drowning in resumes, spending weeks interviewing wrong candidates, and losing great people to competitors. Solution: Our AI screens candidates, scores them against your requirements, and only sends you the best matches. Result: Hire top talent in days, not months.",
  },
  {
    id: "4",
    name: "Workflow Automation",
    title: "Stop Doing Repetitive Work",
    description:
      "Problem: Your team wastes hours on boring, repetitive tasks that could be automated, leaving no time for important work. Solution: We connect all your tools and create smart workflows that handle routine tasks automatically. Result: Your team focuses on growing the business, not busywork.",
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
        {/* <div className="mb-16 flex items-center gap-3">
          <span className="inline-flex h-8 items-center rounded-full bg-white/10 backdrop-blur-sm border border-white/20 px-4 text-sm font-medium text-white/90">
            <div className="w-2 h-2 bg-purple-400 rounded-full mr-2"></div>4
            <span className="ml-2 opacity-80">Business Solutions</span>
          </span>
        </div> */}
        <h2 className="text-3xl sm:text-4xl md:text-6xl font-semibold tracking-tight mb-10 text-white leading-tight">
          We solve the problems that slow down your business.
        </h2>

        <div className="mt-16">
          <FeatureCarousel image={SERVICES_IMAGES} steps={SERVICES_STEPS} />
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
