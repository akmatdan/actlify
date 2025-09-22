import React from "react";
import Link from "next/link";
import Image from "next/image";

const HeroSection = () => {
  return (
    <section className="relative w-full min-h-screen flex items-center bg-white">
      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            {/* Badge */}
            <div className="inline-flex items-center bg-gray-800 text-white px-4 py-2 rounded-lg text-sm font-medium">
              <span className="bg-white text-gray-800 rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold mr-3">
                1
              </span>
              Introducing Actlify
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-black leading-tight">
              Tens of millions of dollars generated (& more saved).
            </h1>

            {/* Description */}
            <p className="text-lg text-gray-700 leading-relaxed max-w-2xl">
              Daniel & his team have generated millions across both SMB &
              enterprise. We use a proprietary, AI-driven consulting stack and a
              framework that dives deep into the heart of your business to fix
              real, practical problems—not just theoretical ones that look good
              on paper, but actual ways to drive revenue & grow.
            </p>

            {/* CTA Button */}
            <Link
              href="/website/request"
              className="inline-flex items-center gap-3 bg-black text-white px-8 py-4 rounded-lg text-lg font-medium hover:bg-gray-800 transition-colors"
            >
              Let's talk
              <svg
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M6 12L10 8L6 4"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </Link>
          </div>

          {/* Right Image */}
          <div className="relative">
            <div className="relative w-full h-96 lg:h-[500px] rounded-2xl overflow-hidden">
              <Image
                src="/profile.png"
                alt="Daniel Akmat - AI Automation Expert speaking on stage"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent"></div>
            </div>
          </div>
        </div>

        {/* Media Logos Section */}
        <div className="mt-20 pt-12 border-t border-gray-200">
          <div className="flex flex-wrap items-center justify-center gap-8 md:gap-12">
            <div className="text-sm font-semibold text-gray-600">
              POPULAR MECHANICS
            </div>
            <div className="text-sm font-semibold text-gray-600">
              yahoo! finance
            </div>
            <div className="text-sm font-semibold text-gray-600">
              DIGITAL JOURNAL
            </div>
            <div className="text-sm font-semibold text-gray-600">
              AP Associated Press
            </div>
            <div className="text-sm font-semibold text-gray-600">Bloomberg</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
