import React from "react";
import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"; // Assuming shadcn Card is available
import { Mail, BookOpen } from "lucide-react"; // Icons
import Navbar from "@/app/website/components/global/navbar"; // Corrected casing
import Footer from "@/app/website/components/global/Footer"; // Import Footer

const SupportPage = () => {
  // Updated FAQ data for agency focus
  const faqs = [
    {
      question: "How do I get started with Actlify?",
      answer:
        "Book a strategy call with our team to discuss your automation goals. We'll design a custom plan and start building your growth systems right away.",
    },
    {
      question: "What types of automation do you build?",
      answer:
        "We specialize in AI-powered lead generation, project management, hiring systems, sales administration, and custom B2B automations. If you can describe the workflow, we can automate it.",
    },
    {
      question: "How does ongoing support work?",
      answer:
        "All agency clients get unlimited requests and ongoing support from a senior automation team. We handle maintenance, updates, and new automations as your business grows.",
    },
    {
      question: "Is there a long-term contract?",
      answer:
        "No. All Actlify agency partnerships are month-to-month. Cancel anytime if you're not seeing results.",
    },
  ];

  return (
    <div className="flex flex-col min-h-screen bg-black text-white pt-20">
      <Navbar /> {/* Add Navbar */}
      <main className="flex-grow">
        {" "}
        {/* Wrap content in main */}
        <div className="py-12 px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-center mb-12">
              Support Center
            </h1>
            <p className="text-lg text-neutral-400 text-center mb-10">
              Need help with your automation systems or want to request a new
              workflow? Our team is here to support your B2B growth every step
              of the way.
            </p>

            {/* Contact Section */}
            <section className="mb-12">
              <h2 className="text-2xl font-semibold mb-4 text-center">
                Contact Us
              </h2>
              <p className="text-neutral-400 text-center mb-6">
                Have a question not answered here? Reach out to our automation
                support team.
              </p>
              <div className="flex justify-center">
                <a
                  href="mailto:support@actlify.com" // Placeholder email
                  className="inline-flex items-center gap-2 px-6 py-3 bg-neutral-800 border border-neutral-700 rounded-lg text-white hover:bg-neutral-700 transition-colors"
                >
                  <Mail size={18} />
                  <span>support@actlify.com</span>
                </a>
              </div>
            </section>

            {/* FAQ Section */}
            <section className="mb-12">
              <h2 className="text-2xl font-semibold mb-6 text-center">
                Frequently Asked Questions
              </h2>
              <div className="space-y-4">
                {faqs.map((faq, index) => (
                  <Card
                    key={index}
                    className="bg-neutral-900 border-neutral-800 text-white"
                  >
                    <CardHeader>
                      <CardTitle className="text-lg">{faq.question}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-neutral-300">{faq.answer}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </section>

            {/* Resources Section */}
            <section>
              <h2 className="text-2xl font-semibold mb-4 text-center">
                Other Resources
              </h2>
              <div className="flex justify-center">
                <Link href="/website/documentation" legacyBehavior>
                  <a className="inline-flex items-center gap-2 px-6 py-3 bg-neutral-800 border border-neutral-700 rounded-lg text-white hover:bg-neutral-700 transition-colors">
                    <BookOpen size={18} />
                    <span>View Documentation</span>
                  </a>
                </Link>
              </div>
            </section>
          </div>
        </div>
      </main>
      <Footer /> {/* Add Footer */}
    </div>
  );
};

export default SupportPage;
