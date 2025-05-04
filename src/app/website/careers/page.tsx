import React from "react";
import Navbar from "@/app/website/components/global/navbar";
import Footer from "@/app/website/components/global/Footer";
import Link from "next/link";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";

// Placeholder job openings data
const jobOpenings = [
  {
    id: 1,
    title: "Senior Frontend Engineer (React/Next.js)",
    location: "Remote",
    department: "Engineering",
    description:
      "Build and maintain user-facing features for the Actlify platform. Strong experience with React, TypeScript, and modern web technologies required.",
    applyLink:
      "mailto:hello@actlify.io?subject=Application: Senior Frontend Engineer",
  },
  {
    id: 2,
    title: "AI/ML Engineer",
    location: "Remote",
    department: "Engineering",
    description:
      "Develop and improve the AI models powering Actlify's core features, including NLP for task extraction and summarization.",
    applyLink: "mailto:hello@actlify.io?subject=Application: AI/ML Engineer",
  },
  {
    id: 3,
    title: "Product Marketing Manager",
    location: "Remote",
    department: "Marketing",
    description:
      "Define and execute go-to-market strategies, craft compelling messaging, and drive product adoption.",
    applyLink:
      "mailto:hello@actlify.io?subject=Application: Product Marketing Manager",
  },
];

const CareersPage = () => {
  return (
    <div className="flex flex-col min-h-screen bg-black text-white pt-20">
      <Navbar />
      <main className="flex-grow container mx-auto px-4 py-12">
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-center mb-6">
          Join Our Team
        </h1>
        <p className="text-lg text-neutral-400 text-center max-w-2xl mx-auto mb-12">
          We're building the future of productive meetings and looking for
          passionate individuals to help us achieve our mission. Explore our
          open positions below.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {jobOpenings.map((job) => (
            <Card
              key={job.id}
              className="bg-neutral-900 border-neutral-800 text-white flex flex-col"
            >
              <CardHeader>
                <CardTitle className="text-xl">{job.title}</CardTitle>
                <CardDescription className="text-neutral-500 pt-1">
                  {job.department} • {job.location}
                </CardDescription>
              </CardHeader>
              <CardContent className="flex-grow">
                <p className="text-neutral-300 mb-4">{job.description}</p>
              </CardContent>
              <div className="p-6 pt-0 mt-auto">
                <a href={job.applyLink}>
                  <Button
                    variant="outline"
                    className="w-full bg-neutral-800 border-neutral-700 hover:bg-neutral-700 hover:text-white"
                  >
                    Apply Now
                  </Button>
                </a>
              </div>
            </Card>
          ))}
        </div>

        <div className="text-center mt-16">
          <h2 className="text-2xl font-semibold mb-4">
            Don't see the right fit?
          </h2>
          <p className="text-neutral-400 mb-6">
            We're always looking for talented people. Send us your resume!
          </p>
          <a href="mailto:hello@actlify.io?subject=General Application">
            <Button
              variant="secondary"
              className="bg-neutral-700 hover:bg-neutral-600 text-white"
            >
              Submit General Application
            </Button>
          </a>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default CareersPage;
