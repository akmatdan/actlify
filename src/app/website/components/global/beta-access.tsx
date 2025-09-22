import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Code, Zap, Target, Users } from "lucide-react";

export default function BetaAccessPage() {
  const achievements = [
    {
      icon: Code,
      number: "",
      label: "Years Experience",
      description: "Building AI solutions",
    },
    {
      icon: Zap,
      number: "15+",
      label: "Automations Built",
      description: "Real business processes automated",
    },
    {
      icon: Target,
      number: "10+",
      label: "Businesses Transformed",
      description: "60-80% manual work reduction",
    },
    {
      icon: Users,
      number: "98%",
      label: "Client Retention",
      description: "Long-term partnerships built",
    },
  ];

  return (
    <section
      id="about"
      className="w-full bg-white text-black py-32 relative overflow-hidden"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-8 md:px-12 lg:px-16 xl:px-20 relative z-10">
        <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-20 text-black leading-[0.9]">
          <span className="bg-gradient-to-r from-gray-700 via-gray-500 to-gray-400 bg-clip-text text-transparent">
            AI automation specialist
          </span>
        </h2>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-start">
          {/* Left Side - Profile */}
          <div className="space-y-8">
            {/* Profile Image */}
            <div className="relative w-80 h-80 mx-auto lg:mx-0">
              <div className="relative w-full h-full rounded-3xl overflow-hidden border-2 border-gray-200 shadow-lg">
                <Image
                  src="/profile.png"
                  alt="Daniel Akmat - AI Automation Expert"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/10 via-transparent to-transparent"></div>
              </div>
            </div>

            {/* Profile Info */}
            <div className="space-y-6">
              <div>
                <h3 className="text-2xl font-bold text-black mb-2">
                  Daniel Akmat
                </h3>
                <p className="text-lg text-gray-600">
                  Full-Stack Developer & AI Automation Specialist
                </p>
              </div>
              <p className="text-gray-700 leading-relaxed text-lg">
                A full-stack developer and automation specialist, Daniel has
                been building AI-powered solutions since 2022. He's helped 15+
                businesses reduce manual work by 60-80% through intelligent
                automation, saving them thousands of hours and significantly
                improving their operational efficiency.
              </p>
              <p className="text-gray-700 leading-relaxed">
                His expertise spans modern web technologies (Next.js, React,
                Node.js) and AI integration tools (OpenAI, Zapier, n8n). Daniel
                combines technical depth with business acumen, delivering
                solutions that not only work technically but drive real business
                results and ROI.
              </p>
            </div>
          </div>

          {/* Right Side - Stats Grid */}
          <div className="space-y-8">
            {/* <div className="grid grid-cols-2 gap-6">
              {achievements.map((achievement, index) => {
                const IconComponent = achievement.icon;
                return (
                  <div
                    key={index}
                    className="p-6 bg-gray-50 border border-gray-200 rounded-2xl text-center group hover:bg-gray-100 hover:shadow-md transition-all duration-300"
                  >
                    <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-gray-100 mb-4 mx-auto group-hover:scale-110 transition-transform duration-300">
                      <IconComponent className="w-6 h-6 text-gray-700" />
                    </div>
                    <div className="text-2xl font-bold text-black mb-2">
                      {achievement.number}
                    </div>
                    <div className="text-sm font-semibold text-gray-700 mb-2">
                      {achievement.label}
                    </div>
                    <div className="text-xs text-gray-600 leading-tight">
                      {achievement.description}
                    </div>
                  </div>
                );
              })}
            </div> */}

            {/* CTA Section */}
            <div className="pt-8">
              <h3 className="text-2xl md:text-3xl font-bold text-black mb-4">
                Ready to transform your business with AI?
              </h3>
              <p className="text-gray-700 text-lg mb-6">
                Join 15+ businesses that have already reduced manual work by
                60-80% through intelligent automation. Let's discuss your
                specific needs and build a solution that delivers real ROI for
                your business.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  href="https://cal.com/actlify/30min"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-3 bg-black text-white px-6 py-3 rounded-full text-md font-semibold transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-xl"
                >
                  Book Strategy Call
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
