"use client";
import React, { useState } from "react";
import { Plus } from "lucide-react";
import Image from "next/image";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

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
      "Never miss an action item. AI automatically identifies and suggests tasks based on your meeting discussions, ensuring nothing falls through the cracks.",
    visual: CaptureVisual,
    image: "/img1.png",
  },
  {
    title: "Automated Reminders & Follow-ups",
    description:
      "Ensure accountability and timely completion. Actlify intelligently sends reminders to assignees and helps track progress on action items.",
    visual: ReminderVisual,
    image: "/img2.png",
  },
  {
    title: "Centralized Action Items & Overview",
    description:
      "Get a clear view of all meeting outcomes. Track tasks across different meetings and projects in one organized, accessible workspace.",
    visual: CentralizedVisual,
    image: "/img4.png",
  },
];

// Define the type for the selected feature state
type SelectedFeature = {
  title: string;
  description: string;
  image: string;
} | null;

const ResultsSection = () => {
  // State to manage the selected feature for the modal
  const [selectedFeature, setSelectedFeature] = useState<SelectedFeature>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  // Function to handle opening the dialog
  const handleOpenDialog = (feature: {
    title: string;
    description: string;
    image: string;
  }) => {
    setSelectedFeature(feature);
    setIsDialogOpen(true);
  };

  return (
    <section className="px-3 lg:px-5 pb-20 w-full bg-black text-white">
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <div className="max-w-6xl mx-auto px-4">
          {/* Top Section: Title + Paragraph */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 mb-16 md:mb-24 items-center">
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight">
              Transform Your Meeting Follow-up
            </h2>
            <p className="text-lg text-neutral-400">
              Actlify leverages AI to turn conversations into actions. Stop
              chasing lost tasks and start driving results with automated
              capture, tracking, and reminders.
            </p>
          </div>

          {/* Feature Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, index) => {
              const VisualComponent = feature.visual;
              return (
                <DialogTrigger
                  key={index}
                  asChild
                  onClick={() => handleOpenDialog(feature)}
                >
                  <div className="group bg-neutral-900 p-6 rounded-xl border border-neutral-800 flex flex-col relative overflow-hidden transition-all duration-300 ease-in-out hover:border-neutral-700 hover:shadow-lg hover:shadow-neutral-800/30 hover:scale-[1.02] h-auto min-h-[18rem] md:min-h-[20rem] cursor-pointer">
                    {/* Visual Placeholder */}
                    <div className="mb-6 flex-grow flex items-center justify-center bg-neutral-800/30 rounded-lg p-4 min-h-[8rem]">
                      <VisualComponent />
                    </div>

                    {/* Feature Title */}
                    <p className="font-semibold text-lg text-white mb-2 text-center">
                      {feature.title}
                    </p>

                    {/* Feature Description (Shortened for card view) */}
                    <p className="text-sm text-neutral-400 text-center mb-8 line-clamp-2">
                      {feature.description}
                    </p>

                    {/* Plus Icon */}
                    <div className="absolute bottom-4 right-4 text-neutral-600 opacity-50 group-hover:opacity-100 group-hover:text-white group-hover:rotate-90 transition-all duration-300 ease-in-out">
                      <Plus size={20} />
                    </div>
                  </div>
                </DialogTrigger>
              );
            })}
          </div>
        </div>

        {/* Dialog Content */}
        {selectedFeature && (
          <DialogContent className="sm:max-w-[600px] bg-neutral-900 border-neutral-700 text-white">
            <DialogHeader>
              <DialogTitle className="text-2xl mb-2">
                {selectedFeature.title}
              </DialogTitle>
              <DialogDescription className="text-neutral-400 mb-4">
                {selectedFeature.description}
              </DialogDescription>
            </DialogHeader>
            <div className="mt-4">
              <Image
                src={selectedFeature.image}
                alt={selectedFeature.title}
                width={800}
                height={600}
                className="rounded-md object-contain w-full h-auto"
              />
            </div>
          </DialogContent>
        )}
      </Dialog>
    </section>
  );
};

export default ResultsSection;
