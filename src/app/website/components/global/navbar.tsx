"use client";

import Link from "next/link";
import React, { useState } from "react";
import { MenuIcon, X } from "lucide-react";
import { UserButton, useUser } from "@clerk/nextjs";
import { usePathname, useRouter } from "next/navigation";

type Props = {};

const Navbar = (props: Props) => {
  const { user } = useUser();
  const pathname = usePathname();
  const router = useRouter();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
    setIsMobileMenuOpen(false);
  };

  const handleNavigation = (sectionId: string) => {
    // If we're on the homepage, scroll to section
    if (pathname === "/website" || pathname === "/") {
      scrollToSection(sectionId);
    } else {
      // Otherwise, navigate to homepage with hash
      router.push(`/website#${sectionId}`);
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <header className="fixed right-0 left-0 top-0 py-3 sm:py-4 px-6 sm:px-8 md:px-12 lg:px-16 xl:px-20 bg-black/10 backdrop-blur-lg z-[100] flex items-center  justify-between">
      <Link href="/">
        <aside className="flex items-center gap-[2px]">
          <p className="text-lg sm:text-xl md:text-2xl font-bold text-black">
            ACTLIFY.
          </p>
        </aside>
      </Link>

      {/* Desktop Navigation */}
      <nav className="absolute left-[50%] top-[50%] transform translate-x-[-50%] translate-y-[-50%] hidden lg:block">
        <ul className="flex items-center gap-6 xl:gap-8 list-none">
          <li>
            <button
              onClick={() => handleNavigation("about")}
              className="text-black hover:text-black/70 transition-colors font-medium text-sm xl:text-base"
            >
              About
            </button>
          </li>
          <li>
            <button
              onClick={() => handleNavigation("case-studies")}
              className="text-black hover:text-black/70 transition-colors font-medium text-sm xl:text-base"
            >
              Our Process
            </button>
          </li>

          <li>
            <button
              onClick={() => handleNavigation("services")}
              className="text-black hover:text-black/70 transition-colors font-medium text-sm xl:text-base"
            >
              Services
            </button>
          </li>
          <li>
            <button
              onClick={() => handleNavigation("contact")}
              className="text-black hover:text-black/70 transition-colors font-medium text-sm xl:text-base"
            >
              Contact
            </button>
          </li>
        </ul>
      </nav>

      {/* Right side - CTA Button and Mobile Menu */}
      <aside className="flex items-center gap-2 sm:gap-4">
        <Link
          href="https://cal.com/actlify/30min"
          target="_blank"
          rel="noopener noreferrer"
          className="group relative inline-flex h-8 sm:h-9 md:h-10 lg:h-11 overflow-hidden rounded-full p-[2px] focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-offset-2 focus:ring-offset-black transition-all duration-300 hover:scale-105"
        >
          <span className="absolute inset-[-1000%] animate-[spin_3s_linear_infinite] bg-[conic-gradient(from_90deg_at_50%_50%,#3B82F6_0%,#1E40AF_25%,#3B82F6_50%,#1E40AF_75%,#3B82F6_100%)]" />
          <span className="inline-flex h-full w-full cursor-pointer items-center justify-center gap-1 sm:gap-2 rounded-full bg-gray-100 px-3 sm:px-4 lg:px-6 py-1.5 sm:py-2 text-xs sm:text-sm font-semibold text-black backdrop-blur-xl transition-all duration-300 ">
            Let's talk
            <svg
              width="12"
              height="12"
              className="sm:w-4 sm:h-4 lg:w-4 lg:h-4 group-hover:translate-x-1 transition-transform duration-300"
              viewBox="0 0 16 16"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M6 12L10 8L6 4"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
        </Link>

        {user ? <UserButton afterSignOutUrl="/" /> : null}

        {/* Mobile Menu Button */}
        <button
          onClick={toggleMobileMenu}
          className="lg:hidden p-2 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-white rounded-md"
          aria-label="Toggle menu"
        >
          {isMobileMenuOpen ? (
            <X size={20} className="text-white" />
          ) : (
            <MenuIcon size={20} className="text-white" />
          )}
        </button>
      </aside>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden absolute top-full left-0 right-0 bg-black/95 backdrop-blur-lg border-t border-white/10">
          <ul className="flex flex-col items-center gap-6 list-none p-6">
            <li>
              <button
                onClick={() => handleNavigation("about")}
                className="text-white hover:text-white/70 transition-colors text-lg font-medium"
              >
                About
              </button>
            </li>
            <li>
              <button
                onClick={() => handleNavigation("case-studies")}
                className="text-white hover:text-white/70 transition-colors text-lg font-medium"
              >
                How we work
              </button>
            </li>

            <li>
              <button
                onClick={() => handleNavigation("services")}
                className="text-white hover:text-white/70 transition-colors text-lg font-medium"
              >
                Services
              </button>
            </li>
            <li>
              <button
                onClick={() => handleNavigation("contact")}
                className="text-white hover:text-white/70 transition-colors text-lg font-medium"
              >
                Contact
              </button>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
};

export default Navbar;
