import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Code, Zap, Target, Users } from "lucide-react";

export default function BetaAccessPage() {
  const achievements = [
    {
      icon: Code,
      number: "5+",
      label: "Years",
      description: "Deep diving into AI since 2021",
    },
    {
      icon: Zap,
      number: "23+",
      label: "Projects Built",
      description: "AI experiments and prototypes",
    },
    {
      icon: Target,
      number: "11+",
      label: "Businesses Helped",
      description: "Small businesses and startups",
    },
    {
      icon: Users,
      number: "100%",
      label: "Passion Driven",
      description: "Committed to making AI accessible",
    },
  ];

  return (
    <section
      id="about"
      className="w-full bg-white text-black py-32  relative overflow-hidden"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-8 md:px-12 lg:px-16 xl:px-20 relative z-10">
        {/* Section Tag */}
        {/* <div className="mb-16 flex items-center gap-3">
          <span className="inline-flex h-8 items-center rounded-full bg-white/10 backdrop-blur-sm border border-white/20 px-4 text-sm font-medium text-white/90">
            <div className="w-2 h-2 bg-green-400 rounded-full mr-2"></div>3
            <span className="ml-2 opacity-80">About</span>
          </span>
        </div> */}
        <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-20 text-black leading-[0.9]">
          <span className="bg-gradient-to-r from-blue-700 via-orange-400 to-blue-400 bg-clip-text text-transparent">
            Your partner in AI growth
          </span>
        </h2>
        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-start">
          {/* Left Side - Profile */}
          <div className="space-y-8">
            {/* Profile Image */}
            <div className="relative w-80 h-80 mx-auto lg:mx-0">
              <div className="relative w-full h-full rounded-3xl overflow-hidden border-2 border-black/20">
                <Image
                  src="/profile.png"
                  alt="Founder Profile"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent"></div>
              </div>
            </div>

            {/* Profile Info */}
            <div className="space-y-6">
              <div>
                <h3 className="text-2xl font-bold text-black mb-2">
                  Daniel Akmat
                </h3>
                <p className="text-lg text-black/80">
                  Partner / AI implementer
                </p>
              </div>
              <p className="text-black/70 leading-relaxed text-lg">
                I'm passionate about AI and its potential to help your business
                grow. What started as curiosity and experimentation has become a
                mission: to make AI-powered growth accessible to every company,
                not just tech giants.
              </p>
              <p className="text-black/70 leading-relaxed">
                I've been experimenting with AI tools and learning about their
                potential to transform how businesses operate. Every day brings
                new discoveries and possibilities. I've helped several small
                businesses implement AI solutions that have improved their
                efficiency and growth.
              </p>
            </div>
          </div>
          {/* Right Side - Stats Grid */}
          <div className="space-y-8">
            <div className="grid grid-cols-2 gap-6">
              {achievements.map((achievement, index) => {
                const IconComponent = achievement.icon;
                return (
                  <div
                    key={index}
                    className="p-6 bg-black/5 backdrop-blur-sm border border-black/10 rounded-2xl text-center group hover:bg-black/10 transition-all duration-300"
                  >
                    <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-black/10 mb-4 mx-auto group-hover:scale-110 transition-transform duration-300">
                      <IconComponent className="w-6 h-6 text-black" />
                    </div>
                    <div className="text-2xl font-bold text-black mb-2">
                      {achievement.number}
                    </div>
                    <div className="text-sm font-semibold text-black/80 mb-2">
                      {achievement.label}
                    </div>
                    <div className="text-xs text-black/60 leading-tight">
                      {achievement.description}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* CTA Section */}
            <div className="pt-8">
              <h3 className="text-2xl md:text-3xl font-bold text-black mb-4">
                Ready to work together?
              </h3>
              <p className="text-black/70 text-lg mb-6">
                Let's discuss how AI can transform your business growth.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  href="https://cal.com/actlify/30min"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-3 bg-black text-white px-6 py-2 rounded-full text-md font-semibold transition-all duration-300 hover:scale-105 shadow-2xl"
                >
                  Let's talk
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
