import React from "react";
import Navbar from "../components/global/navbar";
import Footer from "../components/global/Footer";
import Link from "next/link";
import { ArrowRight, BookOpen } from "lucide-react";

const DocumentationPage = () => {
  return (
    <main className="flex flex-col items-center bg-black min-h-screen text-white">
      <Navbar />
      <div className="flex-grow container mx-auto px-4 py-16 md:py-24">
        <section className="text-center mb-16 md:mb-24 pt-20">
          <h1 className="text-4xl md:text-6xl font-bold tracking-tighter leading-tight mb-4">
            Documentation
          </h1>
          <p className="text-lg md:text-xl text-neutral-400 max-w-3xl mx-auto mb-12">
            Explore guides, API references, and resources to help you get the
            most out of Actlify.
          </p>
        </section>

        <section className="max-w-4xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-semibold text-center mb-8">
            Available Sections
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Link href="/website/documentation/insights" legacyBehavior>
              <a className="block bg-[#111111] p-6 rounded-lg border border-neutral-800 hover:border-purple-600 transition-colors duration-300 group">
                <div className="flex items-center gap-3 mb-3">
                  <BookOpen className="w-6 h-6 text-purple-400 flex-shrink-0" />
                  <h3 className="text-xl font-semibold text-white group-hover:text-purple-300 transition-colors duration-300">
                    Insights & Resources
                  </h3>
                </div>
                <p className="text-neutral-400 mb-4">
                  Explore articles, case studies, and guides on productivity,
                  AI, and meeting efficiency.
                </p>
                <span className="text-purple-400 font-medium flex items-center gap-1 group-hover:underline">
                  Go to Insights
                  <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                </span>
              </a>
            </Link>

            <div className="block bg-[#111111] p-6 rounded-lg border border-neutral-800 opacity-50 cursor-not-allowed">
              <div className="flex items-center gap-3 mb-3">
                <BookOpen className="w-6 h-6 text-neutral-500 flex-shrink-0" />
                <h3 className="text-xl font-semibold text-neutral-500">
                  API Documentation
                </h3>
              </div>
              <p className="text-neutral-500 mb-4">
                Detailed references for integrating with the Actlify API.
                (Coming Soon)
              </p>
              <span className="text-neutral-600 font-medium flex items-center gap-1">
                Coming Soon
              </span>
            </div>
          </div>
        </section>
      </div>
      <Footer />
    </main>
  );
};

export default DocumentationPage;
