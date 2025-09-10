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
      stats: "10+ companies analyzed",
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
        "We build and train your internal team on our systems, ensuring long-term success and knowledge transfer for continued growth.",
      icon: Users,
      glowColor: "orange" as const,
      stats: "5+ trained teams",
    },
  ];

  return (
    <section
      id="case-studies"
      className="w-full bg-black text-white py-24 md:py-32 relative overflow-hidden"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-8 md:px-12 lg:px-16 xl:px-20 relative z-10">
        {/* Section Tag */}
        <div className="mb-16 flex items-center gap-3">
          <span className="inline-flex h-8 items-center rounded-full bg-white/10 backdrop-blur-sm border border-white/20 px-4 text-sm font-medium text-white/90">
            <div className="w-2 h-2 bg-purple-400 rounded-full mr-2"></div>2
            <span className="ml-2 opacity-80">How We Work</span>
          </span>
        </div>

        <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-20 text-white leading-[0.9]">
          Our{" "}
          <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-white-400 bg-clip-text text-transparent">
            process
          </span>
          .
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
                  <div className="flex items-center justify-center w-16 h-16 rounded-2xl bg-white/10 backdrop-blur-sm border border-white/20 mb-6 group-hover:scale-110 transition-transform duration-300">
                    <IconComponent className="w-8 h-8 text-white" />
                  </div>

                  {/* Step Number */}
                  <div className="text-sm font-semibold text-white/60 mb-2">
                    Step {index + 1}
                  </div>

                  {/* Title */}
                  <h3 className="text-xl font-bold text-white mb-4 transition-all">
                    {step.title}
                  </h3>

                  {/* Description */}
                  <p className="text-white/70 text-sm leading-relaxed flex-grow">
                    {step.description}
                  </p>

                  {/* Stats */}
                  <div className="mt-6 pt-4 border-t border-white/10">
                    <div className="text-xs font-semibold text-white/50 uppercase tracking-wider">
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
          <h3 className="text-2xl md:text-3xl font-bold text-white mb-8">
            Ready to transform your business?
          </h3>
          <p className="text-white/70 text-lg mb-12 ">
            Join 10+ companies that have already scaled their revenue using our
            AI-driven growth framework.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <Link
              href="https://cal.com/actlify/30min"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-3 bg-white text-black px-6 py-2 rounded-full text-lg font-semibold hover:bg-white/90 transition-all duration-300 hover:scale-105 shadow-2xl"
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
