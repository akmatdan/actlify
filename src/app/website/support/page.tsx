import React from "react";
import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"; // Assuming shadcn Card is available
import { Mail, BookOpen } from "lucide-react"; // Icons
import Navbar from "@/app/website/components/global/navbar"; // Corrected casing
import Footer from "@/app/website/components/global/Footer"; // Import Footer

const SupportPage = () => {
  // Placeholder FAQ data
  const faqs = [
    {
      question: "How do I get started with Actlify?",
      answer:
        "Getting started is easy! Sign up for a free account, and invite Actlify to your meetings. Check out our <a href='/docs/getting-started' class='text-blue-400 hover:underline'>Getting Started Guide</a> for more details.",
    },
    {
      question: "How does the AI task extraction work?",
      answer:
        "Our AI analyzes meeting transcripts to identify potential action items, decisions, and key topics discussed. It then suggests these items for your review and addition to your workspace.",
    },
    {
      question: "What integrations are available?",
      answer:
        "We are currently working on it, more platforms integrations coming soon. Task management integrations are also planned.",
    },
    {
      question: "How is my data secured?",
      answer:
        "We prioritize data security. All meeting data is encrypted in transit and at rest. We adhere to strict privacy policies. You can find more details in our <a href='/privacy' class='text-blue-400 hover:underline'>Privacy Policy</a>.",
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

            {/* Contact Section */}
            <section className="mb-12">
              <h2 className="text-2xl font-semibold mb-4 text-center">
                Contact Us
              </h2>
              <p className="text-neutral-400 text-center mb-6">
                Have a question not answered here? Reach out to our support
                team.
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
                      <p
                        className="text-neutral-300"
                        dangerouslySetInnerHTML={{ __html: faq.answer }}
                      ></p>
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
                <Link href="/docs" legacyBehavior>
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
