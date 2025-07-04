import React from "react";
import Link from "next/link";

export default function BetaAccessPage() {
  return (
    <main className="flex flex-col items-center justify-center min-h-screen from-[#18101e] to-black px-4 py-12">
      <h1 className="text-4xl md:text-5xl font-bold text-center mb-4 text-white">
        Stop Giving Away Your <br />
        <span className="text-purple-400">Million-Dollar Ideas</span>
        <br />
        For Free
      </h1>
      <p className="text-lg text-neutral-300 text-center mb-8 max-w-2xl">
        Every day you wait is money walking out the door.
        <br />
        Join the smart creators who are turning their content into conversion
        machines.
      </p>
      <div className="flex flex-col md:flex-row gap-4 mb-10 w-full max-w-2xl justify-center">
        <div className="flex-1 flex items-center justify-center bg-neutral-900 rounded-xl p-4 gap-2 min-w-[220px]">
          <svg
            width="24"
            height="24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            className="text-purple-400"
          >
            <path d="M12 2l7 4v6c0 5.25-3.5 10-7 12-3.5-2-7-6.75-7-12V6l7-4z" />
          </svg>
          <span className="text-white font-medium">Protect Your IP</span>
        </div>
        <div className="flex-1 flex items-center justify-center bg-neutral-900 rounded-xl p-4 gap-2 min-w-[220px]">
          <svg
            width="24"
            height="24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            className="text-yellow-400"
          >
            <path d="M13 2v8h8" />
            <path d="M13 14v8" />
            <path d="M13 14l-8 8" />
          </svg>
          <span className="text-white font-medium">Generate More Leads</span>
        </div>
        <div className="flex-1 flex items-center justify-center bg-neutral-900 rounded-xl p-4 gap-2 min-w-[220px]">
          <svg
            width="24"
            height="24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            className="text-green-400"
          >
            <path d="M3 17l6-6 4 4 8-8" />
          </svg>
          <span className="text-white font-medium">Increase Revenue</span>
        </div>
      </div>
      <div className="w-full max-w-2xl bg-neutral-950/80 border border-purple-700 rounded-2xl p-8 mb-8">
        <h2 className="text-2xl font-bold text-white mb-6 text-center">
          What You Get With Beta Access:
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-white text-base">
          <ul className="space-y-3 list-disc list-inside text-purple-300">
            <li>Unlimited video processing</li>
            <li>Custom redaction styles</li>
            <li>Priority support</li>
            <li>Advanced leak detection AI</li>
            <li>Lead capture integrations</li>
            <li>Lifetime beta pricing</li>
          </ul>
        </div>
      </div>
      <Link href="/auth/sign-up" className="w-full max-w-xs">
        <button className="w-full py-4 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-bold text-lg shadow-lg transition mb-4">
          Get Beta Access Now →
        </button>
      </Link>
      <div className="flex flex-col md:flex-row items-center justify-center gap-4 text-sm text-neutral-400 mt-2">
        <span className="flex items-center gap-1">
          <span className="text-yellow-400">⚡</span> Fast, personalized
          onboarding
        </span>
        <span className="flex items-center gap-1">
          <span className="text-yellow-400">🔒</span> 100% risk-free — no credit
          card needed
        </span>
        <span className="flex items-center gap-1">
          <span className="text-yellow-400">🚀</span> Leave anytime, no
          questions asked
        </span>
      </div>
    </main>
  );
}
