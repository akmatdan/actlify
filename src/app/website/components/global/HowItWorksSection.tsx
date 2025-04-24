"use client"; // Moved to top

import React from "react";
import {
  Bot,
  Zap,
  CheckSquare,
  BarChart,
  Users, // Added for collaboration
  Clock, // Added for time saving
} from "lucide-react";
import { cn } from "@/lib/utils"; // Assuming cn utility path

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

const HowItWorksSection = () => {
  return (
    <section className="py-20 lg:py-28 w-full bg-black text-white">
      <div className="max-w-7xl mx-auto">
        {/* Adjusted Text Section Alignment */}
        <div className="px-4 mb-16 md:mb-20 max-w-3xl">
          {/* Category Label */}
          <p className="text-sm font-medium text-purple-400 mb-3">
            Effortless Task Management
          </p>

          {/* Headline */}
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">
            From Conversation to Completion
          </h2>

          {/* Paragraph */}
          <p className="text-lg text-neutral-400">
            Simply upload your meeting, and let Actlify's AI automatically
            extract clear action items, and set deadlines. Track progress and
            ensure follow-through with automated reminders.
          </p>
        </div>

        {/* Bento Grid Render */}
        <BentoGrid items={actlifyItems} />
      </div>
    </section>
  );
};

export default HowItWorksSection;
