"use client";

import React from "react";
import {
  PhoneIcon,
  DollarSignIcon,
  UsersIcon,
  ClockIcon,
  BarChart3Icon,
  HandshakeIcon,
} from "lucide-react";
import { BentoGrid } from "../../../../components/ui/bento-grid";

interface BentoItem {
  title: string;
  shortDescription: string;
  fullDescription?: string;
  problem?: string;
  solution?: string;
  benefit?: string;
  howWeDoIt?: string;
  icon: React.ReactNode;
  status?: string;
  tags?: string[];
  meta?: string;
  cta?: string;
  colSpan?: number;
  hasPersistentHover?: boolean;
}

const PROBLEM_CARDS: BentoItem[] = [
  {
    title: "Lead Generation & Follow-up",
    meta: "Learning Focus",
    shortDescription:
      "Help you find and nurture potential customers with automated systems.",
    problem:
      "Finding quality leads and following up consistently is time-consuming and often inconsistent.",
    solution:
      "Simple automation tools for lead finding and follow-up sequences.",
    howWeDoIt:
      "I'll help you set up basic lead generation tools and automated email/SMS sequences using platforms like Zapier, Mailchimp, and simple scraping tools.",
    benefit:
      "More consistent lead flow and follow-up without manual work every day.",
    icon: <PhoneIcon className="w-5 h-5 text-red-500" />,
    status: "Beginner Friendly",
    tags: ["Leads", "Follow-up", "Automation", "Learning"],
    colSpan: 2,
    hasPersistentHover: true,
    cta: "Let's Try This",
  },
  {
    title: "Improving Ad ROI",
    meta: "Cost Savings",
    shortDescription:
      "Help you get better results from your existing ad spend.",
    problem:
      "You're spending money on ads but not seeing the conversions you expected.",
    solution:
      "Simple tracking and follow-up systems to convert more of your ad traffic.",
    howWeDoIt:
      "I'll help you set up basic conversion tracking and simple email nurture sequences to follow up with people who clicked your ads but didn't buy immediately.",
    benefit:
      "Better use of your existing ad budget by converting more visitors into customers.",
    icon: <DollarSignIcon className="w-5 h-5 text-orange-500" />,
    status: "Practical",
    tags: ["Ads", "ROI", "Tracking"],
    cta: "Explore This",
  },
  {
    title: "Better Lead Qualification",
    meta: "Time Saver",
    shortDescription:
      "Help you identify which leads are worth your time before you talk to them.",
    problem:
      "You're spending time talking to people who aren't serious about buying.",
    solution: "Simple forms and questions to pre-qualify leads.",
    howWeDoIt:
      "I'll help you create better lead capture forms and simple qualification processes to filter out time-wasters before they reach your sales team.",
    benefit:
      "Your team spends time only on serious prospects, leading to better conversion rates.",
    icon: <UsersIcon className="w-5 h-5 text-yellow-500" />,
    status: "Simple Setup",
    tags: ["Qualification", "Forms", "Efficiency"],
    cta: "Start Here",
  },
  {
    title: "Automating Repetitive Tasks",
    meta: "Time Saver",
    shortDescription:
      "Help you automate the boring, repetitive work that eats up your time.",
    problem:
      "You're spending too much time on admin tasks like scheduling, reminders, and data entry.",
    solution: "Simple automation tools to handle routine tasks.",
    howWeDoIt:
      "I'll help you set up basic automations using tools like Zapier, Calendly, and simple scripts to handle scheduling, follow-ups, and data updates automatically.",
    benefit:
      "Free up your time for more important work and reduce human error in routine tasks.",
    icon: <ClockIcon className="w-5 h-5 text-blue-500" />,
    status: "Beginner Level",
    tags: ["Automation", "Efficiency", "Time-saving"],
    colSpan: 2,
    cta: "Let's Automate",
  },
  {
    title: "Basic Business Tracking",
    meta: "Insights",
    shortDescription:
      "Help you understand what's working and what's not in your business.",
    problem:
      "You're not sure which marketing efforts are bringing in customers or where to focus your time.",
    solution: "Simple tracking and reporting systems.",
    howWeDoIt:
      "I'll help you set up basic analytics using Google Analytics, simple spreadsheets, and basic reporting tools to track your leads, conversions, and ROI.",
    benefit: "Make better decisions based on actual data instead of guessing.",
    icon: <BarChart3Icon className="w-5 h-5 text-green-500" />,
    status: "Essential",
    tags: ["Analytics", "Tracking", "Insights"],
    colSpan: 2,
    cta: "Get Tracking",
  },
  {
    title: "Better Lead Follow-up",
    meta: "Conversion",
    shortDescription:
      "Help you stay in touch with leads who don't respond immediately.",
    problem:
      "Leads often don't respond to your first contact and you lose track of them.",
    solution: "Simple follow-up sequences that keep you top of mind.",
    howWeDoIt:
      "I'll help you create email sequences and simple reminder systems to follow up with leads over time, so you don't lose potential customers.",
    benefit:
      "Turn more leads into customers by staying in touch without being pushy.",
    icon: <HandshakeIcon className="w-5 h-5 text-purple-500" />,
    status: "Proven Method",
    tags: ["Follow-up", "Retention", "Conversion"],
    cta: "Improve This",
  },
];

const ServicesSection = () => {
  return (
    <section
      id="services"
      className="relative w-full bg-white text-black py-32 overflow-hidden"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-6 md:px-8 lg:px-12 xl:px-16 relative z-10">
        <h2 className="text-3xl sm:text-4xl md:text-6xl font-bold tracking-tight mb-16 text-black leading-tight px-6">
          What we can help with
          <br />
          <span className="text-gray-500 text-2xl max-w-4xl mx-auto">
            Let's tackle these common business challenges together.
          </span>
        </h2>

        <BentoGrid items={PROBLEM_CARDS} />
      </div>
    </section>
  );
};

export default ServicesSection;
