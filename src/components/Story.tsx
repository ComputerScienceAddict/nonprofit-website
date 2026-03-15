"use client";

import { motion } from "framer-motion";

export default function Story() {
  return (
    <section id="story" className="py-20 sm:py-28 lg:py-36 bg-[var(--cream)]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid lg:grid-cols-5 gap-10 lg:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-3"
          >
            <div className="w-12 h-px bg-[var(--accent)] mb-8" />
            <blockquote className="font-serif text-2xl sm:text-3xl md:text-4xl font-medium leading-[1.3] tracking-tight text-[var(--foreground)]">
              &ldquo;We become in our lives what we do with our love.&rdquo;
            </blockquote>
            <div className="mt-6 sm:mt-8">
              <p className="text-sm font-medium text-[var(--foreground)]">Bob Goff</p>
              <p className="text-sm text-[var(--muted)]">Founder, Chief Balloon Inflator</p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="lg:col-span-2"
          >
            <div className="bg-[var(--warm-white)] border border-[var(--border)] p-6 sm:p-8">
              <p className="text-base text-[var(--muted)] leading-relaxed">
                Every donation and every hour given helps real families and children. Your generosity opens doors to education, safety, and hope in places where both are scarce.
              </p>
              <div className="mt-6 pt-6 border-t border-[var(--border)]">
                <p className="text-base text-[var(--muted)] leading-relaxed">
                  Thank you for being part of this work. You&rsquo;re changing lives all over the world with your love.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
