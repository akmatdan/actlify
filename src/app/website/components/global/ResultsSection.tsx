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

const features = [
  {
    title: "Leak Detection & Scoring",
    description:
      "AI scans your sales, demo, or teaching videos for 'revenue-leak' moments (pricing, secret strategies, client names, etc.) and scores each leak by risk and opportunity.",
    visual: null,
    image: "/img1.png",
  },
  {
    title: "Auto-Redaction Engine",
    description:
      "Instantly blur or vocode high-risk segments. Overlay teasers and FOMO prompts to drive curiosity and action.",
    visual: null,
    image: "/img4.png",
  },
  {
    title: "Leak-to-Lead Converter",
    description:
      "Redacted sections are clickable. Viewers can book a call, opt-in, or purchase to unlock the full content. Integrates with Calendly, HubSpot, and email opt-in.",
    visual: null,
    image: "/img2.png",
  },
  {
    title: "IP Inheritance Vault",
    description:
      "Redacted content is stored securely. Auto-sends the full, unredacted version after purchase, contract signing, or opt-in.",
    visual: null,
    image: "/img6.png",
  },
  {
    title: "Viral & Gamified Sharing",
    description:
      "'Redacted Challenge' mode lets users guess what's behind the blur for prizes. Share 'leaked' sales calls or case studies safely on social for viral buzz.",
    visual: null,
    image: "/img5.png",
  },
  {
    title: "Real-Time Leak Alerts & Smart Recommendations",
    description:
      "Get instant notifications when a potential revenue leak is detected in your video uploads. Our AI not only flags the risk but also suggests tailored redaction and monetization strategies—so you can act before leaks cost you money.",
    visual: null,
    image: "/img3.png",
  },
];

type SelectedFeature = {
  title: string;
  description: string;
  image: string;
} | null;

const ResultsSection = () => {
  const [selectedFeature, setSelectedFeature] = useState<SelectedFeature>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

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
          <div className="grid md:grid-cols-1 gap-8 md:gap-12 mb-16 md:mb-24 items-center text-center">
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight">
              You're Leaking Revenue in Every Video.
            </h2>
            <p className="text-lg text-neutral-400">
              Here's How to Turn Leaks Into Leads—Automatically.
            </p>
          </div>

          {/* Feature Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 bg-neutral-950/60 p-4 rounded-2xl">
            {features.map((feature, index) => {
              return (
                <DialogTrigger
                  key={index}
                  asChild
                  onClick={() => handleOpenDialog(feature)}
                >
                  <div className="group bg-black p-6 rounded-xl border border-neutral-800 flex flex-col relative overflow-hidden transition-all duration-300 ease-in-out hover:border-neutral-700 hover:shadow-lg hover:shadow-neutral-800/30 hover:scale-[1.02] h-full min-h-[20rem] cursor-pointer">
                    {/* Visual Placeholder */}
                    <div className="mb-6 flex-grow flex items-center justify-center bg-neutral-800/30 rounded-lg p-4 min-h-[8rem]">
                      <Image
                        src={feature.image}
                        alt={feature.title}
                        width={120}
                        height={80}
                        className="object-contain w-full h-auto max-h-32"
                      />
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
          <DialogContent className="w-[95vw] max-w-full sm:max-w-md md:max-w-xl bg-black border-2 border-neutral-700 shadow-xl text-white p-2 sm:p-6 md:p-10 rounded-lg min-h-[40vh] flex flex-col justify-start items-center">
            <DialogHeader>
              <DialogTitle className="text-lg sm:text-xl md:text-2xl mb-2 mt-6 text-center">
                {selectedFeature.title}
              </DialogTitle>
              <DialogDescription className="text-neutral-400 mb-4 text-center text-sm sm:text-base md:text-lg">
                {selectedFeature.description}
              </DialogDescription>
            </DialogHeader>
            <div className="mt-2 sm:mt-4 flex justify-center items-center w-full">
              <Image
                src={selectedFeature.image}
                alt={selectedFeature.title}
                width={600}
                height={400}
                className="rounded-md object-contain w-full max-w-[90vw] sm:max-w-[350px] md:max-w-[600px] max-h-[260px] md:max-h-[400px] h-auto mx-auto"
              />
            </div>
          </DialogContent>
        )}
      </Dialog>
    </section>
  );
};

export default ResultsSection;
