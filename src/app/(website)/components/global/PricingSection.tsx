import React from "react";
import { CardBody, CardContainer, CardItem } from "./3d-card";
import { LampComponent } from "./lamp";
import { CheckIcon } from "lucide-react";

const PricingSection = () => {
  return (
    <section className="mt-20 md:mt-40 w-full">
      <LampComponent />
      <div className="flex flex-wrap items-center justify-center flex-col md:flex-row gap-8 -mt-72">
        {/* Free Tier */}
        <CardContainer className="inter-var">
          <CardBody className="bg-gray-50 relative group/card dark:hover:shadow-2xl dark:hover:shadow-neutral-500/[0.1] dark:bg-black dark:border-white/[0.2] border-black/[0.1] w-full md:!w-[350px] h-auto rounded-xl p-6 border flex flex-col min-h-[500px]">
            <CardItem
              translateZ="50"
              className="text-xl font-bold text-neutral-600 dark:text-white"
            >
              Free
              <h2 className="text-6xl">$0</h2>
            </CardItem>
            <CardItem
              translateZ="60"
              className="flex-grow text-neutral-500 text-sm max-w-sm mt-2 dark:text-neutral-300"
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
          <CardBody className="bg-gray-50 relative group/card dark:hover:shadow-2xl dark:hover:shadow-purple-500/[0.2] dark:bg-black dark:border-purple-500 border-black/[0.1] w-full md:!w-[350px] h-auto rounded-xl p-6 border-2 border-purple-500 flex flex-col min-h-[500px]">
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
              className="flex-grow text-neutral-500 text-sm max-w-sm mt-2 dark:text-neutral-300"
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
                className="px-4 py-2 rounded-xl bg-purple-500 dark:bg-purple-500 dark:text-white text-white text-xs font-bold"
              >
                Start Pro Trial
              </CardItem>
            </div>
          </CardBody>
        </CardContainer>
        {/* Enterprise Tier */}
        <CardContainer className="inter-var">
          <CardBody className="bg-gray-50 relative group/card dark:hover:shadow-2xl dark:hover:shadow-neutral-500/[0.1] dark:bg-black dark:border-white/[0.2] border-black/[0.1] w-full md:!w-[350px] h-auto rounded-xl p-6 border flex flex-col min-h-[500px]">
            <CardItem
              translateZ="50"
              className="text-xl font-bold text-neutral-600 dark:text-white"
            >
              Enterprise
              <h2 className="text-6xl">Custom</h2>
            </CardItem>
            <CardItem
              translateZ="60"
              className="flex-grow text-neutral-500 text-sm max-w-sm mt-2 dark:text-neutral-300"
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
  );
};

export default PricingSection;
