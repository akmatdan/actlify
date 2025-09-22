import React from "react";
import Link from "next/link";

const ResultsSection = () => {
  const results = [
    {
      title: "5+",
      subtitle: "SaaS Projects Built",
      description:
        "Full-stack web applications with modern frameworks like Next.js, React, and Node.js for small to medium businesses",
    },
    {
      title: "20+",
      subtitle: "API Integrations",
      description:
        "Connecting SaaS applications with payment systems, authentication, and third-party services using REST APIs",
    },
    {
      title: "95%",
      subtitle: "Client Satisfaction",
      description:
        "Building long-term relationships with clients through transparent communication and continuous improvement",
    },
  ];

  return (
    <section className="w-full text-black relative overflow-hidden py-16">
      <div className="mx-auto max-w-7xl px-6 sm:px-8 md:px-12 lg:px-16 xl:px-20 relative z-10">
        <div className="text-center">
          <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-6 text-black leading-[0.9]">
            SaaS development
          </h2>
          <p className="text-xl text-gray-600 max-w-4xl mx-auto mb-12">
            Building custom SaaS applications for small to medium businesses
            using modern web technologies. From simple web apps to complex
            business automation platforms, we help you digitize and scale your
            operations.
          </p>

          {/* Results Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
            {results.map((result, index) => (
              <div key={index} className="text-center p-6">
                <div className="text-4xl font-bold text-black mb-2">
                  {result.title}
                </div>
                <div className="text-lg font-semibold text-gray-700 mb-3">
                  {result.subtitle}
                </div>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {result.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ResultsSection;
