"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { site } from "@/config/content";
import { images } from "@/config/images";

export default function Hero() {
  return (
    <section className="relative min-h-[100dvh] flex items-end pb-16 sm:pb-24 sm:items-center overflow-hidden bg-[var(--cream)]">
      <div className="absolute inset-0">
        <Image
          src={images.hero}
          alt=""
          fill
          className="object-cover"
          priority
          sizes="100vw"
        />
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-[var(--cream)] via-[var(--cream)]/80 to-[var(--cream)]/40 sm:bg-gradient-to-r sm:from-[var(--cream)] sm:via-[var(--cream)]/85 sm:to-transparent" />

      <div className="relative z-10 w-full max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 pt-32 sm:pt-0">
        <div className="max-w-2xl">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="w-12 h-px bg-[var(--accent)] mb-8"
          />

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="font-serif text-5xl sm:text-6xl md:text-7xl lg:text-[5.5rem] font-medium leading-[1.05] tracking-tight text-[var(--foreground)]"
          >
            Love in
            <br />
            Action.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.6 }}
            className="mt-6 sm:mt-8 text-base sm:text-lg text-[var(--muted)] max-w-lg leading-relaxed"
          >
            {site.missionShort}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="mt-8 sm:mt-10 flex flex-wrap gap-4"
          >
            <Link
              href="/donate"
              className="inline-flex items-center gap-2 px-7 py-3.5 bg-[var(--primary)] text-white text-sm font-medium tracking-wide hover:bg-[var(--primary-light)] transition-colors duration-300"
            >
              Donate
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
            </Link>
            <Link
              href="/mission"
              className="inline-flex items-center gap-2 px-7 py-3.5 text-[var(--foreground)] text-sm font-medium tracking-wide border border-[var(--foreground)]/20 hover:border-[var(--foreground)]/50 transition-colors duration-300"
            >
              Discover More
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
