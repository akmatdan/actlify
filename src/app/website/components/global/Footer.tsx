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
    <footer className="bg-black text-white pt-12 pb-8 w-full border-t border-neutral-800">
      <div className="max-w-7xl mx-auto px-6 md:px-10 flex flex-col md:flex-row md:justify-between md:items-start gap-10">
        {/* Left: Logo and tagline */}
        <div className="flex-1 min-w-[250px] mb-8 md:mb-0">
          <div className="flex items-center gap-3 mb-2">
            <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-purple-600 text-white font-bold text-lg">
              A
            </span>
            <span className="text-xl font-bold">Actlify.io</span>
            <span className="ml-2 text-purple-300 font-semibold">
              Value Sniper AI
            </span>
          </div>
          <div className="text-neutral-300 text-sm max-w-md mt-2">
            Turn every leak into a lead.
            <br />
          </div>
        </div>

        {/* Grid for link columns */}
        <div className="grid grid-cols md:grid-cols-5 gap-8">
          {" "}
          {/* Adjusted grid for links only */}
          {footerLinks.map((column) => (
            <div key={column.title}>
              {/* Reduced margin-bottom for titles */}
              <h5 className="font-semibold mb-3 text-neutral-300">
                {column.title}
              </h5>
              <ul className="space-y-2.5">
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
