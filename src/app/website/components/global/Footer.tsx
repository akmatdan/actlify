import React from "react";
import Link from "next/link";
import Image from "next/image"; // Assuming usage of next/image for logo
import { Button } from "@/components/ui/button";

// Define footer link data with updated hrefs
const footerLinks = [
  {
    title: "Product",
    links: [
      { name: "Features", href: "/website/products" }, // Assuming /features maps to /products
      { name: "How it Works", href: "/website/documentation" }, // Assuming How it Works maps to /documentation
      { name: "Pricing", href: "/website/pricing" },
      { name: "Security", href: "/website/documentation" }, // Assuming Security maps to /documentation
    ],
  },
  {
    title: "Company",
    links: [
      { name: "About Us", href: "/website/about" }, // Assuming /about exists under /website
      { name: "Blog", href: "/website/blog" }, // Assuming /blog exists under /website
      { name: "Careers", href: "/website/careers" }, // Assuming /careers exists under /website
    ],
  },
  {
    title: "Resources",
    links: [
      { name: "Documentation", href: "/website/documentation" },
      { name: "Support", href: "/website/support" }, // Assuming /support exists under /website
      { name: "Terms", href: "/website/terms" },
      { name: "Privacy", href: "/website/privacy" },
    ],
  },
  {
    title: "Connect",
    links: [
      { name: "Contact Us", href: "/website/contact-sales" }, // Corrected path
      { name: "X (Twitter)", href: "#" }, // Placeholder for external link
      { name: "LinkedIn", href: "#" }, // Placeholder for external link
    ],
  },
];

const Footer = () => {
  return (
    <footer className="bg-black text-white pt-16 pb-8 max-w-7xl mx-auto px-10 ">
      <div>
        {/* Top Section: Tagline + Buttons */}
        <div className="flex flex-col md:flex-row justify-between items-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-6 md:mb-0 text-center md:text-left py-20 px-10">
            Stop chasing tasks. Start achieving goals.
          </h2>
          <div className="flex gap-4">
            {/* Updated Contact Sales Button Link */}
            <Link href="/website/contact-sales">
              <Button variant="secondary" size="lg" className="rounded-xl">
                Contact Sales
              </Button>
            </Link>
            <Link href="/auth/sign-up">
              <Button
                variant="default"
                size="lg"
                className="bg-white text-black hover:bg-neutral-200 rounded-xl"
              >
                Get Started
              </Button>
            </Link>
          </div>
        </div>

        <div className="border-t border-neutral-800 pt-10"></div>
        <div className="md:col-span-2 mb-8 md:mb-10">
          <Link href="/">
            <span className="text-2xl font-bold">Actlify.</span>
          </Link>
        </div>

        {/* Grid for link columns */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {" "}
          {/* Adjusted grid for links only */}
          {footerLinks.map((column) => (
            <div key={column.title}>
              <h5 className="font-semibold mb-4 text-neutral-300">
                {column.title}
              </h5>
              <ul className="space-y-3">
                {column.links.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="text-sm text-neutral-400 hover:text-white transition-colors"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Copyright */}
        <div className="mt-16 pt-8 border-t border-neutral-800 text-center text-neutral-500 text-sm">
          © {new Date().getFullYear()} Actlify, Inc. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
