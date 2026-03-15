"use client";

import Link from "next/link";
import { site } from "@/config/content";

export default function Footer() {
  return (
    <footer className="py-8 sm:py-10 bg-[var(--foreground)] border-t border-white/8 safe-area-pb">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <p className="text-xs text-white/30">
            © {new Date().getFullYear()} {site.name}
          </p>
          <div className="flex gap-6">
            <Link href="/mission" className="text-xs text-white/30 hover:text-white/60 transition-colors">Mission</Link>
            <Link href="/programs" className="text-xs text-white/30 hover:text-white/60 transition-colors">Programs</Link>
            <Link href="/contact" className="text-xs text-white/30 hover:text-white/60 transition-colors">Contact</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
