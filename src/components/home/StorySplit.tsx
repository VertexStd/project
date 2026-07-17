"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { EditorialMedia } from "@/components/ui/EditorialMedia";
import { Reveal } from "@/components/ui/Reveal";

/** Full-bleed brand-story split with a parallax image reveal. */
export function StorySplit() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const imgY = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);
  const clip = useTransform(
    scrollYProgress,
    [0, 0.4],
    ["inset(12% 12% 12% 12%)", "inset(0% 0% 0% 0%)"],
  );

  return (
    <div ref={ref} className="grid items-center gap-12 lg:grid-cols-2">
      <motion.div
        style={{ clipPath: clip }}
        className="relative aspect-[4/5] overflow-hidden rounded-lg"
      >
        <motion.div style={{ y: imgY }} className="h-[116%] w-full">
          <EditorialMedia
            seed="atelier-story"
            motif="jar"
            className="h-full w-full"
            label="Formulated in our Paris atelier"
          />
        </motion.div>
      </motion.div>

      <div>
        <Reveal>
          <span className="eyebrow">The House</span>
          <h2 className="font-display text-espresso mt-5 text-4xl leading-tight md:text-5xl">
            Where science meets the art of beauty.
          </h2>
          <p className="text-taupe mt-6 max-w-lg text-base leading-relaxed">
            Every LUMIÈRE formula is developed with dermatologists and refined
            by makeup artists — proven in the lab, perfected on skin. We believe
            luxury should be effective, inclusive, and kind to the planet.
          </p>
          <ul className="mt-8 grid grid-cols-2 gap-x-6 gap-y-4">
            {[
              "Clinically validated",
              "Recyclable & refillable",
              "Inclusive shade science",
              "Fragrance-free options",
            ].map((point) => (
              <li
                key={point}
                className="text-cocoa flex items-center gap-3 text-sm"
              >
                <span className="gradient-gold h-1.5 w-1.5 rounded-full" />
                {point}
              </li>
            ))}
          </ul>
          <div className="mt-10">
            <Button href="/shop" variant="secondary">
              Discover the philosophy
            </Button>
          </div>
        </Reveal>
      </div>
    </div>
  );
}
