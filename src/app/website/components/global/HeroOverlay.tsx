import React from "react";
import Link from "next/link";

const HeroOverlay = () => {
  return (
    <div className="relative h-screen flex items-center">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 w-full">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            {/* Minimal Badge */}
            <div className="inline-flex items-center gap-2 text-sm text-slate-500 uppercase tracking-wider">
              <div className="w-1 h-1 bg-green-400 rounded-full"></div>
              live
            </div>

            {/* Main Headline */}
            <h1 className="text-6xl lg:text-8xl font-bold leading-[0.9] tracking-tight">
              <span className="text-slate-900">AI Growth</span>
              <br />
              <span className="bg-gradient-to-r from-slate-500 to-slate-700 bg-clip-text text-transparent">
                Partner
              </span>
            </h1>

            {/* Minimal Description */}
            <p className="text-lg text-slate-600 max-w-md leading-relaxed">
              We help B2B companies scale with AI-driven lead generation and
              automated follow-ups.
            </p>

            {/* Single CTA */}
            <div className="pt-4">
              <Link
                href="https://cal.com/actlify/30min"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-3 text-slate-900 hover:text-slate-700 transition-colors duration-300"
              >
                <span className="text-lg font-medium">Get started</span>
                <div className="w-8 h-px bg-slate-200 group-hover:bg-slate-900 transition-colors duration-300 border-b-[1px] border-slate-200 group-hover:border-slate-900"></div>
                <svg
                  width="16"
                  height="16"
                  className="group-hover:translate-x-1 transition-transform duration-300"
                  viewBox="0 0 16 16"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M6 12L10 8L6 4"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </Link>
            </div>
          </div>

          {/* Right Content - Visual Element */}
          <div className="hidden lg:block">
            <div className="relative">
              {/* Floating Cards */}
              <div className="absolute -top-8 -right-8 w-32 h-32 bg-gradient-to-br from-blue-50 to-indigo-100 rounded-2xl rotate-12 opacity-60"></div>
              <div className="absolute top-16 -left-4 w-24 h-24 bg-gradient-to-br from-purple-50 to-pink-100 rounded-xl -rotate-6 opacity-40"></div>
              <div className="absolute -bottom-4 right-12 w-20 h-20 bg-gradient-to-br from-green-50 to-emerald-100 rounded-lg rotate-45 opacity-50"></div>

              {/* Main Card */}
              <div className="relative z-10 bg-white/80 backdrop-blur-sm border border-slate-200/50 rounded-3xl p-8 shadow-xl">
                <div className="space-y-6">
                  <div className="flex items-center gap-3">
                    <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                    <span className="text-sm text-slate-600">AI Active</span>
                  </div>

                  <div className="space-y-4">
                    <div className="h-2 bg-slate-200 rounded-full overflow-hidden">
                      <div className="h-full bg-gradient-to-r from-blue-500 to-purple-500 rounded-full w-3/4 animate-pulse"></div>
                    </div>
                    <div className="h-2 bg-slate-200 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-purple-500 to-pink-500 rounded-full w-1/2 animate-pulse"
                        style={{ animationDelay: "0.5s" }}
                      ></div>
                    </div>
                    <div className="h-2 bg-slate-200 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-pink-500 to-red-500 rounded-full w-5/6 animate-pulse"
                        style={{ animationDelay: "1s" }}
                      ></div>
                    </div>
                  </div>

                  <div className="text-right">
                    <div className="text-2xl font-light text-slate-900">
                      20+
                    </div>
                    <div className="text-xs text-slate-500">
                      Leads Generated
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Stats - Minimal */}
        <div className="absolute bottom-8 left-6 lg:left-12">
          <div className="flex items-center gap-8 text-sm text-slate-400">
            <div>20+ Qualified Leads</div>
            <div className="w-1 h-1 bg-slate-300 rounded-full"></div>
            <div>30 Day Guarantee</div>
            <div className="w-1 h-1 bg-slate-300 rounded-full"></div>
            <div>150% ROI</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroOverlay;
