"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, useMotionValue, useSpring } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { TextReveal } from "@/components/ui/TextReveal";
import { EditorialMedia } from "@/components/ui/EditorialMedia";
import { useUI } from "@/components/providers/UIProvider";

export function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { openAssistant } = useUI();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  // Mouse parallax for the floating product.
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 60, damping: 20 });
  const sy = useSpring(my, { stiffness: 60, damping: 20 });

  function onMouseMove(e: React.MouseEvent) {
    const rect = e.currentTarget.getBoundingClientRect();
    mx.set(((e.clientX - rect.left) / rect.width - 0.5) * 40);
    my.set(((e.clientY - rect.top) / rect.height - 0.5) * 40);
  }

  return (
    <section
      ref={ref}
      onMouseMove={onMouseMove}
      className="relative flex min-h-[100svh] items-center overflow-hidden pt-24"
      aria-label="Introduction"
    >
      {/* Soft gradient wash background */}
      <div className="absolute inset-0 -z-10 animate-gradient bg-[linear-gradient(120deg,#f7f3ee_0%,#efe7dc_35%,#e8cdc4_70%,#e7d9c4_100%)]" />
      <div className="absolute inset-0 -z-10 bg-grain opacity-50" />

      <div className="container-lux grid items-center gap-12 lg:grid-cols-12">
        <motion.div style={{ y, opacity }} className="lg:col-span-6">
          <motion.span
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 2.2, duration: 0.8 }}
            className="eyebrow"
          >
            The 2026 Complexion Edit
          </motion.span>

          <TextReveal
            as="h1"
            text="Beauty, illuminated."
            delay={2.3}
            className="mt-5 font-display text-6xl leading-[0.95] text-espresso sm:text-7xl md:text-8xl"
          />

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 2.9, duration: 0.8 }}
            className="mt-6 max-w-md text-lg leading-relaxed text-cocoa"
          >
            Clinically-proven skincare and couture color, guided by your own
            intelligent beauty concierge. Discover your perfect shade in seconds.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 3.1, duration: 0.8 }}
            className="mt-9 flex flex-wrap items-center gap-3"
          >
            <Button href="/shop" variant="dark" size="lg">
              Shop the edit <ArrowRight size={16} />
            </Button>
            <Button onClick={() => openAssistant("Find my foundation shade")} variant="secondary" size="lg">
              <Sparkles size={16} /> Ask the advisor
            </Button>
          </motion.div>

          <motion.dl
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 3.4, duration: 1 }}
            className="mt-12 flex gap-10"
          >
            {[
              ["24", "shade range"],
              ["4.8★", "avg. rating"],
              ["100%", "cruelty-free"],
            ].map(([stat, label]) => (
              <div key={label}>
                <dt className="font-display text-3xl text-espresso">{stat}</dt>
                <dd className="mt-1 text-xs uppercase tracking-[0.2em] text-taupe">
                  {label}
                </dd>
              </div>
            ))}
          </motion.dl>
        </motion.div>

        {/* Floating hero product */}
        <div className="relative lg:col-span-6">
          <motion.div
            style={{ x: sx, y: sy }}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 2.4, duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
            className="relative mx-auto aspect-[4/5] w-full max-w-md"
          >
            <div className="animate-floaty h-full w-full">
              <EditorialMedia
                seed="hero-campaign"
                motif="dropper"
                className="h-full w-full shadow-lift"
                label="Midnight Renewal — the overnight ritual"
              />
            </div>
            {/* Floating pill accents */}
            <motion.div
              className="absolute -left-4 top-10 rounded-full bg-cream px-4 py-2 text-xs shadow-soft"
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            >
              ✦ Clinically proven
            </motion.div>
            <motion.div
              className="absolute -right-2 bottom-16 rounded-full bg-espresso px-4 py-2 text-xs text-cream shadow-soft"
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            >
              89% smoother in 4 weeks
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 3.6, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <div className="flex flex-col items-center gap-2 text-taupe">
          <span className="text-[0.6rem] uppercase tracking-[0.3em]">Scroll</span>
          <motion.span
            className="h-10 w-px bg-taupe/50"
            animate={{ scaleY: [0.3, 1, 0.3], originY: 0 }}
            transition={{ duration: 2, repeat: Infinity }}
          />
        </div>
      </motion.div>
    </section>
  );
}
