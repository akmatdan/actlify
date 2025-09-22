import React from "react";
import Link from "next/link";
import AnimatedTaskList from "@/components/ui/animated-task-list";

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
              We help B2B companies generate 50+ qualified leads monthly through
              AI-powered outreach, automated follow-ups, and intelligent lead
              scoring.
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

          {/* Right Content - Animated Task List */}
          <div className="hidden lg:block">
            <AnimatedTaskList />
          </div>
        </div>

        {/* Mobile Animated Task List - Below Get Started */}
        <div className="lg:hidden mt-12 flex justify-center">
          <div className="w-full max-w-xs">
            <AnimatedTaskList size="mobile" />
          </div>
        </div>

        {/* Bottom Stats - Minimal */}
        <div className="absolute bottom-8 left-6 lg:left-12">
          <div className="flex items-center gap-8 text-sm text-slate-400">
            <div>20+ Qualified Leads/Month</div>
            <div className="w-1 h-1 bg-slate-300 rounded-full"></div>
            <div>3x Faster Sales Cycle</div>
            <div className="w-1 h-1 bg-slate-300 rounded-full"></div>
            <div>40% Higher Close Rate</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroOverlay;
