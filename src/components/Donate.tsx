"use client";

import { motion } from "framer-motion";
import DonatePageClient from "./DonatePageClient";

export default function Donate() {
  return (
    <section id="donate" className="py-20 sm:py-28 lg:py-36 bg-[var(--warm-white)]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <DonatePageClient />
        </motion.div>
      </div>
    </section>
  );
}
