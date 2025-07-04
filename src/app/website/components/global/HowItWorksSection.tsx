"use client"; // Moved to top

import React from "react";
import {
  Bot,
  Zap,
  CheckSquare,
  BarChart,
  Users, // Added for collaboration
  Clock, // Added for time saving
  Upload,
  Search,
  EyeOff,
  MousePointerClick,
  Lock,
} from "lucide-react";
import { cn } from "@/lib/utils"; // Assuming cn utility path
import { motion } from "framer-motion";

// --- Bento Grid Component Code ---

export interface BentoItem {
  title: string;
  description: string;
  icon: React.ReactNode;
  status?: string;
  tags?: string[];
  meta?: string;
  cta?: string;
  colSpan?: number;
  hasPersistentHover?: boolean;
}

interface BentoGridProps {
  items: BentoItem[];
}

// Adapted items for Actlify
const actlifyItems: BentoItem[] = [
  {
    title: "AI Task Extraction",
    meta: "From Any Recording",
    description:
      "Automatically identifies and assigns action items from video files, or audio files.",
    icon: <Bot className="w-4 h-4 text-purple-500" />,
    status: "Core Feature",
    tags: ["AI", "Automation", "Meetings"],
    colSpan: 2,
    hasPersistentHover: true,
  },
  {
    title: "Smart Reminders",
    meta: "Never Forget",
    description:
      "Intelligent nudges ensure tasks stay on track and get completed.",
    icon: <Clock className="w-4 h-4 text-blue-500" />,
    tags: ["Productivity", "Follow-up"],
  },
  {
    title: "Centralized Task Hub",
    meta: "One Source of Truth",
    description: "View and manage all action items across all your meetings.",
    icon: <CheckSquare className="w-4 h-4 text-emerald-500" />,
    tags: ["Organization", "Tracking"],
  },
  {
    title: "Progress Analytics",
    meta: "See Your Impact",
    description:
      "Track follow-through rates, time saved, and team productivity.",
    icon: <BarChart className="w-4 h-4 text-amber-500" />,
    tags: ["Reports", "Insights"],
    colSpan: 1,
  },
  {
    title: "Team Collaboration",
    meta: "Share & Assign",
    description: "Assign tasks, share progress, and keep everyone aligned.",
    icon: <Users className="w-4 h-4 text-sky-500" />,
    tags: ["Teamwork", "Visibility"],
    colSpan: 3,
  },
];

