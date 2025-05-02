import React from "react";
import Navbar from "../components/global/navbar";
import Footer from "../components/global/Footer";
import Link from "next/link";
import {
  Mail,
  MessageSquare,
  Slack,
  Code,
  FileText,
  ArrowRight,
  LifeBuoy,
  Users,
} from "lucide-react"; // Import necessary icons

const ContactPage = () => {
  return (
    <main className="flex flex-col items-center bg-black min-h-screen text-white">
      <Navbar />
      <div className="flex-grow container mx-auto px-4 py-16 md:py-24 w-full">
        {/* Hero Section */}
        <section className="text-center mb-16 md:mb-20 pt-20">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-4">
            How can we help?
          </h1>
          <p className="text-lg md:text-xl text-neutral-400 max-w-2xl mx-auto">
            Get in touch with our sales and support teams for demos, onboarding
            support, or product questions.
          </p>
        </section>

        {/* Main Contact Cards */}
        <section className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 mb-16 md:mb-20">
          {/* Sales Card */}
          <div className="bg-[#111111] p-6 rounded-lg border border-neutral-800">
            <div className="flex items-center gap-3 mb-3">
              <Mail className="w-5 h-5 text-neutral-400 flex-shrink-0" />
              <h2 className="text-xl font-semibold text-white">Sales</h2>
            </div>
            <p className="text-neutral-400 mb-4 text-sm">
              Speak to our sales team about plans, pricing, enterprise
              contracts, or request a demo.
            </p>
            <Link href="/website/contact-sales" legacyBehavior>
              <a className="text-sm font-medium text-neutral-300 hover:text-white inline-flex items-center gap-1 group">
                Talk to sales
                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
              </a>
            </Link>
          </div>

          {/* Help & Support Card */}
          <div className="bg-[#111111] p-6 rounded-lg border border-neutral-800">
            <div className="flex items-center gap-3 mb-3">
              <LifeBuoy className="w-5 h-5 text-neutral-400 flex-shrink-0" />
              <h2 className="text-xl font-semibold text-white">
                Help & support
              </h2>
            </div>
            <p className="text-neutral-400 mb-4 text-sm">
              Ask product questions, report problems, or leave feedback.
            </p>
            <Link href="/support" legacyBehavior>
              <a className="text-sm font-medium text-neutral-300 hover:text-white inline-flex items-center gap-1 group">
                Contact support
                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
              </a>
            </Link>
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
              Share questions and best practices in our community. (Placeholder)
            </p>
            <a
              href="#"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-medium text-neutral-300 hover:text-white inline-flex items-center gap-1"
            >
              Join Slack <Slack className="w-4 h-4" />
            </a>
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
              Get an overview of Actlify's features, integrations, and how to
              use them.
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
              Learn how to use the Actlify API (Coming Soon) to extend
              functionality.
            </p>
            <span className="text-sm font-medium text-neutral-500 inline-flex items-center gap-1">
              Actlify API <Code className="w-4 h-4" /> (Coming Soon)
            </span>
          </div>
        </section>

        {/* System Status - Removed */}
        {/* 
        <section className="text-center mt-20 md:mt-24">
          <a
            href="#"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-blue-400 hover:text-blue-300 inline-flex items-center gap-2"
          >
            <span className="w-2 h-2 rounded-full bg-blue-400"></span> All
            systems operational (Placeholder)
          </a>
        </section>
        */}
      </div>
      <Footer />
    </main>
  );
};

export default ContactPage;
