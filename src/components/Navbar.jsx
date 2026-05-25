"use client";

import { useState } from "react";
import { Link, Button } from "@heroui/react";

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navLinks = [
    { label: "Browse Jobs", href: "/jobs" },
    { label: "Company", href: "/company" },
    { label: "Pricing", href: "/price" },
  ];

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-white/5 bg-[#171415] px-6 py-4">
      <header className="mx-auto flex max-w-7xl items-center justify-between">
        
        {/* LEFT SIDE: LOGO & MOBILE TRIGGER */}
        <div className="flex items-center gap-4">
          {/* Mobile Menu Button */}
          <button
            className="text-white transition-opacity hover:opacity-80 md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            <span className="sr-only">Menu</span>
            <svg
              className="h-6 w-6"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              viewBox="0 0 24 24"
            >
              {isMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>

          {/* Logo Brand Layout - FIXED: Underline completely forced off */}
          <Link 
            href="#" 
            underline="none" 
            className="flex items-center gap-2 no-underline transition-opacity hover:opacity-90"
          >
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-tr from-purple-600 to-fuchsia-500 shadow-lg">
              <span className="font-mono text-base font-black text-white no-underline">P!</span>
            </div>
            <div className="flex flex-col leading-none font-sans text-white no-underline">
              <span className="text-xs font-black tracking-tight no-underline">Hire Loop</span>
              
            </div>
          </Link>
        </div>

        {/* RIGHT SIDE: DESKTOP CONSOLIDATED PILL CONTAINER */}
        <div className="hidden items-center gap-4 rounded-full border border-white/[0.06] bg-[#221c1e] py-1.5 pl-6 pr-1.5 shadow-xl md:flex">
          
          {/* Main Navigation Links - FIXED: Underlines forced off */}
          <ul className="flex items-center gap-6 list-none m-0 p-0">
            {navLinks.map((link) => (
              <li key={link.label}>
                <Link 
                  href={link.href} 
                  underline="none"
                  className="text-xs font-medium text-white/70 no-underline transition-colors hover:text-white"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          {/* Divider Line */}
          <div className="h-4 w-px bg-white/10" aria-hidden="true" />

          {/* Action Links - FIXED: Underlines forced off */}
          <div className="flex items-center gap-3">
            <Link 
              href="#" 
              underline="none"
              className="px-2 text-xs font-semibold text-purple-400 no-underline transition-colors hover:text-purple-300"
            >
              Sign In
            </Link>
            
            <Button
              as={Link}
              href="#"
              underline="none"
              size="sm"
              radius="full"
              className="bg-[#fff1f2] text-xs font-bold text-[#1d1416] no-underline transition-transform hover:scale-[1.02] active:scale-[0.98]"
            >
              Get Started
            </Button>
          </div>

        </div>
      </header>

      {/* MOBILE DRAWER MENU */}
      {isMenuOpen && (
        <div className="mt-4 border-t border-white/5 bg-[#171415] md:hidden">
          <ul className="flex flex-col gap-2 py-4 list-none m-0 p-0">
            {navLinks.map((link) => (
              <li key={link.label}>
                <Link 
                  href={link.href} 
                  underline="none"
                  className="block rounded-lg px-4 py-2.5 text-sm font-medium text-white/70 no-underline hover:bg-white/5 hover:text-white"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {link.label}
                </Link>
              </li>
            ))}
            <li className="my-2 border-t border-white/10" aria-hidden="true" />
            <li>
              <Link 
                href="#" 
                underline="none"
                className="block px-4 py-2 text-sm font-medium text-purple-400 no-underline"
                onClick={() => setIsMenuOpen(false)}
              >
                Sign In
              </Link>
            </li>
            <li className="px-4 pt-2">
              <Button
                as={Link}
                href="#"
                underline="none"
                radius="xl"
                className="w-full bg-[#fff1f2] font-bold text-[#1d1416] no-underline"
                onClick={() => setIsMenuOpen(false)}
              >
                Get Started
              </Button>
            </li>
          </ul>
        </div>
      )}
    </nav>
  );
}
