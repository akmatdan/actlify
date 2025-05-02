"use client"; // Need client component for state
import React, { useState } from "react"; // Import useState
import { ArrowRight, BookOpen, FileText } from "lucide-react";
import ResourceDetailModal from "./ResourceDetailModal"; // Import the modal

// Define the type for a resource explicitly
interface Resource {
  type: string;
  title: string;
  description: string;
  link: string; // Keep link for potential future use or SEO
  icon: React.ReactNode;
}

const fakeResources: Resource[] = [
  {
    type: "Article",
    title: "5 Ways AI is Revolutionizing Meeting Notes",
    description:
      "Discover how artificial intelligence is moving beyond simple transcription to provide actionable insights.",
    link: "/blog/ai-meeting-notes",
    icon: <FileText className="w-5 h-5 text-purple-400" />,
  },
  {
    type: "Case Study",
    title: "How Quantum Dynamics Cut Meeting Overload by 30%",
    description:
      "Learn how Quantum Dynamics used Actlify to streamline communication and reclaim valuable time.",
    link: "/case-studies/quantum-dynamics",
    icon: <BookOpen className="w-5 h-5 text-blue-400" />,
  },
  {
    type: "Article",
    title: "Integrating Meeting Tasks with Your Project Workflow",
    description:
      "Tips and best practices for connecting tools like Actlify, Jira, and Linear for maximum efficiency.",
    link: "/blog/integrating-tasks",
    icon: <FileText className="w-5 h-5 text-purple-400" />,
  },
  {
    type: "Guide",
    title: "Getting Started with Actlify: A Quick Start Guide",
    description:
      "Everything you need to know to get up and running with Actlify in under 10 minutes.",
    link: "/guides/getting-started",
    icon: <FileText className="w-5 h-5 text-green-400" />,
  },
  {
    type: "Case Study",
    title: "Stellar Solutions Enhances Remote Collaboration with Actlify",
    description:
      "See how Actlify's features helped Stellar Solutions improve cross-functional team alignment.",
    link: "/case-studies/stellar-solutions",
    icon: <BookOpen className="w-5 h-5 text-blue-400" />,
  },
  {
    type: "Article",
    title: "The Future of Meetings: AI, Automation, and Action",
    description:
      "A look at the trends shaping how teams will collaborate and make decisions in the coming years.",
    link: "/blog/future-of-meetings",
    icon: <FileText className="w-5 h-5 text-purple-400" />,
  },
];

const ResourceListSection = () => {
  // State to manage the currently selected resource for the modal
  const [selectedResource, setSelectedResource] = useState<Resource | null>(
    null
  );

  const handleOpenModal = (resource: Resource) => {
    setSelectedResource(resource);
  };

  const handleCloseModal = () => {
    setSelectedResource(null);
  };

  return (
    <section className="mb-16 md:mb-24 px-4">
      {/* Optional: Add filtering/category buttons here later */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {fakeResources.map((resource, index) => (
          // Remove Link, add onClick to the div
          <div
            key={index}
            onClick={() => handleOpenModal(resource)} // Open modal on click
            className="block bg-[#111111] p-6 rounded-lg border border-neutral-800 hover:border-purple-600 transition-colors duration-300 group cursor-pointer" // Add cursor-pointer
          >
            <div className="flex items-center gap-2 mb-3">
              {resource.icon}
              <span
                className={`text-sm font-medium ${
                  resource.type === "Case Study"
                    ? "text-blue-400"
                    : resource.type === "Guide"
                    ? "text-green-400"
                    : "text-purple-400"
                }`}
              >
                {resource.type}
              </span>
            </div>
            <h3 className="text-xl font-semibold mb-2 text-white group-hover:text-purple-300 transition-colors duration-300">
              {resource.title}
            </h3>
            <p className="text-neutral-400 mb-4">{resource.description}</p>
            {/* Change "Read More" to look like a button or remove if desired */}
            <span className="text-purple-400 font-medium flex items-center gap-1 group-hover:underline">
              View Details
              <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
            </span>
          </div>
        ))}
      </div>

      {/* Render the modal conditionally */}
      <ResourceDetailModal
        resource={selectedResource}
        onClose={handleCloseModal}
      />
    </section>
  );
};

export default ResourceListSection;
