import React from "react";

const fakeClients = [
  {
    name: "Quantum Dynamics Inc.",
    logoUrl: "/placeholder-logo.svg", // Replace with actual logo path if available
    testimonial:
      "Actlify transformed our remote meetings. Action items are captured effortlessly, saving us hours each week.",
  },
  {
    name: "Stellar Solutions Ltd.",
    logoUrl: "/placeholder-logo.svg",
    testimonial:
      "The AI summaries are incredibly accurate. We can quickly catch up on meetings we missed.",
  },
  {
    name: "Apex Innovations Co.",
    logoUrl: "/placeholder-logo.svg",
    testimonial:
      "Integrating Actlify with Jira streamlined our workflow significantly. Tasks move from discussion to action seamlessly.",
  },
  {
    name: "Momentum Corp.",
    logoUrl: "/placeholder-logo.svg",
    testimonial:
      "Meeting analytics gave us insights we never had before. Our team collaboration has improved dramatically.",
  },
  {
    name: "Synergy Systems",
    logoUrl: "/placeholder-logo.svg",
    testimonial:
      "No more cumbersome note-taking! Actlify lets us focus on the conversation, knowing the key points are covered.",
  },
  {
    name: "Pinnacle Enterprises",
    logoUrl: "/placeholder-logo.svg",
    testimonial:
      "The peace of mind knowing our discussions are secure and action items won't be lost is invaluable.",
  },
];

const ClientLogosSection = () => {
  return (
    <section className="mb-16 md:mb-24 px-4">
      <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
        Powering Productivity at...
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {fakeClients.map((client, index) => (
          <div
            key={index}
            className="bg-[#111111] p-6 rounded-lg border border-neutral-800 flex flex-col items-center text-center transform transition-transform duration-300 hover:scale-105"
          >
            {/* Placeholder for logo - Ideally replace with <Image /> component */}
            <div className="w-24 h-12 bg-neutral-700 rounded mb-4 flex items-center justify-center text-xs text-neutral-400">
              {client.name.split(" ")[0]} Logo
            </div>
            <h3 className="text-xl font-semibold mb-2 text-white">
              {client.name}
            </h3>
            <p className="text-neutral-400 italic">"{client.testimonial}"</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ClientLogosSection;
