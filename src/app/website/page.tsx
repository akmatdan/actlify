import Navbar from "./components/global/navbar";
import ResultsSection from "./components/global/ResultsSection";
import HowItWorksSection from "./components/global/HowItWorksSection";
import PricingSection from "./components/global/PricingSection";
import CtaSection from "./components/global/CtaSection";
import Footer from "./components/global/Footer";
import ClientHeroSection from "./components/clients/ClientHeroSection";
import ClientLogosSection from "./components/clients/ClientLogosSection";
import React from "react";
import { ContainerScroll } from "./components/global/container-scroll-animation";
import { InfiniteMovingCards } from "./components/global/infinite-moving-cards";
import { MOVING_CARDS } from "@/constants";

export default function Home() {
  return (
    <main className="flex flex-col bg-black min-h-screen">
      <Navbar />
      {/* Hero Section */}
      <section className="flex flex-col items-center justify-center flex-1 text-center px-4 pt-32 pb-20 bg-black">
        <h1 className="text-4xl md:text-7xl font-extrabold text-white mb-8 leading-tight">
          Growth systems
          <br />
          for B2B companies.
        </h1>
        <p className="text-lg text-neutral-300 max-w-2xl mx-auto mb-8">
          Actlify helps B2B companies unlock growth with AI automation systems
          for lead generation, fulfillment, hiring, and sales. Unlimited
          requests. Senior automation experts. Cancel anytime.
        </p>
        <a
          href="/website/contact"
          className="inline-block mt-6 px-8 py-4 bg-white text-black font-semibold rounded-lg shadow hover:bg-neutral-200 transition text-lg"
        >
          Let&apos;s talk
        </a>
      </section>
      <ContainerScroll />
      <ResultsSection />
      <HowItWorksSection />

      {/* Results/Case Studies Section */}
      <section className="bg-neutral-950 py-16">
        <div className="max-w-5xl mx-auto px-4">
          <h2 className="text-3xl md:text-5xl font-bold text-white text-center mb-12">
            Things We&apos;ve Done
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-neutral-900 rounded-xl p-8 border border-neutral-800 text-white text-center">
              <div className="text-4xl font-extrabold mb-2">
                $10.5K/MO → $92K/MO
              </div>
              <div className="text-lg text-neutral-300 mb-2">
                with Cold Email Systems
              </div>
              <div className="text-neutral-400">
                Built and automated outbound for a SaaS, scaling revenue 8x in 6
                months.
              </div>
            </div>
            <div className="bg-neutral-900 rounded-xl p-8 border border-neutral-800 text-white text-center">
              <div className="text-4xl font-extrabold mb-2">50K Followers</div>
              <div className="text-lg text-neutral-300 mb-2">
                Automated IG Scraping
              </div>
              <div className="text-neutral-400">
                Automated content and growth for a B2B influencer, 50K followers
                in 2 months.
              </div>
            </div>
            <div className="bg-neutral-900 rounded-xl p-8 border border-neutral-800 text-white text-center">
              <div className="text-4xl font-extrabold mb-2">
                $125K/MO → $225K/MO
              </div>
              <div className="text-lg text-neutral-300 mb-2">
                with Coaching Systems
              </div>
              <div className="text-neutral-400">
                Automated onboarding, fulfillment, and upsells for a coaching
                business.
              </div>
            </div>
            <div className="bg-neutral-900 rounded-xl p-8 border border-neutral-800 text-white text-center">
              <div className="text-4xl font-extrabold mb-2">8-Figure</div>
              <div className="text-lg text-neutral-300 mb-2">
                Content Generation Systems
              </div>
              <div className="text-neutral-400">
                Built AI-powered content engines for B2B brands, driving massive
                reach.
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* What You Get / Services Section */}
      <section className="bg-black py-16">
        <div className="max-w-5xl mx-auto px-4">
          <h2 className="text-3xl md:text-5xl font-bold text-white text-center mb-12">
            What You Get
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-neutral-900 rounded-xl p-8 border border-neutral-800 text-white">
              <h3 className="text-2xl font-bold mb-2">Lead Generation</h3>
              <ul className="list-disc list-inside text-neutral-300 mb-2">
                <li>AI Cold Email Systems</li>
                <li>Application Systems</li>
                <li>Content Systems</li>
              </ul>
            </div>
            <div className="bg-neutral-900 rounded-xl p-8 border border-neutral-800 text-white">
              <h3 className="text-2xl font-bold mb-2">Project Management</h3>
              <ul className="list-disc list-inside text-neutral-300 mb-2">
                <li>AI Automated Fulfillment</li>
                <li>AI Onboarding Systems</li>
                <li>PM Systems</li>
              </ul>
            </div>
            <div className="bg-neutral-900 rounded-xl p-8 border border-neutral-800 text-white">
              <h3 className="text-2xl font-bold mb-2">Hiring Systems</h3>
              <ul className="list-disc list-inside text-neutral-300 mb-2">
                <li>Intake Systems</li>
                <li>AI Scoring Systems</li>
                <li>Trial Systems</li>
              </ul>
            </div>
            <div className="bg-neutral-900 rounded-xl p-8 border border-neutral-800 text-white">
              <h3 className="text-2xl font-bold mb-2">Sales Administration</h3>
              <ul className="list-disc list-inside text-neutral-300 mb-2">
                <li>Customized CRMs</li>
                <li>AI Asset Generators</li>
                <li>AI Nurture Systems</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials/Clients Section */}
      <ClientHeroSection />
      <ClientLogosSection />

      {/* Pricing Section */}
      <PricingSection />

      {/* Final CTA Section */}
      <CtaSection />
      <Footer />
    </main>
  );
}
