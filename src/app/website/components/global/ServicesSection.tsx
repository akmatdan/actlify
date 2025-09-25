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
    title: "RAG Agent",
    meta: "ChatGPT that hooked up to your company",
    shortDescription:
      "You dont know what's happening in your company. Retrieval Augmented Generation agent that can help you get better results from your existing company data, documents, accounting, financials, and more.",
    problem:
      "You dont know what's happening in your company. You're not sure what's working and what's not.",
    solution:
      "Simple RAG agent that can answer questions about your company data, documents, accounting, financials, and more.",
    howWeDoIt:
      "We'll help you set up RAG agent that we will customize and train. We will also set up a simple UI for you to ask questions and get answers. You can use Slack, Telegram, or any other messaging app to ask questions and get answers.",
    benefit:
      "Better use of your existing company data, documents understanding, accounting insights, financials reports, and more. It will be base for other your agents to use (Lead Generation, Sales, Marketing, and more).",
    icon: <DollarSignIcon className="w-5 h-5 text-orange-500" />,
    status: "Practical",
    tags: ["RAG", "AI", "Automation"],
    colSpan: 2,
    hasPersistentHover: true,
    cta: "Explore This",
  },
  {
    title: "Lead Generation automation",
    meta: "Using AI tools",
    shortDescription:
      "You are not finding quality leads and following up consistently. Help you find and nurture potential customers with automated systems.",
    problem:
      "You're not sure which marketing efforts are bringing in customers or where to focus your time. You dont have CRM and dont understand what's working and what's not with your customers.",
    solution:
      "Simple automation tools for lead finding and follow-up sequences. We'll research on each customer and customize our approach for each customer.",
    howWeDoIt:
      "We'll scrape websites, LinkedIn, and other sources to find potential customers automatically. We resarch on each customer and customize our approach for each customer. Connect result to your CRM, or use our own CRM. We can also set up automated email/SMS sequences to follow up with potential customers.",
    benefit:
      "More consistent quality lead flow and follow-up without manual work every day. You can focus on other things and let the AI do the work for you. Gold stan out approach is unique outreach for each customer. It is makes your more money, more sales, and more customers. It is more efficient and more effective.",
    icon: <PhoneIcon className="w-5 h-5 text-red-500" />,
    status: "Beginner Friendly",
    tags: ["Leads", "Follow-up", "Automation", "Learning"],
    cta: "Let's Try This",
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
    cta: "Let's Automate",
  },
  {
    title: "Voice Agent",
    meta: "Support Agent for your business",
    shortDescription:
      "Outbound and inbound voice agent that as receprionist. Premium service of ElevenLabs voice which is most natural voice. ",
    problem:
      "No clients - no money. You're spending time talking to people who aren't serious about buying. You're not sure which marketing efforts are bringing in customers or where to focus your time. You dont have CRM and dont understand what's working and what's not. with your customers.",
    solution: "Simple forms and questions to pre-qualify leads.",
    howWeDoIt:
      "We'll help you set up outbound and inbound voice agent that as receprionist. Premium service of ElevenLabs voice which is most natural voice. Through backend, we will use RAG agent to answer questions (like what appointments are available, what services you offer, etc.). All of that will be integrated with your CRM.",
    benefit:
      "Your team spends time only on serious prospects, leading to better conversion rates. More customers, more revenue, more growth.",
    icon: <UsersIcon className="w-5 h-5 text-yellow-500" />,
    status: "Simple Setup",
    tags: ["Qualification", "Forms", "Efficiency", "Voice", "Support"],
    colSpan: 2,
    hasPersistentHover: true,
    cta: "Start Here",
  },
  // {
  //   title: "Basic Business Tracking",
  //   meta: "Insights",
  //   shortDescription:
  //     "Help you understand what's working and what's not in your business.",
  //   problem:
  //     "You're not sure which marketing efforts are bringing in customers or where to focus your time.",
  //   solution: "Simple tracking and reporting systems.",
  //   howWeDoIt:
  //     "I'll help you set up basic analytics using Google Analytics, simple spreadsheets, and basic reporting tools to track your leads, conversions, and ROI.",
  //   benefit: "Make better decisions based on actual data instead of guessing.",
  //   icon: <BarChart3Icon className="w-5 h-5 text-green-500" />,
  //   status: "Essential",
  //   tags: ["Analytics", "Tracking", "Insights"],
  //   colSpan: 2,
  //   cta: "Get Tracking",
  // },
  // {
  //   title: "Better Lead Follow-up",
  //   meta: "Conversion",
  //   shortDescription:
  //     "Help you stay in touch with leads who don't respond immediately.",
  //   problem:
  //     "Leads often don't respond to your first contact and you lose track of them.",
  //   solution: "Simple follow-up sequences that keep you top of mind.",
  //   howWeDoIt:
  //     "I'll help you create email sequences and simple reminder systems to follow up with leads over time, so you don't lose potential customers.",
  //   benefit:
  //     "Turn more leads into customers by staying in touch without being pushy.",
  //   icon: <HandshakeIcon className="w-5 h-5 text-purple-500" />,
  //   status: "Proven Method",
  //   tags: ["Follow-up", "Retention", "Conversion"],
  //   cta: "Improve This",
  // },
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
