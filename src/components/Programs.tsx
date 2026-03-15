"use client";

import { motion } from "framer-motion";

const programs = [
  {
    region: "Uganda",
    items: ["Restore University", "Prison Programs", "Safe Houses", "Leadership Academy"],
  },
  {
    region: "India",
    items: ["Safe House", "After School Program", "Boys & Girls Home"],
  },
  {
    region: "Nepal",
    items: ["After School Program", "Primary School", "Girls Home"],
  },
  {
    region: "Somalia",
    items: ["Safe House", "Girls Academy", "Baby Home"],
  },
  {
    region: "Mexico",
    items: ["Secondary School", "Primary School"],
  },
  {
    region: "USA",
    items: ["Refugee Support", "Single Mom Programs", "Food Programs"],
  },
];

export default function Programs() {
  return (
    <section id="programs" className="py-20 sm:py-28 lg:py-36 bg-[var(--primary)] text-white">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
          className="max-w-2xl mb-14 sm:mb-20"
        >
          <div className="w-12 h-px bg-[var(--accent)] mb-6" />
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.15] tracking-tight">
            Where We Work
          </h2>
          <p className="mt-5 text-base sm:text-lg text-white/70 leading-relaxed max-w-lg">
            Our programs span across countries and continents, each built alongside local communities to create lasting change.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-8 sm:gap-x-12 lg:gap-x-16 gap-y-10 sm:gap-y-12">
          {programs.map((program, i) => (
            <motion.div
              key={program.region}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.06 }}
            >
              <h3 className="text-lg sm:text-xl font-serif font-medium mb-3 text-[var(--accent)]">
                {program.region}
              </h3>
              <ul className="space-y-1.5">
                {program.items.map((item) => (
                  <li key={item} className="text-sm text-white/65 leading-relaxed">
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
