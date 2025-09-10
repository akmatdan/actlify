import React from "react";
import Link from "next/link";

const HeroOverlay = () => {
  return (
    <div className="absolute inset-0 flex flex-col justify-center items-center px-6 sm:px-8 md:px-12 lg:px-16 top-1/2">
      <div className="max-w-6xl mx-auto w-full lg:px-5">
        <h1 className="text-4xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-white mb-6 sm:mb-8 leading-[0.9] tracking-tight">
          <span className="bg-gradient-to-r from-blue-700 to-blue-700 via-blue-400 bg-clip-text text-transparent">
            The AI growth partner{" "}
          </span>{" "}
          that actually delivers results for B2B companies.
        </h1>

        <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-white/80 mb-12 sm:mb-16  leading-relaxed font-light max-w-4xl">
          We combine proprietary AI technology with proven growth frameworks to
          solve your real business challenges. No fluff, no theory—just
          actionable strategies that drive measurable revenue growth and scale
          your business.
        </p>

        <div className="flex flex-col sm:flex-row gap-4">
          <Link
            href="https://cal.com/actlify/30min"
            target="_blank"
            rel="noopener noreferrer"
            className="group relative inline-flex items-center gap-2 bg-white text-black px-6 sm:px-8 py-2 sm:py-2 rounded-full text-sm sm:text-base lg:text-lg font-bold hover:bg-white/95 transition-all duration-300 hover:scale-105 shadow-2xl hover:shadow-white/20 border border-white/20 overflow-hidden justify-center"
          >
            <span className="relative z-10 flex items-center gap-2">
              Let's talk
              <svg
                width="16"
                height="16"
                className="sm:w-5 sm:h-5 group-hover:translate-x-1 transition-transform duration-300"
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
            </span>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default HeroOverlay;
