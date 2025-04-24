import React from "react";
import Link from "next/link";
import Image from "next/image"; // Assuming usage of next/image for logo
import { Button } from "@/components/ui/button";

// Define footer link data
const footerLinks = [
  {
    title: "Product",
    links: [
      { name: "Features", href: "/products" },
      { name: "How it Works", href: "/documentation" },
      { name: "Pricing", href: "/pricing" },
      { name: "Security", href: "/documentation/security" },
      // Add more product links...
    ],
  },
  {
    title: "Company",
    links: [
      { name: "About Us", href: "/about" },
      { name: "Blog", href: "/blog" },
      { name: "Careers", href: "/careers" },
      // Add more company links...
    ],
  },
  {
    title: "Resources",
    links: [
      { name: "Documentation", href: "/documentation" },
      { name: "Support", href: "/support" },
      { name: "Terms", href: "/terms" },
      { name: "Privacy", href: "/privacy" },
    ],
  },
  {
    title: "Connect",
    links: [
      { name: "Contact Us", href: "/contact" },
      { name: "X (Twitter)", href: "/x" },
      { name: "LinkedIn", href: "/linkedin" },
      // Add more social/connect links...
    ],
  },
];

const Footer = () => {
  return (
    <footer className="bg-black text-white pt-16 pb-8 max-w-7xl mx-auto px-4">
      <div>
        {/* Top Section: Tagline + Buttons */}
        <div className="flex flex-col md:flex-row justify-between items-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-6 md:mb-0 text-center md:text-left py-20 px-10">
            Stop chasing tasks. Start achieving goals.
          </h2>
          <div className="flex gap-4">
            <Link href="/contact-sales">
              <Button variant="secondary" size="lg" className="rounded-xl">
                {/* Assuming secondary is dark */}
                Contact Sales
              </Button>
            </Link>
            <Link href="/auth/sign-up">
              <Button
                variant="default"
                size="lg"
                className="bg-white text-black hover:bg-neutral-200 rounded-xl"
              >
                {/* Default is light */}
                Get Started
              </Button>
            </Link>
          </div>
        </div>

        <div className="border-t border-neutral-800 pt-10"></div>

        {/* Bottom Section: Logo + Links */}
        <div className="grid grid-cols-1 md:grid-cols-6 gap-8">
          {/* Logo Column */}
          <div className="md:col-span-2 mb-8 md:mb-0">
            <Link href="/">
              {/* Replace with your actual Logo component or Image */}
              <span className="text-2xl font-bold">Actlify.</span>
              {/* Example using next/image: 
              <Image src="/logo.svg" alt="Actlify Logo" width={120} height={30} /> 
              */}
            </Link>
          </div>

          {/* Link Columns */}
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

        {/* Copyright (optional) */}
        <div className="mt-16 pt-8 border-t border-neutral-800 text-center text-neutral-500 text-sm">
          © {new Date().getFullYear()} Actlify, Inc. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
