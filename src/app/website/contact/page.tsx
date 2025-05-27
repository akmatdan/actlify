import React from "react";
import Navbar from "../components/global/navbar";
import Footer from "../components/global/Footer";
import Link from "next/link";
import {
  Mail,
  Slack,
  Code,
  FileText,
  ArrowRight,
  LifeBuoy,
} from "lucide-react";

const ContactPage = () => {
  return (
    <main className="flex flex-col items-center bg-black min-h-screen text-white">
      <Navbar />
      <div className="flex-grow container mx-auto px-4 py-16 md:py-24 w-full">
        {/* Hero Section */}
        <section className="text-center mb-16 md:mb-20 pt-20">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-4">
            Let's Build Your Next Growth System
          </h1>
          <p className="text-lg md:text-xl text-neutral-400 max-w-2xl mx-auto">
            Ready to automate, scale, and win? Book a strategy call, request a
            custom automation, or partner with Actlify's senior automation team.
          </p>
        </section>

        {/* Main Contact Cards */}
        <section className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 mb-16 md:mb-20">
          {/* Strategy Call Card */}
          <div className="bg-[#111111] p-6 rounded-lg border border-neutral-800">
            <div className="flex items-center gap-3 mb-3">
              <Mail className="w-5 h-5 text-neutral-400 flex-shrink-0" />
              <h2 className="text-xl font-semibold text-white">
                Book a Strategy Call
              </h2>
            </div>
            <p className="text-neutral-400 mb-4 text-sm">
              Discuss your growth goals, automation needs, and get a custom plan
              from our senior team.
            </p>
            <a
              href="mailto:hello@actlify.io"
              className="text-sm font-medium text-neutral-300 hover:text-white inline-flex items-center gap-1 group"
            >
              Email Us
              <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
            </a>
          </div>

          {/* Partnership/Support Card */}
          <div className="bg-[#111111] p-6 rounded-lg border border-neutral-800">
            <div className="flex items-center gap-3 mb-3">
              <LifeBuoy className="w-5 h-5 text-neutral-400 flex-shrink-0" />
              <h2 className="text-xl font-semibold text-white">
                Partnership & Support
              </h2>
            </div>
            <p className="text-neutral-400 mb-4 text-sm">
              Interested in partnering, have a support question, or want to
              collaborate? Reach out to our team.
            </p>
            <a
              href="mailto:support@actlify.io"
              className="text-sm font-medium text-neutral-300 hover:text-white inline-flex items-center gap-1 group"
            >
              Contact Support
              <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
            </a>
          </div>
        </section>

        {/* Lower Grid Sections */}
        <section className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10">
          {/* Join the community */}
          <div>
            <h3 className="font-semibold text-white mb-2">
              Join the community
            </h3>
            <p className="text-neutral-400 mb-3 text-sm">
              Connect with other B2B leaders and automation experts. (Slack
              coming soon)
            </p>
            <span className="text-sm font-medium text-neutral-500 inline-flex items-center gap-1">
              Join Slack <Slack className="w-4 h-4" /> (Coming Soon)
            </span>
          </div>

          {/* General communication */}
          <div>
            <h3 className="font-semibold text-white mb-2">
              General communication
            </h3>
            <p className="text-neutral-400 mb-3 text-sm">
              For other queries, please get in touch with us via email.
            </p>
            <a
              href="mailto:hello@actlify.io"
              className="text-sm font-medium text-neutral-300 hover:text-white inline-flex items-center gap-1"
            >
              <Mail className="w-4 h-4" /> hello@actlify.io
            </a>
          </div>

          {/* Documentation */}
          <div>
            <h3 className="font-semibold text-white mb-2">Documentation</h3>
            <p className="text-neutral-400 mb-3 text-sm">
              Learn more about our automation systems, integrations, and how we
              deliver results.
            </p>
            <Link href="/website/documentation" legacyBehavior>
              <a className="text-sm font-medium text-neutral-300 hover:text-white inline-flex items-center gap-1 group">
                Actlify Docs <FileText className="w-4 h-4" />
                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
              </a>
            </Link>
          </div>

          {/* Developers */}
          <div>
            <h3 className="font-semibold text-white mb-2">Developers</h3>
            <p className="text-neutral-400 mb-3 text-sm">
              API and integration documentation coming soon.
            </p>
            <span className="text-sm font-medium text-neutral-500 inline-flex items-center gap-1">
              Actlify API <Code className="w-4 h-4" /> (Coming Soon)
            </span>
          </div>
        </section>
      </div>
      <Footer />
    </main>
  );
};

export default ContactPage;
