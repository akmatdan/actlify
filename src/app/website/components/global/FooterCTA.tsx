import Link from "next/link";
import React from "react";

const FooterCTA = () => {
  return (
    <section
      id="contact"
      className="relative w-full bg-black text-white py-32 overflow-hidden"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-8 md:px-12 lg:px-16 xl:px-20 relative z-10">
        <div className="text-center">
          <div className="mb-16 flex gap-3">
            <span className="inline-flex h-8 items-center rounded-full bg-white/10 backdrop-blur-sm border border-white/20 px-4 text-sm font-medium text-white/90">
              <div className="w-2 h-2 bg-purple-400 rounded-full mr-2"></div>
              <span className="ml-2 opacity-80">Get Started</span>
            </span>
          </div>

          <h2 className="text-4xl md:text-6xl font-semibold tracking-tight mb-10 text-white max-w-4xl mx-auto">
            Start with a free, thirty minute{" "}
            <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-white-400 bg-clip-text text-transparent">
              growth mapping
            </span>{" "}
            call.
          </h2>

          <p className="text-lg text-white/70 mb-12 font-medium max-w-2xl mx-auto">
            Discover how our AI-powered solutions can transform your business
            operations and accelerate your growth.
          </p>

          <Link
            href="https://cal.com/actlify/30min"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-3 bg-white text-black px-6 py-2 rounded-full text-xl font-semibold hover:bg-blue-400/90 transition-all duration-300 hover:scale-105 shadow-2xl"
          >
            Let's talk
            <svg
              width="24"
              height="24"
              viewBox="0 0 16 16"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="group-hover:translate-x-1 transition-transform duration-300"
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

export default FooterCTA;
