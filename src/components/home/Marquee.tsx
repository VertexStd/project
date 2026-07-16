"use client";

import { motion } from "framer-motion";

const ITEMS = [
  "Cruelty-Free",
  "Dermatologist Tested",
  "Clean Ingredients",
  "Carbon-Neutral Delivery",
  "Refillable Icons",
  "Vegan Formulas",
  "24-Shade Ranges",
];

/** Continuous scrolling brand-values marquee. */
export function Marquee() {
  const row = [...ITEMS, ...ITEMS];
  return (
    <div className="overflow-hidden border-y border-line bg-espresso py-4 text-cream">
      <motion.div
        className="flex w-max gap-12 whitespace-nowrap"
        animate={{ x: ["0%", "-50%"] }}
        transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
      >
        {row.map((item, i) => (
          <span key={i} className="flex items-center gap-12 text-sm uppercase tracking-[0.3em]">
            {item}
            <span className="text-gold">✦</span>
          </span>
        ))}
      </motion.div>
    </div>
  );
}
