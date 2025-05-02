import React from "react";
import { Users, Briefcase, Zap } from "lucide-react";

const useCases = [
  {
    title: "Project Managers",
    description:
      "Ensure no task is missed. Automatically extract action items from kickoff calls, stand-ups, and retrospectives, and sync them to Jira or Linear.",
    icon: <Briefcase className="w-8 h-8 text-blue-400" />,
  },
  {
    title: "Team Leads & Managers",
    description:
      "Stay aligned without attending every meeting. Get quick AI summaries of team syncs, 1:1s, and planning sessions to understand progress and decisions.",
    icon: <Users className="w-8 h-8 text-blue-400" />,
  },
  {
    title: "Sales & Client Success",
    description:
      "Capture key client commitments and requirements from calls. Ensure follow-ups are tracked and maintain strong client relationships.",
    icon: <Zap className="w-8 h-8 text-blue-400" />,
  },
];

const ProductUseCasesSection = () => {
  return (
    <section className="mb-16 md:mb-24 px-4 bg-[#1a1a1a] py-16 rounded-lg border border-neutral-800">
      <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-white">
        Supercharge Productivity For...
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
        {useCases.map((useCase, index) => (
          <div key={index} className="flex items-start gap-4">
            <div className="mt-1 p-2 rounded-full bg-blue-900/30 flex-shrink-0">
              {useCase.icon}
            </div>
            <div>
              <h3 className="text-xl font-semibold mb-1 text-white">
                {useCase.title}
              </h3>
              <p className="text-neutral-400">{useCase.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ProductUseCasesSection;
