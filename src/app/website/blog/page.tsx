import React from "react";
import Navbar from "@/app/website/components/global/navbar";
import Footer from "@/app/website/components/global/Footer";
import Link from "next/link";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";

// Placeholder blog post data
const blogPosts = [
  {
    id: 1,
    title: "The True Cost of Inefficient Meetings",
    date: "October 26, 2023",
    excerpt:
      "Beyond wasted hours, disorganized meetings impact morale, delay decisions, and hinder progress. Let's break down the hidden costs...",
    slug: "/blog/cost-of-inefficient-meetings", // Example slug
  },
  {
    id: 2,
    title: "How AI is Revolutionizing Meeting Follow-up",
    date: "November 5, 2023",
    excerpt:
      "Explore how artificial intelligence can automatically capture action items, summarize key points, and ensure accountability after your calls.",
    slug: "/blog/ai-meeting-follow-up",
  },
  {
    id: 3,
    title: "5 Tips for More Actionable Meeting Agendas",
    date: "November 18, 2023",
    excerpt:
      "Set your meetings up for success before they even start. Learn how to craft agendas that drive focus and lead to clear outcomes.",
    slug: "/blog/actionable-agendas",
  },
];

const BlogPage = () => {
  return (
    <div className="flex flex-col min-h-screen bg-black text-white pt-20">
      <Navbar />
      <main className="flex-grow container mx-auto px-4 py-12">
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-center mb-12">
          Actlify Insights & Automation Blog
        </h1>
        <p className="text-lg text-neutral-400 text-center max-w-2xl mx-auto mb-10">
          Actionable strategies, automation wins, and B2B growth insights from
          the Actlify team. Learn how leading companies use AI to scale faster
          and smarter.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {blogPosts.map((post) => (
            <Card
              key={post.id}
              className="bg-neutral-900 border-neutral-800 text-white flex flex-col overflow-hidden hover:border-neutral-700 transition-colors"
            >
              <CardHeader>
                <CardTitle className="text-xl hover:text-blue-400 transition-colors">
                  <Link href={post.slug}>{post.title}</Link>
                </CardTitle>
                <CardDescription className="text-neutral-500 pt-1">
                  {post.date}
                </CardDescription>
              </CardHeader>
              <CardContent className="flex-grow">
                <p className="text-neutral-300">{post.excerpt}</p>
              </CardContent>
              <div className="p-6 pt-0 mt-auto">
                <Link href={post.slug} legacyBehavior>
                  <a className="text-blue-400 hover:underline">Read More →</a>
                </Link>
              </div>
            </Card>
          ))}
        </div>
        {/* TODO: Add pagination if needed */}
      </main>
      <Footer />
    </div>
  );
};

export default BlogPage;
