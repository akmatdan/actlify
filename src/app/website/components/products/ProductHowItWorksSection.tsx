import React from "react";
import { ListChecks, BotMessageSquare, FileText, Share2 } from "lucide-react";

const steps = [
  {
    title: "1. Record or Upload",
    description:
      "Connect Actlify to your live Zoom/Meet call, or simply upload an existing recording or transcript.",
    icon: <BotMessageSquare className="w-10 h-10 text-purple-400" />,
  },
  {
    title: "2. AI Analysis",
    description:
      "Our intelligent engine transcribes, summarizes, and identifies key decisions and action items automatically.",
    icon: <FileText className="w-10 h-10 text-purple-400" />,
  },
  {
    title: "3. Review & Assign",
    description:
      "Quickly review the generated summary and tasks. Assign action items to team members directly within Actlify.",
    icon: <ListChecks className="w-10 h-10 text-purple-400" />,
  },
  {
    title: "4. Sync & Track",
    description:
      "Push action items to your project management tools (Jira, Linear) and track progress seamlessly.",
    icon: <Share2 className="w-10 h-10 text-purple-400" />,
  },
];

const ProductHowItWorksSection = () => {
  return (
    <section className="mb-16 md:mb-24 px-4">
      <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
        How Actlify Works
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {steps.map((step, index) => (
          <div
            key={index}
            className="bg-[#111111] p-6 rounded-lg border border-neutral-800 text-center flex flex-col items-center"
          >
            <div className="mb-4 p-3 rounded-full bg-purple-900/30">
              {step.icon}
            </div>
            <h3 className="text-xl font-semibold mb-2 text-white">
              {step.title}
            </h3>
            <p className="text-neutral-400">{step.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ProductHowItWorksSection;
