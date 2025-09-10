import React from "react";
import Link from "next/link";

const HeroSection = () => {
  return (
    <section className="relative w-full bg-neutral-100 min-h-screen flex items-center">
      {/* Abstract Background Graphic */}
      <div className="absolute top-0 right-0 w-1/2 h-full overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-neutral-200 via-neutral-300 to-neutral-400 transform rotate-12 scale-110 -translate-y-10 translate-x-10">
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent transform -skew-x-12"></div>
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent transform skew-x-12 translate-x-8"></div>
        </div>
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-6 w-full">
        <div className="max-w-2xl">
          <h1 className="text-5xl md:text-7xl font-bold text-black leading-tight mb-8">
            The definitive AI growth partner for fast-moving B2B companies.
          </h1>

          <Link
            href="/website/request"
            className="inline-flex items-center gap-2 bg-black text-white px-6 py-4 rounded-full text-lg font-medium hover:bg-black/90 transition-colors"
          >
            Let's talk
            <svg
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="ml-1"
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
      </div>
    </section>
  );
};

export default HeroSection;
