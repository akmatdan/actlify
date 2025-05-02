import React from "react";
import { CheckCircle2 } from "lucide-react";

const features = [
  {
    title: "AI-Powered Transcription & Summarization",
    description:
      "Get accurate, real-time transcriptions of your meetings. Actlify's AI instantly generates concise summaries, capturing key decisions and discussion points.",
    icon: <CheckCircle2 className="text-purple-500 w-6 h-6" />,
  },
  {
    title: "Automatic Action Item Detection",
    description:
      "Never let tasks slip through the cracks. Actlify identifies action items during the conversation and helps assign them to team members.",
    icon: <CheckCircle2 className="text-purple-500 w-6 h-6" />,
  },
  {
    title: "Seamless Integrations",
    description:
      "Actlify acts as your productivity bridge. Connect seamlessly with Zoom, Google Meet, and Loom for recordings, then push identified tasks directly into your project management tools like Atlassian Jira and Linear.",
    icon: <CheckCircle2 className="text-purple-500 w-6 h-6" />,
  },
  {
    title: "Insightful Meeting Analytics",
    description:
      "Understand meeting dynamics, track topic coverage, and measure engagement to continuously improve collaboration and efficiency.",
    icon: <CheckCircle2 className="text-purple-500 w-6 h-6" />,
  },
  {
    title: "Secure & Confidential",
    description:
      "Your conversations are sensitive. Actlify employs robust security measures to ensure your data remains private and protected.",
    icon: <CheckCircle2 className="text-purple-500 w-6 h-6" />,
  },
];

const ProductFeaturesSection = () => {
  return (
    <section className="mb-16 md:mb-24">
      <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 xp">
        Everything You Need for Productive Meetings
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 px-4">
        {features.map((feature, index) => (
          <div
            key={index}
            className="bg-[#111111] p-6 rounded-lg border border-neutral-800 hover:border-purple-600 transition-colors duration-300"
          >
            <div className="flex items-start gap-4">
              {feature.icon}
              <div>
                <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                <p className="text-neutral-400">{feature.description}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ProductFeaturesSection;
