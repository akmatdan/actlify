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
    title: "Quality leads generation & follow-up",
    meta: "Generation",
    shortDescription:
      "Quality leads are the lifeblood of your business. We generate them for you.",
    problem:
      "Quality leads are the lifeblood of your business. We generate them for you.",
    solution: "Scraping + AI follow-ups by SMS, WhatsApp, and email.",
    howWeDoIt:
      "Using Apify + n8n automations + Twilio, every new lead gets an instant personalized response and is pushed into your CRM. Scraping is used to find new leads.",
    benefit:
      "More booked calls, zero wasted leads, and you look more professional.",
    icon: <PhoneIcon className="w-5 h-5 text-red-500" />,
    status: "Critical",
    tags: ["Scraping", "Leads", "Follow-up", "AI", "Nurturing"],
    colSpan: 2,
    hasPersistentHover: true,
    cta: "Get Started",
  },
  {
    title: "Wasted Ad Spend",
    meta: "Low ROI",
    shortDescription:
      "You pay for ads, but most clicks don't convert into paying customers.",
    problem:
      "You pay for ads, but most clicks don't convert into paying customers.",
    solution:
      "Smart nurture campaigns that warm leads until they're ready to buy.",
    howWeDoIt:
      "We set up HubSpot workflows + Mailchimp/ActiveCampaign email drips that trigger every 2–4 weeks, paired with remarketing ads.",
    benefit:
      "Double your ROI on ad spend by converting more of the traffic you're already paying for.",
    icon: <DollarSignIcon className="w-5 h-5 text-orange-500" />,
    status: "High Impact",
    tags: ["Ads", "ROI", "Nurturing"],
    cta: "Learn More",
  },
  {
    title: "Talking to the Wrong Customers",
    meta: "Time waste",
    shortDescription:
      "Your sales team spends hours with people who have no budget or intent.",
    problem:
      "Your sales team spends hours with people who have no budget or intent.",
    solution: "Automatic lead scoring and qualification.",
    howWeDoIt:
      "HubSpot lead scoring + Clearbit enrichment + AI filters qualify each lead. Only the 'hot' ones are sent to sales.",
    benefit:
      "Sales team spends time only on buyers → higher close rates and less wasted effort.",
    icon: <UsersIcon className="w-5 h-5 text-yellow-500" />,
    status: "Efficiency",
    tags: ["Qualification", "Filtering", "AI"],
    cta: "See How",
  },
  {
    title: "Time Lost on Repetitive Tasks",
    meta: "20+ hrs/month",
    shortDescription:
      "Staff waste hours scheduling calls, sending reminders, and updating spreadsheets.",
    problem:
      "Staff waste hours scheduling calls, sending reminders, and updating spreadsheets.",
    solution: "Automate admin with AI workflows.",
    howWeDoIt:
      "Calendly + HubSpot + n8n automate booking, reminders, and pipeline updates — no manual input needed.",
    benefit:
      "Save 20+ hours/month per employee → cut payroll costs or free your team to focus on growth.",
    icon: <ClockIcon className="w-5 h-5 text-blue-500" />,
    status: "Automation",
    tags: ["Automation", "Efficiency", "CRM"],
    colSpan: 2,
    cta: "Automate Now",
  },
  {
    title: "No Visibility Into What's Working",
    meta: "Blind spots",
    shortDescription:
      "You don't know where leads are coming from, which campaigns are working, or why sales are stuck.",
    problem:
      "You don't know where leads are coming from, which campaigns are working, or why sales are stuck.",
    solution: "Centralized reporting dashboards.",
    howWeDoIt:
      "Google Data Studio / Looker + HubSpot API + n8n to pull data from ads, CRM, and website → one live dashboard.",
    benefit: "See ROI in real time and make smarter growth decisions.",
    icon: <BarChart3Icon className="w-5 h-5 text-green-500" />,
    status: "Analytics",
    tags: ["Dashboard", "Analytics", "ROI"],
    colSpan: 2,
    cta: "View Demo",
  },
  {
    title: "Leads Dropping After First Contact",
    meta: "Ghosting",
    shortDescription:
      "Even when you get leads, they ghost after 1 email or call.",
    problem: "Even when you get leads, they ghost after 1 email or call.",
    solution: "Multi-channel, persistent follow-ups that feel human.",
    howWeDoIt:
      "AI agent (OpenAI + n8n + HubSpot) sends friendly reminders, WhatsApp nudges, and 'value emails' monthly until they book or close.",
    benefit: "More leads turn into customers, without you chasing them.",
    icon: <HandshakeIcon className="w-5 h-5 text-purple-500" />,
    status: "Retention",
    tags: ["Follow-up", "Retention", "AI"],
    cta: "Fix This",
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
          Services
          <br />
          <span className="text-gray-500 text-2xl max-w-4xl mx-auto">
            We're solving the problems that slow down your business.
          </span>
        </h2>

        <BentoGrid items={PROBLEM_CARDS} />
      </div>
    </section>
  );
};

export default ServicesSection;
