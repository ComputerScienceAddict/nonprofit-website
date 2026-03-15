"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { contact } from "@/config/content";

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="contact" className="relative py-20 sm:py-28 lg:py-36 bg-[var(--foreground)] text-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-14 lg:gap-20 items-start">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7 }}
          >
            <div className="w-12 h-px bg-[var(--accent)] mb-6" />
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.15] tracking-tight">
              Get in touch
            </h2>
            <p className="mt-5 text-base sm:text-lg text-white/60 leading-relaxed max-w-md">
              Questions about our work, partnerships, or how to get involved? We&rsquo;d love to hear from you.
            </p>
            <div className="mt-10 space-y-4">
              <a
                href={`mailto:${contact.email}`}
                className="flex items-center gap-3 text-white/70 hover:text-[var(--accent)] transition-colors duration-300 text-sm sm:text-base break-all"
              >
                <svg className="w-4 h-4 flex-shrink-0 opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                {contact.email}
              </a>
              {contact.phone && (
                <a
                  href={`tel:${contact.phone}`}
                  className="flex items-center gap-3 text-white/70 hover:text-[var(--accent)] transition-colors duration-300 text-sm sm:text-base"
                >
                  <svg className="w-4 h-4 flex-shrink-0 opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                  {contact.phone}
                </a>
              )}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            {submitted ? (
              <div className="py-16 text-center">
                <p className="font-serif text-2xl font-medium mb-2">Thank you.</p>
                <p className="text-white/50 text-sm">We&rsquo;ll be in touch soon.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6" aria-label="Contact form">
                <div>
                  <label htmlFor="name" className="block text-xs font-medium text-white/50 uppercase tracking-wider mb-2">
                    Name
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    className="w-full px-0 py-3 bg-transparent border-0 border-b border-white/15 text-white placeholder-white/25 focus:outline-none focus:border-[var(--accent)] transition-colors text-base"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-xs font-medium text-white/50 uppercase tracking-wider mb-2">
                    Email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    className="w-full px-0 py-3 bg-transparent border-0 border-b border-white/15 text-white placeholder-white/25 focus:outline-none focus:border-[var(--accent)] transition-colors text-base"
                    placeholder="you@example.com"
                  />
                </div>
                <div>
                  <label htmlFor="message" className="block text-xs font-medium text-white/50 uppercase tracking-wider mb-2">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    required
                    className="w-full px-0 py-3 bg-transparent border-0 border-b border-white/15 text-white placeholder-white/25 focus:outline-none focus:border-[var(--accent)] transition-colors resize-none text-base"
                    placeholder="How can we help?"
                  />
                </div>
                <button
                  type="submit"
                  className="mt-2 inline-flex items-center gap-2 px-7 py-3.5 bg-[var(--accent)] text-[var(--foreground)] text-sm font-medium tracking-wide hover:bg-[var(--accent-dark)] transition-colors duration-300"
                >
                  Send Message
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
