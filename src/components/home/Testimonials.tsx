"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Quote } from "lucide-react";
import { Rating } from "@/components/ui/Rating";

const QUOTES = [
  {
    body: "The texture melts into skin and never settles into fine lines. It photographs beautifully and feels weightless through a full day.",
    author: "Sarah A.",
    rating: 5,
  },
  {
    body: "It's really a wonderful product — the best foundation I have ever used. My skin looks healthier, not just covered.",
    author: "Fozia S.",
    rating: 5,
  },
  {
    body: "A friend recommended LUMIÈRE and it was my best decision. The base covers beautifully and looks completely natural.",
    author: "Khadija S.",
    rating: 5,
  },
  {
    body: "I love every product, especially the liner and mascara — smooth on the eyes, no stretching, no hard lashes. Just amazing.",
    author: "Bushra I.",
    rating: 5,
  },
  {
    body: "Absolutely love the formula. It is the best I've applied, leaving all the high-end brands far behind. Kudos to the house.",
    author: "Minahil N.",
    rating: 5,
  },
];

export function Testimonials() {
  const [index, setIndex] = useState(0);
  const active = QUOTES[index];

  return (
    <div className="mx-auto max-w-3xl text-center">
      <Quote size={40} className="text-gold mx-auto" strokeWidth={1} />
      <AnimatePresence mode="wait">
        <motion.blockquote
          key={index}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -16 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="mt-8"
        >
          <p className="font-display text-espresso text-2xl leading-snug text-balance md:text-3xl">
            &ldquo;{active.body}&rdquo;
          </p>
          <footer className="mt-8 flex flex-col items-center gap-3">
            <Rating value={active.rating} showValue={false} size={16} />
            <cite className="text-taupe text-xs tracking-[0.25em] uppercase not-italic">
              — {active.author}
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
              i === index ? "bg-espresso w-8" : "bg-nude w-1.5"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
