"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Quote } from "lucide-react";
import { Rating } from "@/components/ui/Rating";

const QUOTES = [
  {
    body: "The Luminous Silk foundation genuinely looks like my skin, only better. I've worn it every day for a year — nothing else compares.",
    author: "Vogue Beauty Editor",
    rating: 5,
  },
  {
    body: "Midnight Renewal transformed my texture in a month. It's the rare retinal that my sensitive skin actually tolerates.",
    author: "Dr. Elise M., Dermatologist",
    rating: 5,
  },
  {
    body: "Finding my exact shade online used to be impossible. The AI Shade Finder nailed it on the first try — confidence score and all.",
    author: "Amara T., verified client",
    rating: 5,
  },
];

export function Testimonials() {
  const [index, setIndex] = useState(0);
  const active = QUOTES[index];

  return (
    <div className="mx-auto max-w-3xl text-center">
      <Quote size={40} className="mx-auto text-gold" strokeWidth={1} />
      <AnimatePresence mode="wait">
        <motion.blockquote
          key={index}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -16 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="mt-8"
        >
          <p className="text-balance font-display text-3xl leading-snug text-espresso md:text-4xl">
            “{active.body}”
          </p>
          <footer className="mt-8 flex flex-col items-center gap-3">
            <Rating value={active.rating} showValue={false} size={16} />
            <cite className="text-xs uppercase not-italic tracking-[0.25em] text-taupe">
              {active.author}
            </cite>
          </footer>
        </motion.blockquote>
      </AnimatePresence>
      <div className="mt-10 flex justify-center gap-2">
        {QUOTES.map((_, i) => (
          <button
            key={i}
            type="button"
            onClick={() => setIndex(i)}
            aria-label={`View testimonial ${i + 1}`}
            aria-current={i === index}
            className={`h-1.5 rounded-full transition-all duration-500 ${
              i === index ? "w-8 bg-espresso" : "w-1.5 bg-nude"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
