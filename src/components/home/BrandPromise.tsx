"use client";

import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { EDITORIAL_IMAGES } from "@/lib/product-images";

/** ZERO-style founder / brand promise block. */
export function BrandPromise() {
  return (
    <div className="grid items-center gap-12 lg:grid-cols-2">
      <Reveal>
        <div className="relative aspect-[4/5] overflow-hidden rounded-lg">
          <Image
            src={EDITORIAL_IMAGES.brandStory}
            alt="LUMIÈRE founder"
            fill
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
        </div>
      </Reveal>

      <Reveal>
        <span className="eyebrow">The promise</span>
        <h2 className="font-display text-espresso mt-5 text-4xl leading-tight md:text-5xl">
          Reliable, efficient & high impact
        </h2>
        <p className="text-taupe mt-6 max-w-lg leading-relaxed">
          Formulated with the finest ingredients, designed to leave you with a
          flawless appearance. Every LUMIÈRE formula is developed with
          dermatologists and refined by makeup artists.
        </p>

        <blockquote className="border-gold mt-10 border-l-2 pl-6">
          <p className="font-display text-espresso text-2xl italic leading-snug">
            &ldquo;We won&apos;t sell it if we wouldn&apos;t wear it
            ourselves.&rdquo;
          </p>
          <footer className="text-taupe mt-4 text-xs tracking-[0.25em] uppercase">
            — The House of LUMIÈRE
          </footer>
        </blockquote>

        <ul className="mt-8 grid grid-cols-2 gap-x-6 gap-y-3">
          {[
            "Clinically validated",
            "Cruelty-free",
            "Inclusive shade science",
            "Fragrance-free options",
          ].map((point) => (
            <li
              key={point}
              className="text-cocoa flex items-center gap-2 text-sm"
            >
              <span className="gradient-gold h-1.5 w-1.5 rounded-full" />
              {point}
            </li>
          ))}
        </ul>

        <div className="mt-10">
          <Button href="/shop" variant="secondary">
            Learn more
          </Button>
        </div>
      </Reveal>
    </div>
  );
}
