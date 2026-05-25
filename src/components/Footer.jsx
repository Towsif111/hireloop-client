"use client";

import React from "react";
import { Link } from "@heroui/react";
import { 
  LogoFacebook, 
  LogoLinkedin, 
  LogoGithub
} from "@gravity-ui/icons"; // Importing Gravity UI Icons

export default function Footer() {
  const footerLinks = {
    product: [
      { label: "Job discovery", href: "#" },
      { label: "Worker AI", href: "#" },
      { label: "Companies", href: "#" },
      { label: "Salary data", href: "#" },
    ],
    navigations: [
      { label: "Help center", href: "#" },
      { label: "Career library", href: "#" },
      { label: "Contact", href: "#" },
    ],
    resources: [
      { label: "Brand Guideline", href: "#" },
      { label: "Newsroom", href: "#" },
    ],
  };

  return (
    <footer className="w-full bg-[#171415] border-t border-white/5 text-white font-sans px-6 py-16 md:px-12 lg:px-24">
      <div className="mx-auto max-w-7xl">
        
        {/* TOP SECTION: BRAND & LINK COLS */}
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 pb-12">
          
          {/* BRAND COLUMN */}
          <div className="md:col-span-5 flex flex-col gap-6">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-tr from-purple-600 to-fuchsia-500 shadow-lg">
                <span className="font-mono text-base font-black text-white">P!</span>
              </div>
              <div className="flex flex-col leading-none">
                <span className="text-xl font-black tracking-tight">Hire Loop</span>
                
              </div>
            </div>
            
            <p className="max-w-sm text-sm font-light leading-relaxed text-white/50">
              The AI-native career platform. Built for people who take their work seriously.
            </p>

            {/* SOCIAL MEDIA ICONS (GRAVITY UI) */}
            <div className="flex items-center gap-3 pt-2">
              <Link
                href="#"
                underline="none"
                className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/[0.06] text-white/70 transition hover:bg-white/10 hover:text-white"
              >
                <LogoFacebook width={16} height={16} />
              </Link>
              
              {/* Custom Purple Filled Icon matching your image */}
              <Link
                href="#"
                underline="none"
                className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#5848ec] text-white transition hover:opacity-90"
              >
                <LogoGithub width={16} height={16} />
              </Link>
              
              <Link
                href="#"
                underline="none"
                className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/[0.06] text-white/70 transition hover:bg-white/10 hover:text-white"
              >
                <LogoLinkedin width={16} height={16} />
              </Link>
            </div>
          </div>

          {/* DYNAMIC NAVIGATION LINKS COLUMNS */}
          <div className="md:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8">
            {/* Product */}
            <div className="flex flex-col gap-4">
              <h3 className="text-sm font-semibold tracking-wide text-purple-400">Product</h3>
              <ul className="flex flex-col gap-3 list-none m-0 p-0">
                {footerLinks.product.map((link) => (
                  <li key={link.label}>
                    <Link href={link.href} underline="none" className="text-sm text-white/50 no-underline transition hover:text-white">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Navigations */}
            <div className="flex flex-col gap-4">
              <h3 className="text-sm font-semibold tracking-wide text-purple-400">Navigations</h3>
              <ul className="flex flex-col gap-3 list-none m-0 p-0">
                {footerLinks.navigations.map((link) => (
                  <li key={link.label}>
                    <Link href={link.href} underline="none" className="text-sm text-white/50 no-underline transition hover:text-white">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Resources */}
            <div className="flex flex-col gap-4">
              <h3 className="text-sm font-semibold tracking-wide text-purple-400">Resources</h3>
              <ul className="flex flex-col gap-3 list-none m-0 p-0">
                {footerLinks.resources.map((link) => (
                  <li key={link.label}>
                    <Link href={link.href} underline="none" className="text-sm text-white/50 no-underline transition hover:text-white">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

        </div>

        {/* BOTTOM SECTION: COPYRIGHT & LEGAL */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-white/5 pt-8 text-xs text-white/40">
          <div>
            Copyright 2024 — Hire Loop
          </div>
          <div className="flex items-center gap-4">
            <Link href="#" underline="none" className="text-xs text-white/40 no-underline hover:text-white/70">
              Terms & Policy
            </Link>
            <span>-</span>
            <Link href="#" underline="none" className="text-xs text-white/40 no-underline hover:text-white/70">
              Privacy Guideline
            </Link>
          </div>
        </div>

      </div>
    </footer>
  );
}
