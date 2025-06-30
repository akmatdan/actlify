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
        {/* Sniper Tier */}
        <CardContainer className="w-full h-full">
          <CardBody className="bg-neutral-900 border border-neutral-800 rounded-2xl p-4 sm:p-6 md:p-8 flex flex-col shadow-lg w-full h-full">
            <CardItem
              translateZ={20}
              className="text-purple-400 font-bold text-base sm:text-lg mb-1 sm:mb-2"
            >
              Sniper <span className="text-xs font-normal">(DIY Armor)</span>
            </CardItem>
            <CardItem
              translateZ={40}
              className="text-2xl sm:text-3xl md:text-4xl font-bold mb-1 sm:mb-2"
            >
              $297<span className="text-base sm:text-lg font-normal">/mo</span>
            </CardItem>
            <CardItem
              translateZ={10}
              className="italic text-neutral-400 mb-2 sm:mb-4 text-xs sm:text-sm"
            >
              Save your best insights from free giveaway
            </CardItem>
            <ul className="mb-2 sm:mb-4 space-y-1 sm:space-y-2 text-xs sm:text-sm">
              <li>Protect 5 videos/month</li>
              <li>AI "revenue leak" detection</li>
              <li>Basic redaction (blur/beep)</li>
              <li>Redaction click-to-CTA</li>
            </ul>
            <CardItem
              translateZ={10}
              className="text-green-400 font-semibold mb-2 sm:mb-4 text-xs sm:text-sm"
            >
              Pays for itself when 1 viewer books a call instead of solving
              alone
            </CardItem>
            <CardItem translateZ={30} className="w-full">
              <button className="w-full py-2 rounded-lg bg-purple-600 text-white font-bold mt-auto text-sm sm:text-base">
                Start with Sniper
              </button>
            </CardItem>
          </CardBody>
        </CardContainer>
        {/* Sniper Elite Tier */}
        <CardContainer className="w-full h-full">
          <CardBody className="bg-gradient-to-b from-purple-900/80 to-neutral-900 border-2 border-purple-500 rounded-2xl p-4 sm:p-6 md:p-8 flex flex-col shadow-xl relative w-full h-full">
            <CardItem
              translateZ={30}
              className="absolute top-2 right-2 sm:top-4 sm:right-4 bg-purple-600 text-white text-xs font-bold px-2 sm:px-3 py-1 rounded-full"
            >
              Most Popular
            </CardItem>
            <CardItem
              translateZ={20}
              className="text-purple-200 font-bold text-base sm:text-lg mb-1 sm:mb-2"
            >
              Sniper Elite{" "}
              <span className="text-xs font-normal">(Profit Maximizer)</span>
            </CardItem>
            <CardItem
              translateZ={40}
              className="text-2xl sm:text-3xl md:text-4xl font-bold mb-1 sm:mb-2"
            >
              $1,497
              <span className="text-base sm:text-lg font-normal">/mo</span>
            </CardItem>
            <CardItem
              translateZ={10}
              className="italic text-neutral-300 mb-2 sm:mb-4 text-xs sm:text-sm"
            >
              Turn free content into your #1 sales rep
            </CardItem>
            <ul className="mb-2 sm:mb-4 space-y-1 sm:space-y-2 text-xs sm:text-sm">
              <li>Everything in Sniper +</li>
              <li>Unlimited videos</li>
              <li>AI teaser hook generator</li>
              <li>Auto FOMO CTAs ("Unlock this → Book call")</li>
              <li>Lead sync to Calendly/CRM</li>
              <li>"Value leak" prediction reports</li>
            </ul>
            <CardItem
              translateZ={10}
              className="text-green-400 font-semibold mb-2 sm:mb-4 text-xs sm:text-sm"
            >
              Generates 23+ booked calls/month (worth $115K+ at 5% close rate)
            </CardItem>
            <CardItem translateZ={30} className="w-full">
              <button className="w-full py-2 rounded-lg bg-purple-700 text-white font-bold mt-auto text-sm sm:text-base">
                Upgrade to Elite
              </button>
            </CardItem>
          </CardBody>
        </CardContainer>
        {/* The Vault Tier */}
        <CardContainer className="w-full h-full">
          <CardBody className="bg-neutral-900 border border-yellow-500 rounded-2xl p-4 sm:p-6 md:p-8 flex flex-col shadow-lg w-full h-full">
            <CardItem
              translateZ={20}
              className="text-yellow-400 font-bold text-base sm:text-lg mb-1 sm:mb-2"
            >
              The Vault{" "}
              <span className="text-xs font-normal">(Enterprise-Grade IP)</span>
            </CardItem>
            <CardItem
              translateZ={40}
              className="text-2xl sm:text-3xl md:text-4xl font-bold mb-1 sm:mb-2"
            >
              3%
              <span className="text-base sm:text-lg font-normal">
                {" "}
                of recovered revenue
              </span>
            </CardItem>
            <CardItem
              translateZ={10}
              className="italic text-neutral-400 mb-2 sm:mb-4 text-xs sm:text-sm"
            >
              Your genius monetized – forever
            </CardItem>
            <ul className="mb-2 sm:mb-4 space-y-1 sm:space-y-2 text-xs sm:text-sm">
              <li>Everything in Elite +</li>
              <li>
                AI-generated "IP Inheritance" (turns redacted content into
                sellable courses/PDFs)
              </li>
              <li>Custom content paywalls</li>
              <li>Whitelabeled unlock portal</li>
              <li>Dedicated "IP strategist"</li>
            </ul>
            <CardItem
              translateZ={10}
              className="text-green-400 font-semibold mb-2 sm:mb-4 text-xs sm:text-sm"
            >
              Creators avg. $28,500/month in passive IP sales ON TOP of service
              revenue
            </CardItem>
            <CardItem translateZ={30} className="w-full">
              <button className="w-full py-2 rounded-lg bg-yellow-500 text-black font-bold mt-auto text-sm sm:text-base">
                Apply for Vault
              </button>
            </CardItem>
          </CardBody>
        </CardContainer>
      </div>

      {/* Guarantee */}
      <div className="max-w-2xl mx-auto text-center ">
        <div className="bg-gradient-to-b from-green-900/30 to-green-900/10 border border-green-700 rounded-xl p-4 sm:p-6">
          <div className="text-lg sm:text-2xl font-bold text-green-400 mb-2">
            150% ROI Guarantee
          </div>
          <div className="text-neutral-200 mb-2 text-sm sm:text-base">
            Find & recover 3X your investment in 90 days or we'll refund{" "}
            <span className="font-bold text-green-300">150%</span>.
          </div>
        </div>
      </div>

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
