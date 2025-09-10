import React from "react";
import Link from "next/link";

const ResultsSection = () => {
  const clientLogos = [
    "POPULAR MECHANICS",
    "yahoo! finance",
    "DIGITAL JOURNAL",
    "AP Associated Press",
    "Bloomberg",
  ];

  return (
    <section className="w-full bg-black text-white py-32 md:py-40 relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-black-900/20 via-black-900/10 to-black-900/20"></div>

      <div className="mx-auto max-w-7xl px-6 sm:px-8 md:px-12 lg:px-16 xl:px-20 relative z-10">
        {/* Section Tag */}
        <div className="mb-16 flex items-center gap-3">
          <span className="inline-flex h-8 items-center rounded-full bg-white/10 backdrop-blur-sm border border-white/20 px-4 text-sm font-medium text-white/90">
            <div className="w-2 h-2 bg-green-400 rounded-full mr-2"></div>1
            <span className="ml-2 opacity-80">Introducing Actlify</span>
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          {/* Left Content */}
          <div className="space-y-10">
            <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold text-white leading-[0.9] tracking-tight">
              <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                $50M+ generated
              </span>{" "}
              across 200+ companies.
            </h2>

            <p className="text-lg sm:text-xl md:text-2xl text-white/80 leading-relaxed max-w-2xl font-light">
              We've helped businesses scale from startup to enterprise using our
              proprietary AI-driven growth framework. Real results, not just
              promises—actual revenue growth that transforms your business
              trajectory.
            </p>
          </div>

          {/* Right SVG Illustration */}
          <div className="relative group">
            <div className="relative w-full h-[600px] md:h-[700px] flex items-center justify-center">
              <svg
                viewBox="0 0 600 400"
                className="w-full h-full max-w-lg"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                {/* Background gradient */}
                <defs>
                  <linearGradient
                    id="bgGradient"
                    x1="0%"
                    y1="0%"
                    x2="100%"
                    y2="100%"
                  >
                    <stop offset="0%" stopColor="#1e40af" stopOpacity="0.1" />
                    <stop offset="50%" stopColor="#7c3aed" stopOpacity="0.05" />
                    <stop offset="100%" stopColor="#ec4899" stopOpacity="0.1" />
                  </linearGradient>
                  <linearGradient
                    id="chartGradient"
                    x1="0%"
                    y1="0%"
                    x2="100%"
                    y2="0%"
                  >
                    <stop offset="0%" stopColor="#3b82f6" />
                    <stop offset="50%" stopColor="#8b5cf6" />
                    <stop offset="100%" stopColor="#ec4899" />
                  </linearGradient>
                  <linearGradient
                    id="barGradient1"
                    x1="0%"
                    y1="0%"
                    x2="0%"
                    y2="100%"
                  >
                    <stop offset="0%" stopColor="#3b82f6" />
                    <stop offset="100%" stopColor="#1e40af" />
                  </linearGradient>
                  <linearGradient
                    id="barGradient2"
                    x1="0%"
                    y1="0%"
                    x2="0%"
                    y2="100%"
                  >
                    <stop offset="0%" stopColor="#8b5cf6" />
                    <stop offset="100%" stopColor="#7c3aed" />
                  </linearGradient>
                  <linearGradient
                    id="barGradient3"
                    x1="0%"
                    y1="0%"
                    x2="0%"
                    y2="100%"
                  >
                    <stop offset="0%" stopColor="#ec4899" />
                    <stop offset="100%" stopColor="#be185d" />
                  </linearGradient>
                </defs>

                {/* Background */}
                <rect
                  width="600"
                  height="400"
                  fill="url(#bgGradient)"
                  rx="20"
                />

                {/* Chart container */}
                <rect
                  x="50"
                  y="50"
                  width="500"
                  height="300"
                  fill="rgba(255,255,255,0.05)"
                  rx="15"
                  stroke="rgba(255,255,255,0.1)"
                  strokeWidth="1"
                />

                {/* Chart title */}
                <text
                  x="300"
                  y="90"
                  textAnchor="middle"
                  fill="white"
                  fontSize="24"
                  fontWeight="600"
                  fontFamily="system-ui"
                >
                  Revenue Growth Over Time
                </text>

                {/* Y-axis labels */}
                <text
                  x="30"
                  y="120"
                  fill="rgba(255,255,255,0.6)"
                  fontSize="14"
                  fontFamily="system-ui"
                >
                  $50M
                </text>
                <text
                  x="30"
                  y="160"
                  fill="rgba(255,255,255,0.6)"
                  fontSize="14"
                  fontFamily="system-ui"
                >
                  $40M
                </text>
                <text
                  x="30"
                  y="200"
                  fill="rgba(255,255,255,0.6)"
                  fontSize="14"
                  fontFamily="system-ui"
                >
                  $30M
                </text>
                <text
                  x="30"
                  y="240"
                  fill="rgba(255,255,255,0.6)"
                  fontSize="14"
                  fontFamily="system-ui"
                >
                  $20M
                </text>
                <text
                  x="30"
                  y="280"
                  fill="rgba(255,255,255,0.6)"
                  fontSize="14"
                  fontFamily="system-ui"
                >
                  $10M
                </text>
                <text
                  x="30"
                  y="320"
                  fill="rgba(255,255,255,0.6)"
                  fontSize="14"
                  fontFamily="system-ui"
                >
                  $0M
                </text>

                {/* Grid lines */}
                <line
                  x1="60"
                  y1="120"
                  x2="540"
                  y2="120"
                  stroke="rgba(255,255,255,0.1)"
                  strokeWidth="1"
                />
                <line
                  x1="60"
                  y1="160"
                  x2="540"
                  y2="160"
                  stroke="rgba(255,255,255,0.1)"
                  strokeWidth="1"
                />
                <line
                  x1="60"
                  y1="200"
                  x2="540"
                  y2="200"
                  stroke="rgba(255,255,255,0.1)"
                  strokeWidth="1"
                />
                <line
                  x1="60"
                  y1="240"
                  x2="540"
                  y2="240"
                  stroke="rgba(255,255,255,0.1)"
                  strokeWidth="1"
                />
                <line
                  x1="60"
                  y1="280"
                  x2="540"
                  y2="280"
                  stroke="rgba(255,255,255,0.1)"
                  strokeWidth="1"
                />
                <line
                  x1="60"
                  y1="320"
                  x2="540"
                  y2="320"
                  stroke="rgba(255,255,255,0.1)"
                  strokeWidth="1"
                />

                {/* Bars */}
                <rect
                  x="100"
                  y="200"
                  width="60"
                  height="120"
                  fill="url(#barGradient1)"
                  rx="4"
                />
                <rect
                  x="180"
                  y="160"
                  width="60"
                  height="160"
                  fill="url(#barGradient2)"
                  rx="4"
                />
                <rect
                  x="260"
                  y="120"
                  width="60"
                  height="200"
                  fill="url(#barGradient3)"
                  rx="4"
                />
                <rect
                  x="340"
                  y="100"
                  width="60"
                  height="220"
                  fill="url(#chartGradient)"
                  rx="4"
                />
                <rect
                  x="420"
                  y="80"
                  width="60"
                  height="240"
                  fill="url(#chartGradient)"
                  rx="4"
                />

                {/* X-axis labels */}
                <text
                  x="130"
                  y="370"
                  textAnchor="middle"
                  fill="rgba(255,255,255,0.6)"
                  fontSize="12"
                  fontFamily="system-ui"
                >
                  Q1
                </text>
                <text
                  x="210"
                  y="370"
                  textAnchor="middle"
                  fill="rgba(255,255,255,0.6)"
                  fontSize="12"
                  fontFamily="system-ui"
                >
                  Q2
                </text>
                <text
                  x="290"
                  y="370"
                  textAnchor="middle"
                  fill="rgba(255,255,255,0.6)"
                  fontSize="12"
                  fontFamily="system-ui"
                >
                  Q3
                </text>
                <text
                  x="370"
                  y="370"
                  textAnchor="middle"
                  fill="rgba(255,255,255,0.6)"
                  fontSize="12"
                  fontFamily="system-ui"
                >
                  Q4
                </text>
                <text
                  x="450"
                  y="370"
                  textAnchor="middle"
                  fill="rgba(255,255,255,0.6)"
                  fontSize="12"
                  fontFamily="system-ui"
                >
                  Q1+
                </text>

                {/* Value labels on bars */}
                <text
                  x="130"
                  y="190"
                  textAnchor="middle"
                  fill="white"
                  fontSize="12"
                  fontFamily="system-ui"
                  fontWeight="600"
                >
                  $15M
                </text>
                <text
                  x="210"
                  y="150"
                  textAnchor="middle"
                  fill="white"
                  fontSize="12"
                  fontFamily="system-ui"
                  fontWeight="600"
                >
                  $25M
                </text>
                <text
                  x="290"
                  y="110"
                  textAnchor="middle"
                  fill="white"
                  fontSize="12"
                  fontFamily="system-ui"
                  fontWeight="600"
                >
                  $35M
                </text>
                <text
                  x="370"
                  y="90"
                  textAnchor="middle"
                  fill="white"
                  fontSize="12"
                  fontFamily="system-ui"
                  fontWeight="600"
                >
                  $45M
                </text>
                <text
                  x="450"
                  y="70"
                  textAnchor="middle"
                  fill="white"
                  fontSize="12"
                  fontFamily="system-ui"
                  fontWeight="600"
                >
                  $50M+
                </text>

                {/* AI indicators */}
                <circle cx="130" cy="180" r="8" fill="#3b82f6" opacity="0.8">
                  <animate
                    attributeName="r"
                    values="8;12;8"
                    dur="2s"
                    repeatCount="indefinite"
                  />
                </circle>
                <circle cx="210" cy="140" r="8" fill="#8b5cf6" opacity="0.8">
                  <animate
                    attributeName="r"
                    values="8;12;8"
                    dur="2s"
                    begin="0.5s"
                    repeatCount="indefinite"
                  />
                </circle>
                <circle cx="290" cy="100" r="8" fill="#ec4899" opacity="0.8">
                  <animate
                    attributeName="r"
                    values="8;12;8"
                    dur="2s"
                    begin="1s"
                    repeatCount="indefinite"
                  />
                </circle>
                <circle cx="370" cy="80" r="8" fill="#3b82f6" opacity="0.8">
                  <animate
                    attributeName="r"
                    values="8;12;8"
                    dur="2s"
                    begin="1.5s"
                    repeatCount="indefinite"
                  />
                </circle>
                <circle cx="450" cy="60" r="8" fill="#8b5cf6" opacity="0.8">
                  <animate
                    attributeName="r"
                    values="8;12;8"
                    dur="2s"
                    begin="2s"
                    repeatCount="indefinite"
                  />
                </circle>
              </svg>
            </div>
            {/* Floating elements */}
            <div className="absolute -top-4 -right-4 w-24 h-24 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full opacity-20 blur-xl"></div>
            <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-gradient-to-r from-pink-500 to-orange-500 rounded-full opacity-20 blur-xl"></div>
          </div>
        </div>

        {/* Client Logos */}
        <div className="mt-32 pt-16 border-t border-white/10">
          <div className="text-center mb-12">
            <p className="text-white/60 text-lg font-medium">
              Trusted by industry leaders
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-12 md:gap-16">
            {clientLogos.map((logo, index) => (
              <div
                key={index}
                className="text-white/40 font-semibold text-lg md:text-xl hover:text-white transition-colors duration-300 hover:scale-110"
              >
                {logo}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ResultsSection;