function BentoGrid({ items = actlifyItems }: BentoGridProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-7xl mx-auto">
      {items.map((item, index) => (
        <div
          key={index}
          className={cn(
            "group relative p-4 rounded-xl overflow-hidden transition-all duration-300",
            "border border-neutral-800/80 bg-neutral-900", // Adjusted border/bg for dark theme
            "hover:shadow-[0_2px_12px_rgba(255,255,255,0.04)]", // Adjusted shadow for dark theme
            "hover:-translate-y-0.5 will-change-transform",
            item.colSpan ? `md:col-span-${item.colSpan}` : "md:col-span-1", // Corrected colSpan logic
            item.colSpan === 2 ? "md:col-span-2" : "", // Redundant line removed by correction above
            {
              "shadow-[0_2px_12px_rgba(255,255,255,0.04)] -translate-y-0.5":
                item.hasPersistentHover,
            }
          )}
        >
          {/* Background pattern div (kept from example) */}
          <div
            className={`absolute inset-0 ${
              item.hasPersistentHover
                ? "opacity-100"
                : "opacity-0 group-hover:opacity-100"
            } transition-opacity duration-300`}
          >
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[length:4px_4px]" />
          </div>

          <div className="relative flex flex-col space-y-3">
            {/* Icon and Status */}
            <div className="flex items-center justify-between">
              <div className="w-8 h-8 rounded-lg flex items-center justify-center bg-white/5 group-hover:bg-white/10 transition-all duration-300">
                {item.icon}
              </div>
              {item.status && (
                <span
                  className={cn(
                    "text-xs font-medium px-2 py-1 rounded-lg backdrop-blur-sm",
                    "bg-white/5 text-neutral-300", // Adjusted colors
                    "transition-colors duration-300 group-hover:bg-white/10"
                  )}
                >
                  {item.status}
                </span>
              )}
            </div>

            {/* Title, Meta, Description */}
            <div className="space-y-2">
              <h3 className="font-medium text-neutral-100 tracking-tight text-[15px]">
                {item.title}
                {item.meta && (
                  <span className="ml-2 text-xs text-neutral-400 font-normal">
                    {item.meta}
                  </span>
                )}
              </h3>
              <p className="text-sm text-neutral-300 leading-snug font-[425]">
                {item.description}
              </p>
            </div>

            {/* Tags and CTA */}
            <div className="flex items-center justify-between pt-2 mt-auto">
              {" "}
              {/* Adjusted mt-auto/pt */}
              <div className="flex items-center flex-wrap gap-1 text-xs text-neutral-400">
                {item.tags?.map((tag, i) => (
                  <span
                    key={i}
                    className="px-2 py-1 rounded-md bg-white/5 backdrop-blur-sm transition-all duration-200 hover:bg-white/10"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
              {item.cta && (
                <span className="text-xs text-neutral-400 opacity-0 group-hover:opacity-100 transition-opacity">
                  {item.cta} →
                </span>
              )}
            </div>
          </div>

          {/* Border gradient (kept from example) */}
          <div
            className={`absolute inset-0 -z-10 rounded-xl p-px bg-gradient-to-br from-transparent via-white/10 to-transparent ${
              item.hasPersistentHover
                ? "opacity-100"
                : "opacity-0 group-hover:opacity-100"
            } transition-opacity duration-300`}
          />
        </div>
      ))}
    </div>
  );
}

// --- Main Section Component ---

// Steps from DOCS.md
const howItWorksSteps = [
  {
    title: "Upload Your Video",
    description:
      "Upload your sales call, webinar, or demo video to get started.",
    icon: <Upload className="w-6 h-6 text-purple-400" />,
  },
  {
    title: "AI Detects & Scores Leaks",
    description:
      "Our AI scans for 'revenue-leak' segments and scores them by risk and opportunity.",
    icon: <Search className="w-6 h-6 text-blue-400" />,
  },
  {
    title: "Instant Redaction & Overlays",
    description:
      "High-risk segments are blurred or vocoded, with teasers and FOMO overlays added automatically.",
    icon: <EyeOff className="w-6 h-6 text-amber-400" />,
  },
  {
    title: "Viewers Unlock, Book, or Opt-In",
    description:
      "Redacted sections are clickable—viewers can book a call, opt-in, or purchase to unlock full content.",
    icon: <MousePointerClick className="w-6 h-6 text-green-400" />,
  },
  {
    title: "Secure Delivery After Purchase",
    description:
      "Full, unredacted content is delivered securely after purchase, contract signing, or opt-in.",
    icon: <Lock className="w-6 h-6 text-emerald-400" />,
  },
];

const HowItWorksSection = () => {
  return (
    <section className="w-full bg-black text-white px-5 py-20">
      <div className="max-w-7xl mx-auto">
        <div className="px-4 mb-16 md:mb-20 max-w-3xl">
          <p className="text-sm font-medium text-purple-400 mb-3">
            How It Works
          </p>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">
            From Leak to Lead in 5 Steps
          </h2>
          <p className="text-lg text-neutral-400">
            Instantly turn your video and audio leaks into leads.
            <br />
            Here's how Actlify works from upload to secure delivery.
          </p>
        </div>
        {/* Steps Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
          {howItWorksSteps.map((step, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: idx * 0.12 }}
              whileHover={{ scale: 1.05, boxShadow: "0 0 24px 0 #a78bfa55" }}
              className="flex flex-col items-center bg-neutral-900 border border-neutral-800 rounded-xl p-6 text-center h-full transition-all duration-300 hover:border-purple-500 hover:shadow-lg hover:shadow-purple-500/20 group relative overflow-hidden"
            >
              {/* Animated Glow Border on Hover */}
              <motion.div
                className="absolute inset-0 rounded-xl pointer-events-none"
                initial={{ opacity: 0 }}
                whileHover={{ opacity: 1 }}
                transition={{ duration: 0.3 }}
                style={{
                  background:
                    "radial-gradient(circle at 50% 0%, #a78bfa33 0%, transparent 80%)",
                }}
              />
              <div className="mb-3 flex items-center justify-center w-12 h-12 rounded-full bg-white/5 group-hover:bg-purple-500/10 transition-all duration-300">
                {step.icon}
              </div>
              <motion.div
                className="text-2xl font-bold mb-2"
                initial={{ scale: 0.8 }}
                animate={{ scale: 1 }}
                transition={{
                  type: "spring",
                  stiffness: 200,
                  delay: 0.1 * idx,
                }}
              >
                <span className="text-purple-300 drop-shadow-lg">
                  {idx + 1}
                </span>
              </motion.div>
              <div className="font-semibold text-white mb-1">{step.title}</div>
              <div className="text-sm text-neutral-400">{step.description}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorksSection;
