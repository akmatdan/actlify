"use client";

import React from "react";
import { CardBody, CardContainer, CardItem } from "./3d-card";
import { LampComponent } from "./lamp";
import { CheckIcon, XIcon } from "lucide-react";
import Link from "next/link";
import PaymentButton from "@/components/global/payment-button";
import { Button } from "@/components/ui/button";

const currentUserPlan = "free";

const PricingSection = () => {
  return (
    <section className="w-full mt-[-220px] md:mt-[-190px]">
      <LampComponent />
      <div className="absolute top-0 left-0 right-0 flex justify-center -mt-8 md:-mt-20">
        <h2 className="text-4xl md:text-6xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-b from-neutral-50 to-neutral-400 bg-opacity-50">
          Plans That Fit You Best
        </h2>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 -mt-60 px-4 place-items-stretch">
        {/* Free Tier */}
        <CardContainer className="inter-var w-full h-full">
          <CardBody className="bg-gray-50 relative group/card dark:hover:shadow-2xl dark:hover:shadow-neutral-500/[0.1] dark:bg-black dark:border-white/[0.2] border-black/[0.1] w-full h-full rounded-xl p-6 border flex flex-col justify-between">
            <div className="flex-grow">
              <CardItem
                translateZ="50"
                className="text-xl font-bold text-neutral-600 dark:text-white"
              >
                Free
                <div className="flex items-end gap-1 mt-1">
                  <span className="text-5xl md:text-6xl">$0</span>
                  <span className="text-neutral-500 dark:text-neutral-400 self-end mb-1">
                    / Per user/month
                  </span>
                </div>
              </CardItem>
              <CardItem
                translateZ="60"
                className="text-neutral-500 text-sm max-w-sm mt-4 dark:text-neutral-300"
              >
                Prove your meetings aren't useless. Upgrade when you're ready to
                fix them.
                <ul className="my-4 flex flex-col gap-3">
                  <li className="flex items-start gap-2">
                    <CheckIcon
                      className="text-green-500 mt-1 flex-shrink-0"
                      size={16}
                    />
                    <span>3 Basic AI analytics/month</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckIcon
                      className="text-green-500 mt-1 flex-shrink-0"
                      size={16}
                    />
                    <span>1 Personal workspace</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <XIcon
                      className="text-red-500 mt-1 flex-shrink-0"
                      size={16}
                    />
                    <span>No public workspace & team collab</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <XIcon
                      className="text-red-500 mt-1 flex-shrink-0"
                      size={16}
                    />
                    <span>No integrations</span>
                  </li>
                </ul>
              </CardItem>
            </div>
            <div className="flex justify-center items-center mt-8">
              <Button
                disabled={currentUserPlan === "free"}
                className="w-full px-4 py-2 rounded-lg text-sm font-bold text-center bg-neutral-700 text-neutral-400 cursor-not-allowed"
              >
                Current Plan
              </Button>
            </div>
          </CardBody>
        </CardContainer>
        {/* Pro Tier - Highlighted */}
        <CardContainer className="inter-var w-full h-full">
          <CardBody className="bg-gray-50 relative group/card dark:hover:shadow-2xl dark:hover:shadow-purple-500/[0.2] dark:bg-black dark:border-purple-500 border-black/[0.1] w-full h-full rounded-xl p-6 border-2 border-purple-500 flex flex-col justify-between">
            <CardItem
              translateZ="60"
              className="absolute top-3 right-3 bg-purple-600 text-white text-xs font-semibold px-3 py-1 rounded-full"
            >
              Most Popular
            </CardItem>
            <div className="flex-grow">
              <CardItem
                translateZ="50"
                className="text-xl font-bold text-neutral-600 dark:text-white mt-4"
              >
                Pro
                <div className="flex items-end gap-1 mt-1">
                  <span className="text-5xl md:text-6xl">$19</span>
                  <span className="text-neutral-500 dark:text-neutral-400 self-end mb-1">
                    / Per user/month
                  </span>
                </div>
              </CardItem>
              <CardItem
                translateZ="60"
                className="text-neutral-500 text-sm max-w-sm mt-4 dark:text-neutral-300"
              >
                What's 2 hours/week of reclaimed time worth? Probably more than
                $19.
                <ul className="my-4 flex flex-col gap-3">
                  <li className="flex items-start gap-2">
                    <CheckIcon
                      className="text-green-500 mt-1 flex-shrink-0"
                      size={16}
                    />
                    <span>Public workspace & team collab (3 workspaces)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckIcon
                      className="text-green-500 mt-1 flex-shrink-0"
                      size={16}
                    />
                    <span>Unlimited AI tools</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckIcon
                      className="text-green-500 mt-1 flex-shrink-0"
                      size={16}
                    />
                    <span>Dashboard</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckIcon
                      className="text-green-500 mt-1 flex-shrink-0"
                      size={16}
                    />
                    <span>
                      Basic integrations (Slack, Trello, Notion, Linear)
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckIcon
                      className="text-green-500 mt-1 flex-shrink-0"
                      size={16}
                    />
                    <span>AI Nagging™ (email/Slack)</span>
                  </li>
                </ul>
              </CardItem>
            </div>
            <div className="flex justify-center items-center mt-8">
              <PaymentButton
                tierId="pro"
                frequency="monthly"
                buttonText="Upgrade to Pro"
              />
            </div>
          </CardBody>
        </CardContainer>
        {/* Business Tier */}
        <CardContainer className="inter-var w-full h-full">
          <CardBody className="bg-gray-50 relative group/card dark:hover:shadow-2xl dark:hover:shadow-blue-500/[0.2] dark:bg-black dark:border-blue-500 border-black/[0.1] w-full h-full rounded-xl p-6 border-2 border-blue-500 flex flex-col justify-between">
            <div className="flex-grow">
              <CardItem
                translateZ="50"
                className="text-xl font-bold text-neutral-600 dark:text-white"
              >
                Business
                <div className="flex items-end gap-1 mt-1">
                  <span className="text-5xl md:text-6xl">$49</span>
                  <span className="text-neutral-500 dark:text-neutral-400 self-end mb-1">
                    / Per user/month
                  </span>
                </div>
              </CardItem>
              <CardItem
                translateZ="60"
                className="text-neutral-500 text-sm max-w-sm mt-4 dark:text-neutral-300"
              >
                Automate workflows, not just tasks. For teams tired of
                app-switching hell.
                <ul className="my-4 flex flex-col gap-3">
                  <li className="flex items-start gap-2">
                    <CheckIcon
                      className="text-green-500 mt-1 flex-shrink-0"
                      size={16}
                    />
                    <span>
                      Advanced integrations (Salesforce, Jira, HubSpot)
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckIcon
                      className="text-green-500 mt-1 flex-shrink-0"
                      size={16}
                    />
                    <span>Custom AI models</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckIcon
                      className="text-green-500 mt-1 flex-shrink-0"
                      size={16}
                    />
                    <span>Granular permissions</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckIcon
                      className="text-green-500 mt-1 flex-shrink-0"
                      size={16}
                    />
                    <span>Manager escalation</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckIcon
                      className="text-green-500 mt-1 flex-shrink-0"
                      size={16}
                    />
                    <span>API access (read-only)</span>
                  </li>
                </ul>
              </CardItem>
            </div>
            <div className="flex justify-center items-center mt-8">
              <PaymentButton
                tierId="business"
                frequency="monthly"
                buttonText="Upgrade to Business"
              />
            </div>
          </CardBody>
        </CardContainer>
        {/* Enterprise Tier */}
        <CardContainer className="inter-var w-full h-full">
          <CardBody className="bg-gray-50 relative group/card dark:hover:shadow-2xl dark:hover:shadow-neutral-500/[0.1] dark:bg-black dark:border-white/[0.2] border-black/[0.1] w-full h-full rounded-xl p-6 border flex flex-col justify-between">
            <div className="flex-grow">
              <CardItem
                translateZ="50"
                className="text-xl font-bold text-neutral-600 dark:text-white"
              >
                Enterprise
                <h2 className="text-5xl md:text-6xl mt-1">Custom</h2>
              </CardItem>
              <CardItem
                translateZ="60"
                className="text-neutral-500 text-sm max-w-sm mt-4 dark:text-neutral-300"
              >
                Your workflows, your rules. For enterprises where 'good enough'
                isn't enough.
                <ul className="my-4 flex flex-col gap-3">
                  <li className="flex items-start gap-2">
                    <CheckIcon
                      className="text-green-500 mt-1 flex-shrink-0"
                      size={16}
                    />
                    <span>Everything in Business, plus:</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckIcon
                      className="text-green-500 mt-1 flex-shrink-0"
                      size={16}
                    />
                    <span>White-label branding</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckIcon
                      className="text-green-500 mt-1 flex-shrink-0"
                      size={16}
                    />
                    <span>Custom SLAs (99.99% uptime, 3-hour support)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckIcon
                      className="text-green-500 mt-1 flex-shrink-0"
                      size={16}
                    />
                    <span>On-premise deployment option</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckIcon
                      className="text-green-500 mt-1 flex-shrink-0"
                      size={16}
                    />
                    <span>Dedicated AI training</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckIcon
                      className="text-green-500 mt-1 flex-shrink-0"
                      size={16}
                    />
                    <span>Full API Access</span>
                  </li>
                </ul>
              </CardItem>
            </div>
            <div className="flex justify-center items-center mt-8">
              <Link href="/contact-sales" className="w-full">
                <CardItem
                  translateZ={20}
                  className="w-full px-4 py-2 rounded-lg bg-neutral-800 dark:bg-neutral-800 text-white dark:text-neutral-200 text-sm font-bold text-center hover:bg-neutral-700 dark:hover:bg-neutral-700"
                >
                  Contact Sales → We'll Build Exactly What You Need
                </CardItem>
              </Link>
            </div>
          </CardBody>
        </CardContainer>
      </div>
    </section>
  );
};

export default PricingSection;
