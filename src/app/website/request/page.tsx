"use client";
import React, { useState } from "react";
import Navbar from "../components/global/navbar";
import Footer from "../components/global/Footer";

export default function RequestBetaPage() {
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");
  const [form, setForm] = useState({
    name: "",
    email: "",
    company: "",
    message: "",
  });

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    if (!form.name || !form.email) {
      setError("Name and email are required.");
      return;
    }
    // Simulate submission (replace with real API call)
    setTimeout(() => setSubmitted(true), 1000);
  }

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-black flex flex-col items-center justify-center px-4 py-16">
        <div className="w-full max-w-lg bg-neutral-900 border border-neutral-800 rounded-2xl shadow-2xl p-8">
          <h1 className="text-3xl md:text-4xl font-extrabold text-center text-gradient bg-gradient-to-b from-purple-200 to-purple-600 bg-clip-text text-transparent mb-4">
            Request Beta Access
          </h1>
          <p className="text-neutral-300 text-center mb-8 text-lg">
            Be among the first to experience our platform. Apply for exclusive
            beta access and secure a lifetime deal.
          </p>
          {submitted ? (
            <div className="text-green-400 text-center text-lg font-semibold py-8">
              Thank you! Your request has been received.
              <br />
              We'll be in touch soon.
            </div>
          ) : (
            <form className="flex flex-col gap-5" onSubmit={handleSubmit}>
              <div>
                <label
                  className="block text-neutral-200 mb-1 font-medium"
                  htmlFor="name"
                >
                  Name *
                </label>
                <input
                  className="w-full px-4 py-2 rounded-lg bg-neutral-800 border border-neutral-700 text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
                  type="text"
                  id="name"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  required
                />
              </div>
              <div>
                <label
                  className="block text-neutral-200 mb-1 font-medium"
                  htmlFor="email"
                >
                  Email *
                </label>
                <input
                  className="w-full px-4 py-2 rounded-lg bg-neutral-800 border border-neutral-700 text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
                  type="email"
                  id="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  required
                />
              </div>
              <div>
                <label
                  className="block text-neutral-200 mb-1 font-medium"
                  htmlFor="company"
                >
                  Company / Project (optional)
                </label>
                <input
                  className="w-full px-4 py-2 rounded-lg bg-neutral-800 border border-neutral-700 text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
                  type="text"
                  id="company"
                  name="company"
                  value={form.company}
                  onChange={handleChange}
                />
              </div>
              <div>
                <label
                  className="block text-neutral-200 mb-1 font-medium"
                  htmlFor="message"
                >
                  Why do you want beta access?
                </label>
                <textarea
                  className="w-full px-4 py-2 rounded-lg bg-neutral-800 border border-neutral-700 text-white focus:outline-none focus:ring-2 focus:ring-purple-500 min-h-[80px]"
                  id="message"
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  rows={3}
                />
              </div>
              {error && (
                <div className="text-red-400 text-sm text-center">{error}</div>
              )}
              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-gradient-to-r from-purple-700 to-purple-500 text-white font-bold text-lg shadow-md hover:scale-105 transition-transform duration-200 mt-2"
              >
                Request Beta Access
              </button>
            </form>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
