"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { EDITORIAL_IMAGES } from "@/lib/product-images";

/** ZERO-style full-bleed campaign hero with editorial photography. */
export function Hero() {
  return (
    <section
      className="relative flex min-h-[85svh] items-center overflow-hidden pt-24"
      aria-label="Introduction"
    >
      <Image
        src={EDITORIAL_IMAGES.hero}
        alt="Luxury beauty editorial"
        fill
        priority
        className="object-cover"
        sizes="100vw"
      />
      <div className="from-black/70 via-black/30 absolute inset-0 bg-gradient-to-r to-transparent" />
      <div className="bg-grain absolute inset-0 opacity-30" />

      <div className="container-lux relative z-10 w-full min-w-0">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.2, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-xl"
        >
          <span className="eyebrow text-cream/90">Makeup for real people</span>

          <h1 className="font-display text-cream mt-5 text-5xl leading-[0.92] min-[400px]:text-6xl sm:text-7xl md:text-8xl">
            Meet the
            <br />
            <span className="italic">Nudes</span>
          </h1>

          <p className="text-cream/80 mt-6 max-w-md text-base leading-relaxed sm:text-lg">
            Clinically-proven skincare and couture color — discover your perfect
            shade in seconds with our AI Shade Finder.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <Button href="/shop" variant="gold" size="lg">
              Shop now <ArrowRight size={16} />
            </Button>
            <Button
              href="/shade-finder"
              variant="secondary"
              size="lg"
              className="border-cream/30 text-cream hover:border-cream hover:bg-cream/10"
            >
              Find my shade
            </Button>
          </div>

          <dl className="mt-12 flex flex-wrap gap-x-8 gap-y-4 sm:gap-10">
            {[
              ["24", "shade range"],
              ["4.8★", "avg. rating"],
              ["100%", "cruelty-free"],
            ].map(([stat, label]) => (
              <div key={label} className="min-w-0">
                <dt className="font-display text-cream text-2xl sm:text-3xl">
                  {stat}
                </dt>
                <dd className="text-cream/60 mt-1 text-[0.65rem] tracking-[0.2em] uppercase sm:text-xs">
                  {label}
                </dd>
              </div>
            ))}
          </dl>
        </motion.div>
      </div>

      {/* New drop pill — ZERO-style announcement */}
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 2.8, duration: 0.7 }}
        className="absolute right-6 bottom-10 hidden md:block"
      >
        <Link
          href="/shop?filter=new"
          className="bg-cream/90 text-espresso shadow-lift hover:bg-cream flex max-w-xs flex-col rounded-lg px-6 py-5 backdrop-blur transition-colors"
        >
          <span className="text-gold text-[0.6rem] tracking-[0.3em] uppercase">
            New drop
          </span>
          <span className="font-display mt-1 text-xl">Cloud Blush Liquid</span>
          <span className="text-taupe mt-1 text-xs">
            A weightless wash of color — shop the edit →
          </span>
        </Link>
      </motion.div>
    </section>
  );
}
