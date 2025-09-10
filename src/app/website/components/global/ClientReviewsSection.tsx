"use client";

import React from "react";
import {
  Users,
  Calendar,
  ThumbsUp,
  ShieldCheck,
  Clock,
  Share,
  Rocket,
  Zap,
  Gem,
} from "lucide-react";
import {
  TestimonialStack,
  Testimonial,
} from "@/components/ui/glass-testimonial-swiper";

const testimonialsData: Testimonial[] = [
  {
    id: 1,
    initials: "JD",
    name: "Joe Davies",
    role: "Cofounder, FATJOE",
    quote:
      "We were skeptical about AI tools until we tried Actlify. The video analysis features saved us 15+ hours per week on content review. Our team can now focus on strategy instead of manual tasks. ROI was visible within the first month.",
    tags: [
      { text: "FEATURED", type: "featured" },
      { text: "ROI PROVEN", type: "default" },
    ],
    stats: [
      { icon: Users, text: "500+ team" },
      { icon: Calendar, text: "18 months" },
    ],
    avatarGradient: "linear-gradient(135deg, #ec4899, #d946ef)",
  },
  {
    id: 2,
    initials: "SM",
    name: "Sarah Mitchell",
    role: "VP of Engineering at TechFlow",
    quote:
      "The integration was seamless with our existing workflow. What impressed me most was the accuracy of the AI insights - it caught patterns our team missed. Customer support is top-notch, and they actually listen to feedback.",
    tags: [
      { text: "Enterprise", type: "default" },
      { text: "INTEGRATION", type: "featured" },
    ],
    stats: [
      { icon: ThumbsUp, text: "95% accuracy" },
      { icon: ShieldCheck, text: "SOC2 compliant" },
    ],
    avatarGradient: "linear-gradient(135deg, #5e6ad2, #8b5cf6)",
  },
  {
    id: 3,
    initials: "MC",
    name: "Marcus Chen",
    role: "Product Manager at DataSync",
    quote:
      "As a remote-first company, we needed something that worked across time zones. Actlify's real-time collaboration features made our distributed team feel like we're in the same room. The mobile app is surprisingly powerful.",
    tags: [
      { text: "Remote", type: "default" },
      { text: "MOBILE", type: "default" },
    ],
    stats: [
      { icon: Clock, text: "8 months" },
      { icon: Share, text: "Used daily" },
    ],
    avatarGradient: "linear-gradient(135deg, #10b981, #059669)",
  },
  {
    id: 4,
    initials: "AR",
    name: "Alex Rodriguez",
    role: "CTO at StartupFlow",
    quote:
      "We evaluated 5 different platforms before choosing Actlify. The API documentation is excellent, and the webhook system integrates perfectly with our custom tools. Uptime has been 99.9% since we started using it.",
    tags: [
      { text: "API", type: "default" },
      { text: "RELIABILITY", type: "featured" },
    ],
    stats: [
      { icon: Rocket, text: "99.9% uptime" },
      { icon: Zap, text: "5 min setup" },
    ],
    avatarGradient: "linear-gradient(135deg, #f59e0b, #d97706)",
  },
  {
    id: 5,
    initials: "EJ",
    name: "Emily Johnson",
    role: "Founder of Innovate Inc.",
    quote:
      "Starting a company is overwhelming, but Actlify made our content workflow manageable from day one. The learning curve was minimal, and the results were immediate. It's like having a senior marketing analyst on our team.",
    tags: [
      { text: "Startup", type: "default" },
      { text: "EASY SETUP", type: "featured" },
    ],
    stats: [{ icon: Gem, text: "Game changer" }],
    avatarGradient: "linear-gradient(135deg, #3b82f6, #6366f1)",
  },
];

const ClientReviewsSection = () => {
  return (
    <section className="w-full bg-black text-white py-32 md:py-40 relative overflow-hidden">
      <div className="mx-auto max-w-7xl px-6 sm:px-8 md:px-12 lg:px-16 xl:px-20 relative z-10">
        <div className="mb-16 flex items-center gap-3">
          <span className="inline-flex h-8 items-center rounded-full bg-white/10 backdrop-blur-sm border border-white/20 px-4 text-sm font-medium text-white/90">
            <div className="w-2 h-2 bg-pink-400 rounded-full mr-2"></div>5
            <span className="ml-2 opacity-80">Client reviews</span>
          </span>
        </div>
        <h2 className="text-4xl md:text-6xl font-semibold tracking-tight mb-10 text-white pb-10">
          Some words from happy clients.
        </h2>

        {/* Glass Testimonial Swiper */}
        <div className="flex justify-center">
          <div className="w-full max-w-md">
            <TestimonialStack testimonials={testimonialsData} />
          </div>
        </div>
      </div>
    </section>
  );
};

export default ClientReviewsSection;
