"use client";

import { motion } from "framer-motion";

const stats = [
  { number: "20+", label: "Years of service" },
  { number: "12", label: "Countries" },
  { number: "10K+", label: "Lives impacted" },
];

export default function Mission() {
  return (
    <section id="mission" className="py-20 sm:py-28 lg:py-36 bg-[var(--warm-white)]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-start">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7 }}
          >
            <div className="w-12 h-px bg-[var(--accent)] mb-6" />
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.15] tracking-tight text-[var(--foreground)]">
              Who We Are
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="space-y-5 lg:pt-2"
          >
            <p className="text-base sm:text-lg text-[var(--muted)] leading-relaxed">
              We are a nonprofit dedicated to human rights, care for the vulnerable, and education in conflict zones. Since 2002 we have worked alongside local communities to bring hope and opportunity where it is needed most.
            </p>
            <p className="text-base sm:text-lg text-[var(--muted)] leading-relaxed">
              Every program we run is built on partnership with local leaders and designed to create lasting change&mdash;from schools and safe houses to refugee support and women&rsquo;s centers.
            </p>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mt-16 sm:mt-20 pt-12 sm:pt-16 border-t border-[var(--border)]"
        >
          <div className="grid grid-cols-3 gap-6 sm:gap-12 max-w-2xl">
            {stats.map((stat) => (
              <div key={stat.label}>
                <span className="font-serif text-3xl sm:text-4xl md:text-5xl font-medium text-[var(--primary)]">
                  {stat.number}
                </span>
                <p className="mt-2 text-xs sm:text-sm text-[var(--muted)] tracking-wide uppercase">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
