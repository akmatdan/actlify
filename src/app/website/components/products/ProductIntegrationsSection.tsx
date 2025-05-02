import React from "react";

// Placeholder data - we can replace these with actual logos later
const integrations = [
  { name: "Zoom", logoPlaceholder: "Zoom Logo" },
  { name: "Google Meet", logoPlaceholder: "Meet Logo" },
  { name: "Loom", logoPlaceholder: "Loom Logo" },
  { name: "Atlassian Jira", logoPlaceholder: "Jira Logo" },
  { name: "Linear", logoPlaceholder: "Linear Logo" },
  { name: "Slack", logoPlaceholder: "Slack Logo" }, // Added Slack as an example
  { name: "Google Calendar", logoPlaceholder: "Calendar Logo" }, // Added Calendar
];

const ProductIntegrationsSection = () => {
  return (
    <section className="mb-16 md:mb-24 px-4">
      <h2 className="text-3xl md:text-4xl font-bold text-center mb-4 text-white">
        Connect Your Workflow
      </h2>
      <p className="text-lg text-neutral-400 text-center mb-12 max-w-2xl mx-auto">
        Actlify integrates seamlessly with the tools your team already uses,
        creating a unified productivity ecosystem.
      </p>
      <div className="flex flex-wrap justify-center items-center gap-8 md:gap-12">
        {integrations.map((integration, index) => (
          <div
            key={index}
            className="flex flex-col items-center gap-2 p-4 bg-[#111111] rounded-lg border border-neutral-800 min-w-[120px]"
          >
            {/* Placeholder logo */}
            <div className="w-16 h-10 bg-neutral-700 rounded flex items-center justify-center text-xs text-neutral-400 mb-1">
              {integration.logoPlaceholder}
            </div>
            <span className="text-sm text-neutral-300">{integration.name}</span>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ProductIntegrationsSection;
