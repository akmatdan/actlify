import React from "react";
import Navbar from "../components/global/navbar";
import Footer from "../components/global/Footer";
import { Button } from "@/components/ui/button";

const ProductsPage = () => {
  return (
    <main className="flex flex-col min-h-screen bg-black text-white">
      <Navbar />
      <section className="flex flex-col items-center justify-center flex-1 w-full px-4 py-16 md:py-32 bg-black relative text-center">
        <div className="flex flex-col items-center gap-4 mb-6">
          <div className="flex flex-wrap gap-3 justify-center mb-4">
            <span className="bg-gradient-to-r from-orange-500 to-pink-600 text-white text-xs font-semibold px-4 py-1 rounded-full border border-orange-400/40">
              🔥 Limited Beta Access - Only 47 Spots Left
            </span>
            <span className="bg-gradient-to-r from-purple-700 to-purple-400 text-white text-xs font-semibold px-4 py-1 rounded-full border border-purple-400/40">
              AI-Powered IP Protection
            </span>
          </div>
          <h1 className="text-4xl md:text-6xl font-extrabold leading-tight mb-2">
            Turn every <span className="text-purple-400">leak</span>{" "}
            <br className="hidden md:block" /> into a{" "}
            <span className="text-purple-400">lead</span>
          </h1>
          <h2 className="text-xl md:text-2xl font-semibold text-green-400 mb-2">
            Instantly.{" "}
            <span className="text-white font-normal">
              No more giving away your secrets for free.
            </span>
          </h2>
          <p className="text-neutral-300 max-w-2xl mx-auto mb-4">
            <span className="font-bold text-white">Stop bleeding money</span>{" "}
            from your valuable content. Our AI finds, redacts, and monetizes
            your most valuable secrets in sales calls, webinars, and demos—so
            you can share more, protect your IP, and{" "}
            <span className="text-green-400 font-bold">
              explode your pipeline
            </span>
            .
          </p>
          <div className="flex flex-wrap gap-3 justify-center mb-6">
            <span className="bg-[#18181b] text-green-400 text-sm font-medium px-4 py-1 rounded-full flex items-center gap-2 border border-green-700/30">
              $ Avg $4.2K saved per video
            </span>
            <span className="bg-[#18181b] text-blue-400 text-sm font-medium px-4 py-1 rounded-full flex items-center gap-2 border border-blue-700/30">
              3x more qualified leads
            </span>
            <span className="bg-[#18181b] text-purple-400 text-sm font-medium px-4 py-1 rounded-full flex items-center gap-2 border border-purple-700/30">
              100% IP protection
            </span>
          </div>
          <div className="flex flex-col md:flex-row gap-4 justify-center mb-4 w-full md:w-auto">
            <a href="/website/request">
              <Button
                size="lg"
                className="bg-purple-600 hover:bg-purple-700 text-white font-bold px-8 py-4 rounded-lg text-lg shadow-lg transition"
              >
                Get Demo Access
              </Button>
            </a>
            <a href="#demo">
              <Button
                size="lg"
                variant="outline"
                className="border-white text-white font-bold px-8 py-4 rounded-lg text-lg shadow-lg transition"
              >
                ▶ Watch Demo
              </Button>
            </a>
          </div>
          <div className="flex flex-wrap gap-3 justify-center text-green-400 text-xs font-medium mb-8">
            <span>✅ No credit card required</span>
            <span>✅ Setup in under 60 seconds</span>
            <span>✅ Cancel anytime</span>
          </div>
          <div className="flex flex-wrap gap-8 justify-center mt-8">
            <div className="flex flex-col items-center">
              <span className="text-3xl md:text-4xl font-extrabold text-purple-400">
                $847K
              </span>
              <span className="text-xs text-neutral-400 mt-1">
                Revenue Protected (Beta)
              </span>
            </div>
            <div className="flex flex-col items-center">
              <span className="text-3xl md:text-4xl font-extrabold text-green-400">
                312%
              </span>
              <span className="text-xs text-neutral-400 mt-1">
                Avg Lead Increase
              </span>
            </div>
            <div className="flex flex-col items-center">
              <span className="text-3xl md:text-4xl font-extrabold text-blue-400">
                47
              </span>
              <span className="text-xs text-neutral-400 mt-1">
                Beta Spots Remaining
              </span>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default ProductsPage;
