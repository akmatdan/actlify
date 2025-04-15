import { Button } from "@/components/ui/button";
import { CardBody, CardContainer, CardItem } from "./components/global/3d-card";
import { HeroParallax } from "./components/global/connect-parallax";
import { ContainerScroll } from "./components/global/container-scroll-animation";
import { InfiniteMovingCards } from "./components/global/infinite-moving-cards";
import { LampComponent } from "./components/global/lamp";
import Navbar from "./components/global/navbar";
import { CheckIcon } from "lucide-react";
import Image from "next/image";
import { clients, products } from "@/app/(website)/lib/constant";

export default function Home() {
  // WIP: Update 'products' constant if HeroParallax needs specific Actlify visuals
  return (
    <main className="flex items-center justify-center flex-col">
      <Navbar />
      <section className="h-screen w-full bg-neutral-950 rounded-md !overflow-visible relative flex flex-col items-center antialiased">
        <div className="absolute inset-0 h-full w-full items-center px-5 py-24 [background:radial-gradient(125%_125%_at_50%_10%,#000_35%,#223_100%)]"></div>
        <div className="flex flex-col mt-[-100px] md:mt-[-50px]">
          <ContainerScroll
            titleComponent={
              <div className="flex items-center flex-col">
                <Button
                  size={"lg"}
                  className="p-8 mb-8 md:mb-0 text-2xl w-full sm:w-fit border-t-2 rounded-full border-[#4D4D4D] bg-[#1F1F1F] hover:bg-white group transition-all flex items-center justify-center gap-4 hover:shadow-xl hover:shadow-neutral-500 duration-500"
                >
                  <span className="bg-clip-text text-transparent bg-gradient-to-r from-neutral-500 to-neutral-600 md:text-center font-sans group-hover:bg-gradient-to-r group-hover:from-black goup-hover:to-black">
                    Turn Talk into Action - Get Started Free
                  </span>
                </Button>
                <h1 className="text-5xl md:text-6xl bg-clip-text text-transparent bg-gradient-to-b from-white to-neutral-600 font-sans font-bold">
                  Actlify is purpose-built for teams drowning in meetings
                </h1>
                <p className="text-neutral-400 text-lg md:text-xl mt-4 max-w-3xl text-center">
                  Actlify uses AI to turn your meetings into executable
                  workflows. Extract tasks, track progress, and ensure
                  accountability—all in one place.
                </p>
              </div>
            }
          />
        </div>
      </section>
      <InfiniteMovingCards
        items={clients} // Keep logos for social proof
        direction="right"
        speed="slow"
      />
      <section>
        {/* HeroParallax showcases 'product' features. Need to ensure 'products' constant aligns with Actlify features */}
        <HeroParallax products={products}></HeroParallax>
      </section>
      {/* Section focusing on Actlify's core differentiators */}
      <section className="py-20 bg-neutral-900 w-full">
        <h2 className="text-4xl md:text-6xl font-bold text-center text-white mb-12">
          Built for Teams Drowning in Meetings
        </h2>
        <p className="text-lg md:text-xl text-neutral-400 text-center max-w-4xl mx-auto mb-16 px-4">
          Actlify eliminates ambiguity and ensures follow-through by turning
          conversations directly into trackable tasks. Focus on outcomes, not
          just notes.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-7xl mx-auto px-4">
          <div className="bg-neutral-800 p-6 rounded-lg border border-neutral-700">
            <h3 className="text-2xl font-semibold text-white mb-3">
              AI-Powered Task Extraction
            </h3>
            <p className="text-neutral-400">
              Automatically identify action items, owners, and deadlines from
              meeting transcripts or recordings with high precision.
            </p>
          </div>
          <div className="bg-neutral-800 p-6 rounded-lg border border-neutral-700">
            <h3 className="text-2xl font-semibold text-white mb-3">
              Embedded Task Management
            </h3>
            <p className="text-neutral-400">
              Manage tasks on a simple, integrated Kanban board. No need to
              switch to Jira, Asana, or Trello.
            </p>
          </div>
          <div className="bg-neutral-800 p-6 rounded-lg border border-neutral-700">
            <h3 className="text-2xl font-semibold text-white mb-3">
              Voice Updates & Accountability
            </h3>
            <p className="text-neutral-400">
              Update tasks quickly via voice notes. AI nudges and Accountability
              Scores keep everyone on track.
            </p>
          </div>
        </div>
      </section>
      <section className="mt-20 md:mt-[-100px]">
        {" "}
        {/* Adjusted margin */}
        <LampComponent />
        {/* Pricing Section Updated for Actlify */}
        <div className="flex flex-wrap items-center justify-center flex-col md:flex-row gap-8 -mt-72">
          {/* Free Tier */}
          <CardContainer className="inter-var">
            <CardBody className="bg-gray-50 relative group/card dark:hover:shadow-2xl dark:hover:shadow-neutral-500/[0.1] dark:bg-black dark:border-white/[0.2] border-black/[0.1] w-full md:!w-[350px] h-auto rounded-xl p-6 border">
              <CardItem
                translateZ="50"
                className="text-xl font-bold text-neutral-600 dark:text-white"
              >
                Free
                <h2 className="text-6xl">$0</h2>
              </CardItem>
              <CardItem
                translateZ="60"
                className="text-neutral-500 text-sm max-w-sm mt-2 dark:text-neutral-300"
              >
                Prove your meetings matter. Start turning talk into trackable
                tasks today.
                <ul className="my-4 flex flex-col gap-2">
                  <li className="flex items-center gap-2">
                    <CheckIcon />3 Meetings Processed / Month
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckIcon />1 Workspace
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckIcon />
                    Basic Task Board
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckIcon />
                    AI Task Extraction
                  </li>
                </ul>
              </CardItem>
              <div className="flex justify-between items-center mt-8">
                <CardItem
                  translateZ={20}
                  as="button"
                  className="px-4 py-2 rounded-xl text-xs font-normal dark:text-white"
                >
                  Try now →
                </CardItem>
                <CardItem
                  translateZ={20}
                  as="button"
                  className="px-4 py-2 rounded-xl bg-black dark:bg-white dark:text-black text-white text-xs font-bold"
                >
                  Get Started Free
                </CardItem>
              </div>
            </CardBody>
          </CardContainer>
          {/* Pro Tier */}
          <CardContainer className="inter-var">
            {/* Highlight the Pro plan */}
            <CardBody className="bg-gray-50 relative group/card dark:hover:shadow-2xl dark:hover:shadow-purple-500/[0.2] dark:bg-black dark:border-purple-500 border-black/[0.1] w-full md:!w-[350px] h-auto rounded-xl p-6 border-2 border-purple-500">
              <CardItem
                translateZ="50"
                className="text-xl font-bold text-neutral-600 dark:text-white"
              >
                Pro
                <h2 className="text-6xl">
                  $29<span className="text-sm text-neutral-400">/user/mo</span>
                </h2>
              </CardItem>
              <CardItem
                translateZ="60"
                className="text-neutral-500 text-sm max-w-sm mt-2 dark:text-neutral-300"
              >
                Turn talk into team momentum with unlimited processing and
                powerful AI features.
                <ul className="my-4 flex flex-col gap-2">
                  <li className="flex items-center gap-2">
                    <CheckIcon />
                    Unlimited Meetings Processed
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckIcon />5 Workspaces
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckIcon />
                    AI Nudges & Reminders
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckIcon />
                    Voice Task Updates
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckIcon />
                    Accountability Scores
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckIcon />
                    Pre-Meeting AI Prep
                  </li>
                </ul>
              </CardItem>
              <div className="flex justify-between items-center mt-8">
                <CardItem
                  translateZ={20}
                  as="button"
                  className="px-4 py-2 rounded-xl text-xs font-normal dark:text-white"
                >
                  Try Pro →
                </CardItem>
                <CardItem
                  translateZ={20}
                  as="button"
                  className="px-4 py-2 rounded-xl bg-purple-500 dark:bg-purple-500 dark:text-white text-white text-xs font-bold" // Changed button color
                >
                  Start Pro Trial
                </CardItem>
              </div>
            </CardBody>
          </CardContainer>
          {/* Enterprise Tier */}
          <CardContainer className="inter-var">
            <CardBody className="bg-gray-50 relative group/card dark:hover:shadow-2xl dark:hover:shadow-neutral-500/[0.1] dark:bg-black dark:border-white/[0.2] border-black/[0.1] w-full md:!w-[350px] h-auto rounded-xl p-6 border">
              <CardItem
                translateZ="50"
                className="text-xl font-bold text-neutral-600 dark:text-white"
              >
                Enterprise
                <h2 className="text-6xl">Custom</h2>
              </CardItem>
              <CardItem
                translateZ="60"
                className="text-neutral-500 text-sm max-w-sm mt-2 dark:text-neutral-300"
              >
                For large teams needing advanced security, custom models, and
                dedicated support.
                <ul className="my-4 flex flex-col gap-2">
                  <li className="flex items-center gap-2">
                    <CheckIcon />
                    Everything in Pro, plus:
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckIcon />
                    Unlimited Workspaces
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckIcon />
                    Dedicated Support Manager
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckIcon />
                    Custom AI Model Training
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckIcon />
                    SSO & Advanced Security
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckIcon />
                    API Access
                  </li>
                </ul>
              </CardItem>
              <div className="flex justify-between items-center mt-8">
                <CardItem
                  translateZ={20}
                  as="button"
                  className="px-4 py-2 rounded-xl text-xs font-normal dark:text-white"
                >
                  Learn More →
                </CardItem>
                <CardItem
                  translateZ={20}
                  as="button"
                  className="px-4 py-2 rounded-xl bg-black dark:bg-white dark:text-black text-white text-xs font-bold"
                >
                  Contact Sales
                </CardItem>
              </div>
            </CardBody>
          </CardContainer>
        </div>
      </section>
      {/* Add a simple Footer/CTA section */}
      <section className="w-full py-20 flex flex-col items-center bg-neutral-950">
        <h2 className="text-4xl md:text-6xl bg-clip-text text-transparent bg-gradient-to-b from-white to-neutral-600 font-sans font-bold mb-8 text-center">
          Stop Talking, Start Doing.
        </h2>
        <Button
          size={"lg"}
          className="p-8 text-2xl w-full sm:w-fit border-t-2 rounded-full border-[#4D4D4D] bg-[#1F1F1F] hover:bg-white group transition-all flex items-center justify-center gap-4 hover:shadow-xl hover:shadow-neutral-500 duration-500"
        >
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-neutral-500 to-neutral-600 md:text-center font-sans group-hover:bg-gradient-to-r group-hover:from-black goup-hover:to-black">
            Get Started with Actlify Free
          </span>
        </Button>
      </section>
    </main>
  );
}
