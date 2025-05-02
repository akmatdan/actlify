"use client"; // Needed for useUser hook

import React from "react";
import Navbar from "../website/components/global/navbar"; // Adjusted path
import Footer from "../website/components/global/Footer"; // Adjusted path
import Link from "next/link";
import { LifeBuoy, LogIn, Mail, ArrowRight, FileText } from "lucide-react"; // Import necessary icons
import { Button } from "@/components/ui/button";
import { useUser } from "@clerk/nextjs"; // Import useUser

const SupportPage = () => {
  const { user, isLoaded } = useUser(); // Get user state

  return (
    <main className="flex flex-col items-center bg-black min-h-screen text-white">
      <Navbar />
      <div className="flex-grow container mx-auto px-4 py-16 md:py-24 w-full">
        <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-start pt-20">
          {/* Left Column: Text Content */}
          <div className="space-y-10">
            <section>
              <h1 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">
                Contact support
              </h1>
              <p className="text-lg text-neutral-400">
                We are here to help. Ask product questions, report problems, or
                leave feedback.
              </p>
            </section>

            <section>
              <h3 className="font-semibold text-white mb-2">
                Questions about plans or pricing?
              </h3>
              <Link href="/website/contact-sales" legacyBehavior>
                <a className="text-sm font-medium text-neutral-300 hover:text-white inline-flex items-center gap-1 group">
                  Talk to sales
                  <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                </a>
              </Link>
            </section>

            <section>
              <h3 className="font-semibold text-white mb-2">
                Need product help?
              </h3>
              <p className="text-neutral-400 mb-3 text-sm">
                Get an overview of Actlify's features, integrations, and how to
                use them.
              </p>
              <Link href="/website/documentation" legacyBehavior>
                <a className="text-sm font-medium text-neutral-300 hover:text-white inline-flex items-center gap-1 group">
                  Visit Docs <FileText className="w-4 h-4" />
                  <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                </a>
              </Link>
            </section>
          </div>

          {/* Right Column: Login/Email */}
          <div className="bg-[#111111] p-8 rounded-lg border border-neutral-800 flex flex-col items-center text-center">
            {isLoaded && user ? (
              // User is logged in - Placeholder for direct support action
              <>
                <p className="text-neutral-300 mb-6">
                  You are logged in. Submit your support request directly.
                </p>
                <Button className="w-full bg-purple-600 hover:bg-purple-700">
                  Submit Support Request (Placeholder)
                </Button>
              </>
            ) : (
              // User is not logged in
              <>
                <p className="text-neutral-300 mb-6">
                  Log in to your Actlify account so we can help you faster:
                </p>
                <Link href="/auth/sign-in" className="w-full mb-4">
                  <Button variant="secondary" className="w-full">
                    <LogIn className="w-4 h-4 mr-2" /> Log in
                  </Button>
                </Link>
                <span className="text-neutral-500 text-sm my-2">or</span>
                <p className="text-neutral-300 mb-1">email us at</p>
                <a
                  href="mailto:support@actlify.io" // Use specific support email
                  className="text-sm font-medium text-neutral-300 hover:text-white inline-flex items-center gap-1"
                >
                  <Mail className="w-4 h-4" /> support@actlify.io
                </a>
              </>
            )}
          </div>
        </div>
      </div>
      <Footer />
    </main>
  );
};

export default SupportPage;
