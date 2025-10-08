import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function BetaAccessPage() {
  return (
    <section
      id="about"
      className="w-full bg-white text-black py-32 relative overflow-hidden"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-8 md:px-12 lg:px-16 xl:px-20 relative z-10">
        <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-20 text-black leading-[0.9]">
          <span className="bg-gradient-to-r from-gray-700 via-gray-500 to-gray-400 bg-clip-text text-transparent">
            Your AI automation partner for growth
          </span>
        </h2>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start">
          {/* Left Side - Profile */}
          <div className="space-y-6">
            {/* Profile Image */}
            <div className="relative w-64 h-64 sm:w-72 sm:h-72 lg:w-80 lg:h-80 mx-auto lg:mx-0">
              <div className="relative w-full h-full rounded-3xl overflow-hidden border-2 border-gray-200 shadow-lg">
                <Image
                  src="/profile.png"
                  alt="Daniel Akmat - Founder & AI Automation Partner"
                  fill
                  className="object-cover"
                  sizes="(max-width: 640px) 256px, (max-width: 1024px) 288px, 320px"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/10 via-transparent to-transparent"></div>
              </div>
            </div>

            {/* Profile Info */}
            <div className="space-y-4">
              <div>
                <h3 className="text-2xl font-bold text-black mb-2">
                  Daniel Akmat
                </h3>
                <p className="text-lg text-gray-600">
                  Founder & Strategic AI Partner
                </p>
              </div>
              <p className="text-gray-700 leading-relaxed text-base sm:text-lg">
                As a founder and strategic partner, I was busines analyst at
                Nurtelecom and building this workflows. But now with exploiding
                AI, its not enough just having AI agents, I specialize in
                helping businesses to make revenue, save time and scale their
                business. I don't just build solutions—I become your long-term
                partner in transforming your business for sustainable success.
              </p>
            </div>
          </div>

          {/* Right Side - CTA */}
          <div className="space-y-8">
            {/* CTA Section */}
            <div>
              <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-black mb-4">
                Ready to scale your tech business with AI?
              </h3>
              <p className="text-gray-700 text-base sm:text-lg mb-6">
                Partner with me to accelerate your growth through strategic AI
                implementation. I work as your long-term technology partner, not
                just a service provider. Let's discuss your business goals and
                create a roadmap for sustainable growth through intelligent
                automation.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  href="https://cal.com/actlify/30min"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center justify-center gap-3 bg-black text-white px-6 py-3 rounded-full text-sm sm:text-md font-semibold transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-xl"
                >
                  Partner With Me
                  <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-x-1 transition-transform duration-300" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
