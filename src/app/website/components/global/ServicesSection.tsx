"use client";

import React from "react";
import {
  PhoneIcon,
  DollarSignIcon,
  UsersIcon,
  ClockIcon,
  BarChart3Icon,
  HandshakeIcon,
  Brain,
  CreativeCommons,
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
      "You dont know what's happening in your company. How much you make and how much you spend. I will make it clear and easy to understand, give you insights and help you to grow your business.",
    problem:
      "You dont know what's happening in your company. You're not sure what's working and what's not. You don't have time to analyze your data.",
    solution:
      "Simple RAG agent that can answer questions special for you and your team. You can use Slack, Telegram, or any other messaging app to ask questions and get answers.",
    howWeDoIt:
      "We'll help you set up RAG agent that we will customize and train. We will also set up a simple UI for you to ask questions and get answers. You can use Slack, Telegram, or any other messaging app to ask questions and get answers.",
    benefit:
      "Better use of your existing company data, documents understanding, accounting insights, financials reports, and more. It will be base for other your agents to use (Lead Generation, Sales, Marketing, and more).",
    icon: <Brain className="w-5 h-5 text-orange-500" />,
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
      "You are not finding quality leads with Ads or cold outreach. I will find and nurture quality leads.",
    problem:
      "You're not sure which marketing efforts are bringing in customers or where to focus your time. You dont have CRM and dont understand what's working and what's not with your customers.",
    solution:
      "Simple automation tools for lead finding and follow-up sequences. We'll research on each customer and customize our approach for each customer.",
    howWeDoIt:
      "We'll scrape websites, LinkedIn, and other sources to find potential customers automatically. We resarch on each customer and customize our approach for each customer. Connect result to your CRM, or use our own CRM. We can also set up automated email/SMS sequences to follow up with potential customers.",
    benefit:
      "More consistent quality lead flow and follow-up without manual work every day. You can focus on other things and let the AI do the work for you. Gold stan out approach is unique outreach for each customer. It is makes your more money, more sales, and more customers. It is more efficient and more effective.",
    icon: <DollarSignIcon className="w-5 h-5 text-red-500" />,
    status: "Beginner Friendly",
    tags: ["Leads", "Follow-up", "Automation", "Learning"],
    cta: "Let's Try This",
  },
  {
    title: "Content machine",
    meta: "Good Marketing AI agent",
    shortDescription:
      "You're not creating content that's engaging and converting. Help you create posts on your social media accounts, blogs, and more.",
    problem:
      "You're not creating content that's engaging and converting. You're not sure what's working and what's not. You don't have time to create content. You don't have the skills to create content and write for your audience. ",
    solution:
      "We will create agent that generates text + relevant images to your social media accounts, blogs, and more.",
    howWeDoIt:
      "I'll help you set up basic automations using tools like Zapier, Calendly, and simple scripts to handle scheduling, follow-ups, and data updates automatically.",
    benefit:
      "Free up your time for more important work and reduce human error in routine tasks.",
    icon: <CreativeCommons className="w-5 h-5 text-blue-500" />,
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
    icon: <PhoneIcon className="w-5 h-5 text-yellow-500" />,
    status: "Simple Setup",
    tags: ["Qualification", "Forms", "Efficiency", "Voice", "Support"],
    colSpan: 2,
    hasPersistentHover: true,
    cta: "Start Here",
  },
  {
    title: "Viral Content analyzer",
    meta: "Analize IG or TikTok content",
    shortDescription:
      "Why there is viral content? We help you understand the hooks, the editing, the pacing, everything that helps you to recreate the content that works.",
    problem:
      "You're not sure which content is working and what's not. You're not sure how to create content that's engaging and converting. You're not sure how to create content that's viral. ",
    solution: "Scraped and analyzed content from IG or TikTok.",
    howWeDoIt:
      "We will analyze and the content and give you the insights on how to create content that's engaging and converting. We will also give you the framework to recreate the content. Why it works, how to edit it, and how to use it for your own content. Using Google Gemeni module.",
    benefit:
      "You will get recreateion framework from the best content on the internet. Customizable elements to replace with your own content.",
    icon: <BarChart3Icon className="w-5 h-5 text-green-500" />,
    status: "Essential",
    tags: ["Analytics", "Tracking", "Insights", "Content", "Viral"],
    colSpan: 2,
    cta: "Get Insights",
  },
  {
    title: "Google Maps scraper",
    meta: "Bolsters your lead gen",
    shortDescription:
      "This agent not only grabs company information, it finds a point of contact, enriches the lead, creates custom messaging and prepping your entire cold outreach campaign in the process.",
    problem:
      "You're not sure which companies are potential customers. You're not sure which companies are potential customers. You're not sure which companies are potential customers.",
    solution: "Scraped and analyzed content from Google Maps.",
    howWeDoIt:
      "We will scrape Google Maps and get the information about the company. We will find the point of contact and enrich the lead. We will create custom messaging and upload it all to Instantly AI, prepping your entire cold outreach campaign in the process.",
    benefit:
      "Turn more leads into customers by staying in touch without being pushy.",
    icon: <HandshakeIcon className="w-5 h-5 text-purple-500" />,
    status: "Proven Method",
    tags: ["Follow-up", "Retention", "Conversion"],
    cta: "Get local leads",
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
