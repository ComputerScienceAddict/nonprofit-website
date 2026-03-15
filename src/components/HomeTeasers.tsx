"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { images } from "@/config/images";
import ImageWithFallback from "./ImageWithFallback";

const teasers = [
  {
    title: "Our Mission",
    description: "Who we are and why we do this work—human rights, care for the vulnerable, and education in conflict zones.",
    href: "/mission",
    image: images.homeMission,
  },
  {
    title: "Where We Work",
    description: "Programs across Uganda, India, Nepal, Somalia, Mexico, and the USA. Schools, safe houses, refugee support, and more.",
    href: "/programs",
    image: images.homePrograms,
  },
  {
    title: "Our Story",
    description: "We become in our lives what we do with our love. The people and the heart behind the work.",
    href: "/story",
    image: images.homeStory,
  },
];

export default function HomeTeasers() {
  return (
    <section className="py-24 sm:py-32 lg:py-40 bg-[var(--warm-white)]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10 sm:gap-12">
          {teasers.map((teaser, i) => (
            <motion.article
              key={teaser.href}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
            >
              <Link href={teaser.href} className="group block">
                <div className="relative aspect-[4/3] overflow-hidden bg-[var(--cream)] mb-6 rounded-sm">
                  <ImageWithFallback
                    src={teaser.image}
                    alt=""
                    fill
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                </div>
                <h2 className="font-serif text-xl sm:text-2xl font-medium text-[var(--foreground)] mb-3 group-hover:text-[var(--primary)] transition-colors duration-300">
                  {teaser.title}
                </h2>
                <p className="text-[15px] text-[var(--muted)] leading-relaxed mb-5">
                  {teaser.description}
                </p>
                <span className="text-xs font-medium tracking-[0.2em] uppercase text-[var(--primary)] opacity-90 group-hover:opacity-100 transition-opacity">
                  Learn more
                </span>
              </Link>
            </motion.article>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-20 sm:mt-24 pt-16 border-t border-[var(--border)] text-center"
        >
          <p className="text-[15px] text-[var(--muted)] mb-6">
            Your generosity changes lives. Join us.
          </p>
          <Link
            href="/donate"
            className="inline-flex items-center gap-2 px-7 py-3.5 bg-[var(--primary)] text-white text-sm font-medium tracking-wide hover:bg-[var(--primary-light)] transition-colors duration-300"
          >
            Donate
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
