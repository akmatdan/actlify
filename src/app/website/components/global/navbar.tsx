"use client";

import Image from "next/image";
import Link from "next/link";
import React, { useState } from "react";
import { MenuIcon, X } from "lucide-react";
import { UserButton, useUser } from "@clerk/nextjs";

type Props = {};

const Navbar = (props: Props) => {
  const { user } = useUser();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <header className="fixed right-0 left-0 top-0 py-4 px-4 bg-black/40 backdrop-blur-lg z-[100] flex items-center border-b-[1px] border-neutral-900 justify-between">
      <Link href="/">
        <aside className="flex items-center gap-[2px] pl-4 md:pl-10">
          <p className="text-3xl font-bold">Actlify.</p>
        </aside>
      </Link>
      <nav className="absolute left-[50%] top-[50%] transform translate-x-[-50%] translate-y-[-50%] hidden md:block">
        <ul className="flex items-center gap-4 list-none">
          <li>
            <Link href="/website/products">Products</Link>
          </li>
          <li>
            <Link href="/website/pricing">Pricing</Link>
          </li>
          <li>
            <Link href="/website/clients">Clients</Link>
          </li>
          <li>
            <Link href="/website/resources">Resources</Link>
          </li>
          <li>
            <Link href="/website/documentation">Documentation</Link>
          </li>
          <li>
            <Link href="/website/enterprise">Enterprise</Link>
          </li>
        </ul>
      </nav>
      <aside className="flex items-center gap-4 pr-4 md:pr-10">
        <Link
          href={user ? "/dashboard" : "/auth/sign-in"}
          className="relative inline-flex h-10 overflow-hidden rounded-full p-[2px] focus:outline-none focus:ring-2 focus:ring-slate-400 focus:ring-offset-2 focus:ring-offset-slate-50"
        >
          <span className="absolute inset-[-1000%] animate-[spin_2s_linear_infinite] bg-[conic-gradient(from_90deg_at_50%_50%,#E2CBFF_0%,#393BB2_50%,#E2CBFF_100%)]" />
          <span className="inline-flex h-full w-full cursor-pointer items-center justify-center rounded-full bg-slate-950 px-3 py-1 text-sm font-medium text-white backdrop-blur-3xl">
            {user ? "Dashboard" : "Get Started"}
          </span>
        </Link>
        {user ? <UserButton afterSignOutUrl="/" /> : null}
        <button
          onClick={toggleMobileMenu}
          className="md:hidden p-2 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-white"
          aria-label="Toggle menu"
        >
          {isMobileMenuOpen ? <X size={24} /> : <MenuIcon size={24} />}
        </button>
      </aside>

      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-black">
          <ul className="flex flex-col items-center gap-4 list-none p-6">
            <li>
              <Link href="/website/products" onClick={toggleMobileMenu}>
                Products
              </Link>
            </li>
            <li>
              <Link href="/website/pricing" onClick={toggleMobileMenu}>
                Pricing
              </Link>
            </li>
            <li>
              <Link href="/website/clients" onClick={toggleMobileMenu}>
                Clients
              </Link>
            </li>
            <li>
              <Link href="/website/resources" onClick={toggleMobileMenu}>
                Resources
              </Link>
            </li>
            <li>
              <Link href="/website/documentation" onClick={toggleMobileMenu}>
                Documentation
              </Link>
            </li>
            <li>
              <Link href="/website/enterprise" onClick={toggleMobileMenu}>
                Enterprise
              </Link>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
};

export default Navbar;
