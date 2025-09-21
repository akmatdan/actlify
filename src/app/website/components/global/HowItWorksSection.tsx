import React from "react";
import Link from "next/link";
import { GlowCard } from "@/components/ui/spotlight-card";
import { ArrowRight, TrendingUp, Users, Zap, Target } from "lucide-react";

const HowItWorksSection = () => {
  const processSteps = [
    {
      title: "Discovery & Analysis",
      description:
        "We dive deep into your business, analyzing current performance, identifying growth opportunities, and mapping your customer journey.",
      icon: Target,
      glowColor: "blue" as const,
      stats: "10+ companies invested with measurable returns",
    },
    {
      title: "AI-Powered Strategy",
      description:
        "Our proprietary AI framework creates a customized growth strategy tailored to your specific market, audience, and business goals.",
      icon: Zap,
      glowColor: "purple" as const,
      stats: "95% accuracy rate",
    },
    {
      title: "Implementation & Scale",
      description:
        "We execute the strategy using our proven systems, monitoring performance and optimizing for maximum ROI and sustainable growth.",
      icon: TrendingUp,
      glowColor: "green" as const,
      stats: "150% average ROI",
    },
    {
      title: "Team & Training",
      description:
        "We build and train you and your internal team on our systems, ensuring long-term success and knowledge transfer for continued growth. Weekly check-ins and support.",
      icon: Users,
      glowColor: "orange" as const,
      stats: "5+ trained teams",
    },
  ];

  return (
    <section
      id="case-studies"
      className="w-full bg-white text-black py-24 md:py-32 relative overflow-hidden"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-8 md:px-12 lg:px-16 xl:px-20 relative z-10">
        {/* Section Tag */}
        {/* <div className="mb-16 flex items-center gap-3">
          <span className="inline-flex h-8 items-center rounded-full bg-white/10 backdrop-blur-sm border border-white/20 px-4 text-sm font-medium text-white/90">
            <div className="w-2 h-2 bg-purple-400 rounded-full mr-2"></div>2
            <span className="ml-2 opacity-80">How We Work</span>
          </span>
        </div> */}

        <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-20 text-black leading-[0.9]">
          {" "}
          <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-blue-400 bg-clip-text text-transparent">
            Our Process
          </span>
        </h2>

        {/* Process Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
          {processSteps.map((step, index) => {
            const IconComponent = step.icon;
            return (
              <GlowCard
                key={index}
                glowColor={step.glowColor}
                customSize={true}
                className="h-[400px] w-full group cursor-pointer"
              >
                <div className="flex flex-col h-full">
                  {/* Icon */}
                  <div
                    className={`flex items-center justify-center w-16 h-16 rounded-2xl bg-white/10 backdrop-blur-sm border border-white/20 mb-6 group-hover:scale-110 transition-all duration-300 ${
                      step.glowColor === "blue"
                        ? "group-hover:border-blue-400/50 group-hover:bg-blue-400/10"
                        : step.glowColor === "purple"
                          ? "group-hover:border-purple-400/50 group-hover:bg-purple-400/10"
                          : step.glowColor === "green"
                            ? "group-hover:border-green-400/50 group-hover:bg-green-400/10"
                            : step.glowColor === "orange"
                              ? "group-hover:border-orange-400/50 group-hover:bg-orange-400/10"
                              : "group-hover:border-blue-400/50 group-hover:bg-blue-400/10"
                    }`}
                  >
                    <IconComponent
                      className={`w-8 h-8 text-white transition-colors duration-300 ${
                        step.glowColor === "blue"
                          ? "group-hover:text-blue-400"
                          : step.glowColor === "purple"
                            ? "group-hover:text-purple-400"
                            : step.glowColor === "green"
                              ? "group-hover:text-green-400"
                              : step.glowColor === "orange"
                                ? "group-hover:text-orange-400"
                                : "group-hover:text-blue-400"
                      }`}
                    />
                  </div>

                  {/* Step Number */}
                  <div className="text-sm font-semibold text-black/60 mb-2">
                    Step {index + 1}
                  </div>

                  {/* Title */}
                  <h3 className="text-xl font-bold text-black mb-4 transition-all">
                    {step.title}
                  </h3>

                  {/* Description */}
                  <p className="text-black/70 text-sm leading-relaxed flex-grow">
                    {step.description}
                  </p>

                  {/* Stats */}
                  <div className="mt-6 pt-4 border-t border-black/10">
                    <div className="text-xs font-semibold text-black/50 uppercase tracking-wider">
                      {step.stats}
                    </div>
                  </div>
                </div>
              </GlowCard>
            );
          })}
        </div>

        {/* Results Section */}
        <div className="">
          <h3 className="text-2xl md:text-3xl font-bold text-black mb-8">
            Ready to transform your business?
          </h3>
          <p className="text-black/70 text-lg mb-12 ">
            Join 10+ companies that have already scaled their revenue using our
            AI-driven growth framework.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <Link
              href="https://cal.com/actlify/30min"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-3 bg-black text-white px-6 py-2 rounded-full text-lg font-semibold transition-all duration-300 hover:scale-105 shadow-2xl"
            >
              Let's talk
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorksSection;
