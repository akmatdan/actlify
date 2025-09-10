import React from "react";
import Link from "next/link";
import Image from "next/image"; // Assuming usage of next/image for logo
import { Button } from "@/components/ui/button";

// Define footer link data with updated hrefs
const footerLinks = [
  // {
  //   title: "Product",
  //   links: [
  //     { name: "Features", href: "/website/products" }, // Assuming /features maps to /products
  //     { name: "How it Works", href: "/website/documentation" }, // Assuming How it Works maps to /documentation
  //     { name: "Pricing", href: "/website/pricing" },
  //     { name: "Security", href: "/website/security" }, // Updated link
  //   ],
  // },
  {
    title: "Resources",
    links: [
      // { name: "Documentation", href: "/website/documentation" },
      { name: "Support", href: "/website/support" }, // Assuming /support exists under /website
      { name: "Terms", href: "/website/terms" },
      { name: "Privacy", href: "/website/privacy" },
    ],
  },
  // {
  //   title: "Company",
  //   links: [
  //     // { name: "Blog", href: "/website/blog" }, // Assuming /blog exists under /website
  //     // { name: "Careers", href: "/website/careers" }, // Assuming /careers exists under /website
  //   ],
  // },
  {
    title: "Connect",
    links: [
      { name: "Contact Us", href: "/website/contact-sales" }, // Corrected path
      { name: "About Us", href: "/website/about" }, // Assuming /about exists under /website
    ],
  },
];

const Footer = () => {
  return (
    <footer className="bg-black text-white py-20 w-full relative overflow-hidden border-t border-white/10">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/95 to-transparent"></div>

      <div className="max-w-7xl mx-auto px-6 sm:px-8 md:px-12 lg:px-16 xl:px-20 relative z-10">
        <div className="flex flex-col lg:flex-row lg:justify-between lg:items-start gap-16">
          {/* Left: Logo and tagline */}
          <div className="flex-1 max-w-md">
            <div className="flex items-center gap-4 mb-6">
              <div>
                <div className="text-2xl font-bold tracking-tight">
                  Actlify.
                </div>
                <div className="text-purple-300 font-medium text-sm">
                  Senior automation partner
                </div>
              </div>
            </div>
            <p className="text-white/60 text-base leading-relaxed">
              The AI growth partner for fast-moving B2B companies.
            </p>
          </div>

          {/* Right: Links */}
          <div className="flex flex-col sm:flex-row gap-12 lg:gap-16">
            {footerLinks.map((column) => (
              <div key={column.title}>
                <h5 className="font-semibold mb-6 text-white text-sm tracking-wide uppercase">
                  {column.title}
                </h5>
                <ul className="space-y-3">
                  {column.links.map((link) => (
                    <li key={link.name}>
                      <Link
                        href={link.href}
                        className="text-white/50 hover:text-white/80 transition-colors duration-200 text-sm"
                      >
                        {link.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom border */}
        <div className="mt-16 pt-8 border-t border-white/5">
          <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">
            <p className="text-white/40 text-sm">
              © 2025 Actlify LLC. All rights reserved.
            </p>
            <div className="flex items-center gap-6">
              <span className="text-white/40 text-sm">Built with AI</span>
              <div className="w-1 h-1 bg-purple-400 rounded-full"></div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
