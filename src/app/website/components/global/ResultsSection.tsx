import React from "react";
import { Plus } from "lucide-react";

// Simple SVG Visual Components
const CaptureVisual = () => (
  <svg viewBox="0 0 100 80" className="w-full h-32 text-neutral-700">
    <path
      d="M10 10 L40 10 M10 20 L50 20 M10 30 L45 30"
      stroke="currentColor"
      strokeWidth="2"
      fill="none"
      strokeLinecap="round"
    />
    <rect
      x="60"
      y="10"
      width="30"
      height="8"
      rx="2"
      stroke="currentColor"
      strokeWidth="2"
      fill="none"
    />
    <rect
      x="60"
      y="25"
      width="30"
      height="8"
      rx="2"
      stroke="currentColor"
      strokeWidth="2"
      fill="none"
    />
    <rect
      x="60"
      y="40"
      width="30"
      height="8"
      rx="2"
      stroke="currentColor"
      strokeWidth="2"
      fill="none"
    />
    <path
      d="M48 20 Q 55 22, 60 29 M43 30 Q 55 35, 60 44"
      stroke="currentColor"
      strokeWidth="1"
      fill="none"
      opacity="0.6"
    />
  </svg>
);

const ReminderVisual = () => (
  <svg viewBox="0 0 100 80" className="w-full h-32 text-neutral-700">
    <circle
      cx="50"
      cy="40"
      r="10"
      stroke="currentColor"
      strokeWidth="2"
      fill="none"
    />
    <path
      d="M50 30 V15 M50 40 H65"
      stroke="currentColor"
      strokeWidth="2"
      fill="none"
      strokeLinecap="round"
    />
    <path
      d="M60 40 A 20 20 0 0 1 74 54"
      stroke="currentColor"
      strokeWidth="1.5"
      fill="none"
      opacity="0.7"
    />
    <path
      d="M70 40 A 30 30 0 0 1 91 61"
      stroke="currentColor"
      strokeWidth="1"
      fill="none"
      opacity="0.4"
    />
    <path
      d="M40 40 A 20 20 0 0 0 26 54"
      stroke="currentColor"
      strokeWidth="1.5"
      fill="none"
      opacity="0.7"
    />
    <path
      d="M30 40 A 30 30 0 0 0 9 61"
      stroke="currentColor"
      strokeWidth="1"
      fill="none"
      opacity="0.4"
    />
  </svg>
);

const CentralizedVisual = () => (
  <svg viewBox="0 0 100 80" className="w-full h-32 text-neutral-700">
    <rect
      x="10"
      y="30"
      width="20"
      height="20"
      rx="3"
      stroke="currentColor"
      strokeWidth="2"
      fill="none"
    />
    <rect
      x="40"
      y="30"
      width="20"
      height="20"
      rx="3"
      stroke="currentColor"
      strokeWidth="2"
      fill="none"
    />
    <rect
      x="70"
      y="30"
      width="20"
      height="20"
      rx="3"
      stroke="currentColor"
      strokeWidth="2"
      fill="none"
    />
    <path
      d="M30 40 L40 40 M60 40 L70 40"
      stroke="currentColor"
      strokeWidth="1.5"
      fill="none"
    />
    <circle
      cx="50"
      cy="15"
      r="4"
      stroke="currentColor"
      strokeWidth="2"
      fill="none"
    />
    <path
      d="M50 19 V28 M20 30 L45 17 M80 30 L55 17"
      stroke="currentColor"
      strokeWidth="1"
      fill="none"
      opacity="0.6"
    />
  </svg>
);

// Define feature data using the new visual components
const features = [
  {
    title: "AI-Powered Task Capture",
    description:
      "Never miss an action item. AI extracts tasks directly from calls.",
    visual: CaptureVisual, // Use the component
  },
  {
    title: "Automated Reminders",
    description:
      "Ensure follow-through with intelligent reminders for assignees.",
    visual: ReminderVisual, // Use the component
  },
  {
    title: "Centralized Action Items",
    description: "Track all tasks across meetings in one organized workspace.",
    visual: CentralizedVisual, // Use the component
  },
];

const ResultsSection = () => {
  return (
    <section className="px-3 lg:px-5 pb-20 w-full bg-black text-white">
      <div className="max-w-6xl mx-auto px-4">
        {/* Top Section: Title + Paragraph */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 mb-16 md:mb-24 items-center">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight">
            Transform Your Meeting Follow-up
          </h2>
          <p className="text-lg text-neutral-400">
            Actlify leverages AI to turn conversations into actions. Stop
            chasing lost tasks and start driving results with automated capture,
            tracking, and reminders.
          </p>
        </div>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const VisualComponent = feature.visual; // Get the component
            return (
              <div
                key={index}
                className="bg-neutral-900 p-6 rounded-xl border border-neutral-800 flex flex-col relative overflow-hidden h-72" // Adjusted height slightly
              >
                {/* Visual Placeholder */}
                <div className="mb-4 flex-grow flex items-center justify-center">
                  <VisualComponent /> {/* Render the component */}
                </div>

                {/* Feature Title */}
                <p className="font-semibold text-lg text-white mt-auto text-center">
                  {" "}
                  {/* Centered text */}
                  {feature.title}
                </p>

                {/* Plus Icon */}
                <div className="absolute bottom-4 right-4 text-neutral-600 opacity-50 group-hover:opacity-100 transition-opacity">
                  <Plus size={20} />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ResultsSection;
