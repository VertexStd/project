"use client";

import { motion } from "framer-motion";
import { EASE_LUX } from "@/animations/variants";
import { cn } from "@/lib/utils";

interface TextRevealProps {
  text: string;
  className?: string;
  delay?: number;
  as?: "h1" | "h2" | "h3" | "p" | "span";
}

/**
 * Word-by-word masked text reveal for editorial headlines. Each word rises
 * from behind an invisible mask on mount, staggered for a cinematic feel.
 */
export function TextReveal({
  text,
  className,
  delay = 0,
  as = "h2",
}: TextRevealProps) {
  const words = text.split(" ");
  const Tag = motion[as];

  return (
    <Tag
      className={cn(className)}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.5 }}
      aria-label={text}
    >
      {words.map((word, i) => (
        <span
          key={`${word}-${i}`}
          className="inline-block overflow-hidden align-bottom"
          aria-hidden
        >
          <motion.span
            className="inline-block"
            variants={{
              hidden: { y: "115%" },
              visible: {
                y: "0%",
                transition: {
                  duration: 0.85,
                  ease: EASE_LUX,
                  delay: delay + i * 0.07,
                },
              },
            }}
          >
            {word}
            {i < words.length - 1 ? "\u00A0" : ""}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}
