"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { site } from "@/config/content";

const navLinks = [
  { href: "/mission", label: "Mission" },
  { href: "/programs", label: "Programs" },
  { href: "/story", label: "Story" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled || mobileOpen
          ? "bg-[var(--cream)]/95 backdrop-blur-md shadow-[0_1px_0_var(--border)]"
          : "bg-transparent"
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-12 py-4 sm:py-5">
        <Link
          href="/"
          className="font-serif text-xl tracking-tight text-[var(--foreground)] min-h-[44px] flex items-center"
        >
          {site.name}
        </Link>

        <div className="hidden md:flex items-center gap-10">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-[13px] font-medium tracking-wide uppercase text-[var(--muted)] hover:text-[var(--foreground)] transition-colors duration-300"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/donate"
            className="px-5 py-2 text-[13px] font-medium tracking-wide uppercase bg-[var(--primary)] text-white hover:bg-[var(--primary-light)] transition-colors duration-300"
          >
            Donate
          </Link>
        </div>

        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="md:hidden min-w-[44px] min-h-[44px] flex items-center justify-center text-[var(--foreground)] touch-manipulation"
          aria-label="Toggle menu"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
            {mobileOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 8h16M4 16h16" />
            )}
          </svg>
        </button>
      </nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-[var(--cream)] border-t border-[var(--border)] overflow-hidden"
          >
            <div className="px-5 py-6 space-y-1 safe-area-pb">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="block py-3 text-[var(--foreground)] text-base font-medium touch-manipulation"
                >
                  {link.label}
                </Link>
              ))}
              <Link
                href="/donate"
                onClick={() => setMobileOpen(false)}
                className="block w-full mt-3 py-3.5 text-center bg-[var(--primary)] text-white text-sm font-medium tracking-wide uppercase touch-manipulation"
              >
                Donate
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
