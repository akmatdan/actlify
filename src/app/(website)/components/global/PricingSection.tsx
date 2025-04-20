import React from "react";
import { CardBody, CardContainer, CardItem } from "./3d-card";
import { LampComponent } from "./lamp";
import { CheckIcon, XIcon } from "lucide-react";
import Link from "next/link";

const PricingSection = () => {
  return (
    <section className="mt-20 md:mt-40 w-full">
      <LampComponent />
      <div className="absolute top-0 left-0 right-0 flex justify-center -mt-8 md:-mt-20">
        <h2 className="text-4xl md:text-6xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-b from-neutral-50 to-neutral-400 bg-opacity-50">
          Plans That Fit You Best
        </h2>
      </div>
      <div className="flex flex-wrap items-stretch justify-center gap-x-8 gap-y-12 -mt-60 md:-mt-40 px-4">
        {/* Free Tier */}
        <CardContainer className="inter-var w-full md:max-w-[350px]">
          <CardBody className="bg-gray-50 relative group/card dark:hover:shadow-2xl dark:hover:shadow-neutral-500/[0.1] dark:bg-black dark:border-white/[0.2] border-black/[0.1] w-full h-full rounded-xl p-6 border flex flex-col justify-between">
            <div>
              <CardItem
                translateZ="50"
                className="text-xl font-bold text-neutral-600 dark:text-white"
              >
                Free
                <h2 className="text-5xl md:text-6xl mt-1">$0</h2>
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
              <Link href="/auth/sign-in" className="w-full">
                <CardItem
                  translateZ={20}
                  className="w-full px-4 py-2 rounded-lg bg-black dark:bg-white dark:text-black text-white text-sm font-bold text-center"
                >
                  Start Free → Cancel Before We Save You 2 Hours
                </CardItem>
              </Link>
            </div>
          </CardBody>
        </CardContainer>
        {/* Pro Tier - Highlighted */}
        <CardContainer className="inter-var w-full md:max-w-[350px]">
          <CardBody className="bg-gray-50 relative group/card dark:hover:shadow-2xl dark:hover:shadow-purple-500/[0.2] dark:bg-black dark:border-purple-500 border-black/[0.1] w-full h-full rounded-xl p-6 border-2 border-purple-500 flex flex-col justify-between">
            <div>
              <CardItem
                translateZ="50"
                className="text-xl font-bold text-neutral-600 dark:text-white"
              >
                Pro
                <h2 className="text-5xl md:text-6xl mt-1">
                  $19
                  <span className="text-base font-normal text-neutral-400">
                    /user/mo
                  </span>
                </h2>
                <p className="text-xs font-normal text-neutral-500 dark:text-neutral-400 mt-1">
                  or $190/year (Save 20%)
                </p>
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
                  <li className="flex items-start gap-2">
                    <XIcon
                      className="text-red-500 mt-1 flex-shrink-0"
                      size={16}
                    />
                    <span>No unlimited workspaces</span>
                  </li>
                </ul>
              </CardItem>
            </div>
            <div className="flex justify-center items-center mt-8">
              <Link href="/auth/sign-in" className="w-full">
                <CardItem
                  translateZ={20}
                  className="w-full px-4 py-2 rounded-lg bg-purple-500 dark:bg-purple-500 dark:text-white text-white text-sm font-bold text-center"
                >
                  Get Pro → 7-Day Trial. Tasks Never Expire.
                </CardItem>
              </Link>
            </div>
          </CardBody>
        </CardContainer>
        {/* Business Tier */}
        <CardContainer className="inter-var w-full md:max-w-[350px]">
          <CardBody className="bg-gray-50 relative group/card dark:hover:shadow-2xl dark:hover:shadow-blue-500/[0.2] dark:bg-black dark:border-blue-500 border-black/[0.1] w-full h-full rounded-xl p-6 border-2 border-blue-500 flex flex-col justify-between">
            <div>
              <CardItem
                translateZ="50"
                className="text-xl font-bold text-neutral-600 dark:text-white"
              >
                Business
                <h2 className="text-5xl md:text-6xl mt-1">
                  $49
                  <span className="text-base font-normal text-neutral-400">
                    /user/mo
                  </span>
                </h2>
                <p className="text-xs font-normal text-neutral-500 dark:text-neutral-400 mt-1">
                  or $490/year (Save 20%)
                </p>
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
                  <li className="flex items-start gap-2">
                    <XIcon
                      className="text-red-500 mt-1 flex-shrink-0"
                      size={16}
                    />
                    <span>No custom branding ("Powered by Actifry")</span>
                  </li>
                </ul>
              </CardItem>
            </div>
            <div className="flex justify-center items-center mt-8">
              <Link href="/auth/sign-in" className="w-full">
                <CardItem
                  translateZ={20}
                  className="w-full px-4 py-2 rounded-lg bg-blue-500 dark:bg-blue-500 dark:text-white text-white text-sm font-bold text-center"
                >
                  Scale Workflows → Demo with Our AI Engineer
                </CardItem>
              </Link>
            </div>
          </CardBody>
        </CardContainer>
        {/* Enterprise Tier */}
        <CardContainer className="inter-var w-full md:max-w-[350px]">
          <CardBody className="bg-gray-50 relative group/card dark:hover:shadow-2xl dark:hover:shadow-neutral-500/[0.1] dark:bg-black dark:border-white/[0.2] border-black/[0.1] w-full h-full rounded-xl p-6 border flex flex-col justify-between">
            <div>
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
                  className="w-full px-4 py-2 rounded-lg bg-black dark:bg-white dark:text-black text-white text-sm font-bold text-center"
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
