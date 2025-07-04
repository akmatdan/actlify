"use client";

import React, { useState, useRef } from "react";
import { CardBody, CardContainer, CardItem } from "./3d-card";
import { LampComponent } from "./lamp";
import {
  CheckIcon,
  XIcon,
  HelpCircle,
  Activity,
  Video,
  AlertTriangle,
} from "lucide-react";
import Link from "next/link";
import PaymentButton from "@/components/global/payment-button";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

const currentUserPlan = "free";

const PricingSection = () => {
  return (
    <section className="w-full px-4 sm:px-6 md:px-10 py-10 md:py-20 bg-black text-white relative overflow-x-hidden">
      {/* Headline & Subheadline */}
      <div className="max-w-2xl mx-auto text-center mb-6 md:mb-10 mt-4 md:mt-8">
        <h1 className="text-2xl sm:text-3xl md:text-5xl font-extrabold mb-2 md:mb-3 text-gradient bg-gradient-to-b from-purple-200 to-purple-600 bg-clip-text text-transparent drop-shadow-lg">
          Protect Your Expertise. Unlock Hidden Value.
        </h1>
        <p className="text-base sm:text-lg text-neutral-300 mb-2 font-medium">
          Stop letting your best ideas slip away for free. Transform your
          knowledge into real revenue and impact—without holding back your
          genius.
        </p>
      </div>

      {/* Value Calculator */}
      <div className="flex justify-center mb-6 md:mb-10">
        <ValueLeakCalculator />
      </div>

      {/* Before/After Video Player Section */}
      {/* <div className="flex justify-center mb-16">
        <div className="w-full max-w-6xl bg-gradient-to-br from-neutral-900/90 to-neutral-950/80 border border-neutral-800 rounded-2xl shadow-xl p-6 md:p-10">
          <BeforeAfterVideoSection />
        </div>
      </div> */}

      {/* Pricing Table */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-8 mb-10 md:mb-16 px-1 sm:px-2">
        {/* Sniper (Free) */}
        <CardContainer className="w-full h-full">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            whileHover={{ scale: 1.04, boxShadow: "0 0 32px 0 #a78bfa33" }}
            transition={{ duration: 0.5, delay: 0 }}
          >
            <CardBody className="bg-black border border-neutral-800 rounded-2xl flex flex-col shadow-lg w-full h-full p-8 transition-all duration-300 hover:border-purple-500 hover:shadow-lg hover:shadow-purple-500/20">
              <div className="flex flex-col items-center mb-6">
                <div className="w-10 h-10 rounded-lg flex items-center justify-center bg-purple-900 mb-3">
                  <svg
                    width="24"
                    height="24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    className="text-purple-400"
                  >
                    <path d="M13 2v8h8" />
                    <path d="M13 14v8" />
                    <path d="M13 14l-8 8" />
                  </svg>
                </div>
                <div className="text-lg font-semibold text-white mb-1">
                  Sniper
                </div>
                <div className="text-3xl font-extrabold text-white mb-1">
                  Free
                </div>
                <div className="text-neutral-400 mb-4 text-sm">
                  Perfect for testing the waters
                </div>
              </div>
              <ul className="mb-6 space-y-2 text-sm text-neutral-200">
                <li className="flex items-center gap-2">
                  <CheckIcon className="w-4 h-4 text-purple-400" />3 videos per
                  month
                </li>
                <li className="flex items-center gap-2">
                  <CheckIcon className="w-4 h-4 text-purple-400" />
                  Basic leak detection
                </li>
                <li className="flex items-center gap-2">
                  <CheckIcon className="w-4 h-4 text-purple-400" />
                  Standard redaction
                </li>
                <li className="flex items-center gap-2">
                  <CheckIcon className="w-4 h-4 text-purple-400" />
                  Email support
                </li>
                <li className="flex items-center gap-2">
                  <CheckIcon className="w-4 h-4 text-purple-400" />
                  Watermarked exports
                </li>
              </ul>
              <button className="w-full py-2 rounded-lg border border-neutral-600 text-white font-bold bg-transparent hover:bg-neutral-800 transition">
                Start Free
              </button>
            </CardBody>
          </motion.div>
        </CardContainer>
        {/* Hunter (Most Popular) */}
        <CardContainer className="w-full h-full">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            whileHover={{
              scale: 1.06,
              boxShadow: "0 0 48px 0rgba(250, 139, 241, 0.4)",
            }}
            transition={{ duration: 0.5, delay: 0.12 }}
            className="relative"
          >
            <CardBody className="bg-gray border border-neutral-800 rounded-2xl flex flex-col shadow-lg w-full h-full p-8 transition-all duration-300 hover:border-purple-500 hover:shadow-lg hover:shadow-purple-500/20">
              <div className="absolute -top-5 left-1/2 -translate-x-1/2 z-10">
                <span className="bg-purple-600 text-white text-xs font-bold px-4 py-1 rounded-full shadow-lg">
                  Most Popular
                </span>
              </div>
              <div className="flex flex-col items-center mb-6 mt-4">
                <div className="w-10 h-10 rounded-lg flex items-center justify-center bg-purple-900 mb-3">
                  <svg
                    width="24"
                    height="24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    className="text-purple-400"
                  >
                    <path d="M12 2l3 7h7l-5.5 4.5L18 21l-6-4-6 4 1.5-7.5L2 9h7z" />
                  </svg>
                </div>
                <div className="text-lg font-semibold text-white mb-1">
                  Hunter
                </div>
                <div className="text-3xl font-extrabold text-white mb-1">
                  $97
                </div>
                <div className="text-neutral-400 mb-4 text-sm">
                  For serious content creators
                </div>
              </div>
              <ul className="mb-6 space-y-2 text-sm text-neutral-200">
                <li className="flex items-center gap-2">
                  <CheckIcon className="w-4 h-4 text-purple-400" />
                  Unlimited videos
                </li>
                <li className="flex items-center gap-2">
                  <CheckIcon className="w-4 h-4 text-purple-400" />
                  Advanced leak scoring
                </li>
                <li className="flex items-center gap-2">
                  <CheckIcon className="w-4 h-4 text-purple-400" />
                  Custom redaction styles
                </li>
                <li className="flex items-center gap-2">
                  <CheckIcon className="w-4 h-4 text-purple-400" />
                  Lead capture integration
                </li>
                <li className="flex items-center gap-2">
                  <CheckIcon className="w-4 h-4 text-purple-400" />
                  Analytics dashboard
                </li>
                <li className="flex items-center gap-2">
                  <CheckIcon className="w-4 h-4 text-purple-400" />
                  Priority support
                </li>
                <li className="flex items-center gap-2">
                  <CheckIcon className="w-4 h-4 text-purple-400" />
                  White-label exports
                </li>
              </ul>
              <button className="w-full py-2 rounded-lg bg-purple-600 text-white font-bold mt-auto hover:bg-purple-700 transition">
                Start Hunting
              </button>
            </CardBody>
          </motion.div>
        </CardContainer>
        {/* Enterprise (Custom) */}
        <CardContainer className="w-full h-full">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            whileHover={{ scale: 1.04, boxShadow: "0 0 32px 0 #a78bfa33" }}
            transition={{ duration: 0.5, delay: 0.24 }}
          >
            <CardBody className="bg-gray border border-neutral-800 rounded-2xl flex flex-col shadow-lg w-full h-full p-8 transition-all duration-300 hover:border-purple-500 hover:shadow-lg hover:shadow-purple-500/20">
              <div className="flex flex-col items-center mb-6">
                <div className="w-10 h-10 rounded-lg flex items-center justify-center bg-purple-900 mb-3">
                  <svg
                    width="24"
                    height="24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    className="text-purple-400"
                  >
                    <path d="M12 2l3 7h7l-5.5 4.5L18 21l-6-4-6 4 1.5-7.5L2 9h7z" />
                  </svg>
                </div>
                <div className="text-lg font-semibold text-white mb-1">
                  Enterprise
                </div>
                <div className="text-3xl font-extrabold text-white mb-1">
                  Custom
                </div>
                <div className="text-neutral-400 mb-4 text-sm">
                  For teams and agencies
                </div>
              </div>
              <ul className="mb-6 space-y-2 text-sm text-neutral-200">
                <li className="flex items-center gap-2">
                  <CheckIcon className="w-4 h-4 text-purple-400" />
                  Everything in Hunter
                </li>
                <li className="flex items-center gap-2">
                  <CheckIcon className="w-4 h-4 text-purple-400" />
                  Team collaboration
                </li>
                <li className="flex items-center gap-2">
                  <CheckIcon className="w-4 h-4 text-purple-400" />
                  API access
                </li>
                <li className="flex items-center gap-2">
                  <CheckIcon className="w-4 h-4 text-purple-400" />
                  Custom integrations
                </li>
                <li className="flex items-center gap-2">
                  <CheckIcon className="w-4 h-4 text-purple-400" />
                  Dedicated support
                </li>
                <li className="flex items-center gap-2">
                  <CheckIcon className="w-4 h-4 text-purple-400" />
                  SLA guarantee
                </li>
              </ul>
              <button className="w-full py-2 rounded-lg border border-neutral-600 text-white font-bold bg-transparent hover:bg-neutral-800 transition">
                Contact Sales
              </button>
            </CardBody>
          </motion.div>
        </CardContainer>
      </div>

      {/* Guarantee */}
      {/* <div className="max-w-2xl mx-auto text-center ">
        <div className="bg-gradient-to-b from-green-900/30 to-green-900/10 border border-green-700 rounded-xl p-4 sm:p-6">
          <div className="text-lg sm:text-2xl font-bold text-green-400 mb-2">
            150% ROI Guarantee
          </div>
          <div className="text-neutral-200 mb-2 text-sm sm:text-base">
            Find & recover 3X your investment in 90 days or we'll refund{" "}
            <span className="font-bold text-green-300">150%</span>.
          </div>
        </div>
      </div> */}

      {/* Conversion Boosters */}
      {/* <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
        <div className="bg-gradient-to-b from-purple-900/80 to-neutral-900 border-2 border-purple-600 rounded-2xl p-8 flex flex-col items-center shadow-xl hover:scale-[1.03] transition-transform duration-200 group">
          <div className="flex items-center justify-center w-12 h-12 rounded-full bg-purple-700/20 mb-4">
            <HelpCircle className="w-7 h-7 text-purple-400" />
          </div>
          <div className="font-extrabold text-xl mb-2 text-white text-center">
            Pre-Sell Quiz
          </div>
          <div className="text-neutral-300 mb-4 text-center">
            How much revenue do your free videos kill? 5 questions →
            personalized leak report.
          </div>
          <button className="px-5 py-2 rounded-lg bg-purple-600 text-white font-bold text-base shadow-md hover:bg-purple-700 transition-colors">
            Take the Quiz
          </button>
        </div>

        <div className="bg-gradient-to-b from-green-900/80 to-neutral-900 border-2 border-green-600 rounded-2xl p-8 flex flex-col items-center shadow-xl hover:scale-[1.03] transition-transform duration-200 group">
          <div className="flex items-center justify-center w-12 h-12 rounded-full bg-green-700/20 mb-4">
            <Activity className="w-7 h-7 text-green-400" />
          </div>
          <div className="font-extrabold text-xl mb-2 text-white text-center">
            Live Counter
          </div>
          <div className="text-neutral-300 mb-4 text-center">
            47 redacted sections unlocked in the last hour – $218K in offers
            protected.
          </div>
        </div>

        <div className="bg-gradient-to-b from-yellow-900/80 to-neutral-900 border-2 border-yellow-500 rounded-2xl p-8 flex flex-col items-center shadow-xl hover:scale-[1.03] transition-transform duration-200 group">
          <div className="flex items-center justify-center w-12 h-12 rounded-full bg-yellow-400/20 mb-4">
            <Video className="w-7 h-7 text-yellow-400" />
          </div>
          <div className="font-extrabold text-xl mb-2 text-white text-center">
            Founder Video Vault
          </div>
          <div className="text-neutral-300 mb-4 text-center">
            "I used to give away my $25K negotiation framework... until we built
            this."{" "}
            <span className="block mt-1">
              (Unlock redacted sections by signing up.)
            </span>
          </div>
          <button className="px-5 py-2 rounded-lg bg-yellow-400 text-black font-bold text-base shadow-md hover:bg-yellow-500 transition-colors">
            Unlock Vault
          </button>
        </div>
      </div> */}

      {/* Feature Translation Table */}
      {/* <div className="max-w-4xl mx-auto mb-8">
        <div className="text-xl font-bold mb-4 text-center">
          What Makes Us Different
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full text-sm text-left border border-neutral-800 rounded-xl overflow-hidden">
            <thead className="bg-neutral-800 text-neutral-200">
              <tr>
                <th className="px-4 py-2">Technical Term</th>
                <th className="px-4 py-2">Creator Value</th>
                <th className="px-4 py-2">Competitor Comparison</th>
              </tr>
            </thead>
            <tbody className="bg-neutral-900">
              <tr>
                <td className="px-4 py-2 border-t border-neutral-800">
                  AI value leak detection
                </td>
                <td className="px-4 py-2 border-t border-neutral-800">
                  Prevents you from accidentally solving their $10K problem
                </td>
                <td className="px-4 py-2 border-t border-neutral-800">
                  Loom: Records you giving away the farm
                </td>
              </tr>
              <tr>
                <td className="px-4 py-2 border-t border-neutral-800">
                  FOMO CTAs
                </td>
                <td className="px-4 py-2 border-t border-neutral-800">
                  Turns frustrated viewers into begging buyers
                </td>
                <td className="px-4 py-2 border-t border-neutral-800">
                  Descript: Only edits audio
                </td>
              </tr>
              <tr>
                <td className="px-4 py-2 border-t border-neutral-800">
                  IP Inheritance
                </td>
                <td className="px-4 py-2 border-t border-neutral-800">
                  Automatically packages your redacted content into new products
                </td>
                <td className="px-4 py-2 border-t border-neutral-800">
                  Kajabi: Makes you manually build courses
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div> */}

      {/* Why This Converts Section
      <div className="max-w-3xl mx-auto text-center mb-8">
        <div className="text-xl font-bold mb-2">
          Why This Offer Is Unbeatable
        </div>
        <ul className="text-neutral-300 text-left mx-auto max-w-xl list-disc list-inside">
          <li>
            Solves the #1 pain: losing revenue by giving away your best ideas
            for free
          </li>
          <li>Outcome-based pricing: one client pays for 6+ months</li>
          <li>
            Choose your path: Stop bleeding, print money, or build a legacy
          </li>
        </ul>
      </div> */}
    </section>
  );
};

function formatCurrency(num: number) {
  return num.toLocaleString("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  });
}

function ValueLeakCalculator() {
  const [offerPrice, setOfferPrice] = useState("");
  const [videoViews, setVideoViews] = useState("");
  const [leak, setLeak] = useState<string | null>(null);

  function calculateLeak() {
    const price = parseFloat(offerPrice);
    const views = parseInt(videoViews);
    if (isNaN(price) || isNaN(views) || price <= 0 || views <= 0) {
      setLeak(null);
      return;
    }
    // Assume 1.67% of viewers would have bought (industry avg. for strong offers)
    const leakValue = price * views * 0.0167;
    setLeak(formatCurrency(leakValue) + "/month");
  }

  return (
    <div className="w-full max-w-2xl bg-neutral-900 border border-neutral-800 rounded-2xl p-8 shadow-2xl flex flex-col items-center">
      <div className="font-semibold mb-3 text-white text-xl">
        Discover Your Hidden Potential
      </div>
      <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-4 w-full">
        <input
          type="number"
          placeholder="Your avg. offer price"
          className="px-5 py-3 rounded-xl bg-neutral-800 text-lg text-neutral-200 border border-neutral-700 w-full sm:w-64 focus:outline-none focus:ring-2 focus:ring-purple-500 transition"
          value={offerPrice}
          onChange={(e) => setOfferPrice(e.target.value)}
        />
        <input
          type="number"
          placeholder="Monthly video views"
          className="px-5 py-3 rounded-xl bg-neutral-800 text-lg text-neutral-200 border border-neutral-700 w-full sm:w-64 focus:outline-none focus:ring-2 focus:ring-purple-500 transition"
          value={videoViews}
          onChange={(e) => setVideoViews(e.target.value)}
        />
        <button
          className="px-7 py-3 rounded-xl bg-purple-600 text-white font-bold text-lg shadow-md hover:bg-purple-700 transition-colors"
          onClick={calculateLeak}
        >
          Calculate
        </button>
      </div>
      <div className="mt-2 text-2xl font-bold text-purple-400">
        {leak ? (
          <>
            You're leaking <span>{leak}</span>
          </>
        ) : (
          <span>Enter your numbers to see your untapped value</span>
        )}
      </div>
    </div>
  );
}

function BeforeAfterVideoSection() {
  const [originalVideo, setOriginalVideo] = useState<string | null>(null);
  const videoInputRef = useRef<HTMLInputElement>(null);

  function handleVideoUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setOriginalVideo(url);
    }
  }

  return (
    <div className="flex flex-col md:flex-row gap-8 justify-center items-center mb-16">
      {/* Original Video */}
      <div className="flex-1 bg-neutral-900 rounded-xl p-6 text-center border border-neutral-800 flex flex-col">
        <div className="mb-2 text-neutral-400 text-sm">Original Video</div>
        <div className="aspect-video bg-neutral-800 rounded-lg mb-2 flex items-center justify-center text-2xl text-neutral-600 relative overflow-hidden">
          {originalVideo ? (
            <video
              src={originalVideo}
              controls
              className="w-full h-full object-contain rounded-lg"
            />
          ) : (
            <>
              <span>[Full Solution]</span>
              <button
                className="absolute bottom-4 left-1/2 -translate-x-1/2 px-4 py-2 rounded-lg bg-purple-700 text-white font-bold text-base shadow-md hover:bg-purple-800 transition-colors mt-4"
                onClick={() => videoInputRef.current?.click()}
              >
                Upload Video
              </button>
              <input
                type="file"
                accept="video/*"
                ref={videoInputRef}
                className="hidden"
                onChange={handleVideoUpload}
              />
            </>
          )}
        </div>
        <div className="text-red-400 font-semibold mt-2">
          This cost you {formatCurrency(7400)} in lost offers
        </div>
        <button className="mt-4 w-full py-2 rounded-lg bg-purple-600 text-white font-bold shadow-md hover:bg-purple-700 transition-colors">
          Protect My Revenue
        </button>
      </div>
      {/* Redacted Version */}
      <div className="flex-1 bg-neutral-900 rounded-xl p-6 text-center border border-neutral-800 flex flex-col">
        <div className="mb-2 text-neutral-400 text-sm">Redacted Version</div>
        <div className="aspect-video bg-neutral-800 rounded-lg mb-2 flex items-center justify-center text-2xl text-neutral-100 relative overflow-hidden">
          {originalVideo ? (
            <video
              src={originalVideo}
              className="w-full h-full object-contain rounded-lg blur-sm brightness-75"
              muted
              autoPlay
              loop
            />
          ) : (
            <span>[Redacted Preview]</span>
          )}
          {originalVideo && (
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-2xl font-bold text-white/80 bg-black/60 px-4 py-2 rounded-lg">
                [Redacted]
              </span>
            </div>
          )}
        </div>
        <div className="text-green-400 font-semibold mt-2">
          Generated {Math.round(11 * 0.0055)} booked calls (
          {formatCurrency(55000)} pipeline)
        </div>
        <button className="mt-4 w-full py-2 rounded-lg bg-yellow-400 text-black font-bold shadow-md hover:bg-yellow-500 transition-colors">
          Unlock Redacted Version
        </button>
      </div>
    </div>
  );
}

export default PricingSection;
