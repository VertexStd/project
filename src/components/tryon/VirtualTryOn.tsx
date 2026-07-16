"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Camera, Download, Share2, Sparkles, Upload } from "lucide-react";
import { FaceCanvas } from "@/components/tryon/FaceCanvas";
import { Button } from "@/components/ui/Button";
import { PRODUCTS } from "@/lib/products";
import { cn } from "@/lib/utils";

type Feature = "lips" | "foundation" | "blush" | "eyeshadow" | "eyeliner";

const FEATURES: { key: Feature; label: string }[] = [
  { key: "lips", label: "Lipstick" },
  { key: "foundation", label: "Foundation" },
  { key: "blush", label: "Blush" },
  { key: "eyeshadow", label: "Eyeshadow" },
  { key: "eyeliner", label: "Eyeliner" },
];

const PALETTES: Record<Feature, { name: string; hex: string }[]> = {
  lips: [
    { name: "Bare Silk", hex: "#c98d7f" },
    { name: "Rosewood", hex: "#a85c54" },
    { name: "Terracotta", hex: "#b5573a" },
    { name: "Crimson", hex: "#9c1f2b" },
    { name: "Merlot", hex: "#6e1f2c" },
    { name: "Mauve", hex: "#8a5a63" },
  ],
  foundation: [
    { name: "Ivory", hex: "#eccdaf" },
    { name: "Vanilla", hex: "#e3bb96" },
    { name: "Sand", hex: "#d3a074" },
    { name: "Honey", hex: "#bd8452" },
    { name: "Amber", hex: "#b0743f" },
  ],
  blush: [
    { name: "Peony", hex: "#e0a0a0" },
    { name: "Apricot", hex: "#e8a071" },
    { name: "Rosewater", hex: "#d98a8f" },
    { name: "Terra", hex: "#c06a4f" },
  ],
  eyeshadow: [
    { name: "Champagne", hex: "#d9b88f" },
    { name: "Rose Gold", hex: "#c98f78" },
    { name: "Bronze", hex: "#9c6b3f" },
    { name: "Espresso", hex: "#5a3d2b" },
    { name: "Plum", hex: "#6e4a5e" },
  ],
  eyeliner: [
    { name: "Ink Black", hex: "#1c1712" },
    { name: "Espresso", hex: "#3a2418" },
    { name: "Bronze", hex: "#7d5327" },
  ],
};

const FEATURE_TO_PRODUCT: Record<Feature, string> = {
  lips: "velvet-matte-lip",
  foundation: "luminous-silk-foundation",
  blush: "cloud-blush-liquid",
  eyeshadow: "atelier-eyeshadow-palette",
  eyeliner: "precision-liquid-liner",
};

export function VirtualTryOn() {
  const [feature, setFeature] = useState<Feature>("lips");
  const [intensity, setIntensity] = useState(0.85);
  const [selected, setSelected] = useState<Record<Feature, string | undefined>>({
    lips: "#a85c54",
    foundation: undefined,
    blush: undefined,
    eyeshadow: undefined,
    eyeliner: undefined,
  });

  const activeProduct = PRODUCTS.find((p) => p.slug === FEATURE_TO_PRODUCT[feature]);

  return (
    <div className="container-lux pb-24 pt-36">
      <div className="mx-auto max-w-3xl text-center">
        <span className="eyebrow">Virtual Atelier</span>
        <h1 className="mt-4 font-display text-5xl text-espresso md:text-6xl">Virtual Try-On</h1>
        <p className="mt-4 text-taupe">
          Preview lip, cheek, and eye color live. Upload a selfie or use your
          camera to see every look on you — AR-ready.
        </p>
      </div>

      <div className="mt-14 grid gap-8 lg:grid-cols-[1fr_360px]">
        {/* Stage */}
        <div className="relative overflow-hidden rounded-lg border border-line bg-cream">
          <div className="aspect-[4/5] w-full sm:aspect-[16/11]">
            <FaceCanvas
              foundation={selected.foundation}
              lips={selected.lips}
              blush={selected.blush}
              eyeshadow={selected.eyeshadow}
              eyeliner={selected.eyeliner}
              intensity={intensity}
            />
          </div>

          {/* Live badge */}
          <span className="absolute left-4 top-4 flex items-center gap-2 rounded-full bg-espresso/85 px-3 py-1.5 text-[0.6rem] uppercase tracking-wider text-cream backdrop-blur">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-success" /> Live preview
          </span>

          {/* Source controls */}
          <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 gap-2">
            <button type="button" className="flex items-center gap-2 rounded-full bg-cream/90 px-4 py-2 text-xs text-espresso shadow-soft backdrop-blur transition-colors hover:bg-cream">
              <Upload size={14} /> Upload
            </button>
            <button type="button" className="flex items-center gap-2 rounded-full bg-cream/90 px-4 py-2 text-xs text-espresso shadow-soft backdrop-blur transition-colors hover:bg-cream">
              <Camera size={14} /> Camera
            </button>
          </div>

          {/* Save / share */}
          <div className="absolute right-4 top-4 flex gap-2">
            <button type="button" aria-label="Download look" className="flex h-9 w-9 items-center justify-center rounded-full bg-cream/90 text-cocoa backdrop-blur transition-colors hover:text-espresso">
              <Download size={16} />
            </button>
            <button type="button" aria-label="Share look" className="flex h-9 w-9 items-center justify-center rounded-full bg-cream/90 text-cocoa backdrop-blur transition-colors hover:text-espresso">
              <Share2 size={16} />
            </button>
          </div>
        </div>

        {/* Controls */}
        <div className="rounded-lg border border-line bg-cream p-6">
          {/* Feature tabs */}
          <div className="no-scrollbar flex gap-2 overflow-x-auto">
            {FEATURES.map((f) => (
              <button
                key={f.key}
                type="button"
                onClick={() => setFeature(f.key)}
                className={cn("filter-chip whitespace-nowrap", feature === f.key && "filter-chip-active")}
              >
                {f.label}
              </button>
            ))}
          </div>

          {/* Swatches */}
          <div className="mt-8">
            <div className="flex items-center justify-between">
              <p className="text-[0.7rem] uppercase tracking-[0.2em] text-cocoa">Shade</p>
              <button
                type="button"
                onClick={() => setSelected((prev) => ({ ...prev, [feature]: undefined }))}
                className="text-[0.65rem] uppercase tracking-wider text-taupe hover:text-espresso"
              >
                Clear
              </button>
            </div>
            <div className="mt-4 grid grid-cols-3 gap-3">
              {PALETTES[feature].map((shade) => {
                const active = selected[feature] === shade.hex;
                return (
                  <button
                    key={shade.hex}
                    type="button"
                    onClick={() => setSelected((prev) => ({ ...prev, [feature]: shade.hex }))}
                    className={cn(
                      "flex flex-col items-center gap-2 rounded-lg border p-3 transition-all",
                      active ? "border-espresso" : "border-line hover:border-cocoa",
                    )}
                  >
                    <span className="h-8 w-8 rounded-full ring-1 ring-black/5" style={{ background: shade.hex }} />
                    <span className="text-[0.65rem] text-cocoa">{shade.name}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Intensity */}
          <div className="mt-8">
            <div className="flex items-center justify-between text-[0.7rem] uppercase tracking-[0.2em] text-cocoa">
              <span>Intensity</span>
              <span className="text-taupe">{Math.round(intensity * 100)}%</span>
            </div>
            <input
              type="range"
              min={0.2}
              max={1}
              step={0.05}
              value={intensity}
              onChange={(e) => setIntensity(Number(e.target.value))}
              className="mt-3 w-full accent-espresso"
              aria-label="Intensity"
            />
          </div>

          {/* Linked product */}
          {activeProduct && (
            <div className="mt-8 rounded-lg bg-canvas p-4">
              <p className="text-xs uppercase tracking-wider text-taupe">Shop this</p>
              <div className="mt-2 flex items-center justify-between gap-3">
                <Link href={`/product/${activeProduct.slug}`} className="font-display text-lg text-espresso link-underline">
                  {activeProduct.name}
                </Link>
                <Button href={`/product/${activeProduct.slug}`} variant="dark" size="sm">
                  View
                </Button>
              </div>
            </div>
          )}

          <div className="mt-6 flex items-start gap-2 rounded-lg border border-gold/30 bg-gold/5 p-3 text-xs text-cocoa">
            <Sparkles size={14} className="mt-0.5 shrink-0 text-gold" />
            <p>Full AR face-tracking connects here — the interface is production-ready.</p>
          </div>
        </div>
      </div>

      {/* Preset looks */}
      <div className="mt-16">
        <p className="eyebrow">Curated looks</p>
        <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {[
            { name: "Soft Glam", lips: "#a85c54", blush: "#d98a8f", eyeshadow: "#c98f78", eyeliner: "#3a2418", foundation: "#e3bb96" },
            { name: "Bold Classic", lips: "#9c1f2b", blush: "#c06a4f", eyeshadow: "#9c6b3f", eyeliner: "#1c1712", foundation: "#d3a074" },
            { name: "Fresh Nude", lips: "#c98d7f", blush: "#e0a0a0", eyeshadow: "#d9b88f", foundation: "#eccdaf" },
            { name: "Sultry Plum", lips: "#6e1f2c", blush: "#c06a4f", eyeshadow: "#6e4a5e", eyeliner: "#1c1712", foundation: "#bd8452" },
          ].map((look) => (
            <motion.button
              key={look.name}
              whileHover={{ y: -4 }}
              type="button"
              onClick={() =>
                setSelected({
                  lips: look.lips,
                  blush: look.blush,
                  eyeshadow: look.eyeshadow,
                  eyeliner: look.eyeliner,
                  foundation: look.foundation,
                })
              }
              className="overflow-hidden rounded-lg border border-line bg-cream text-left"
            >
              <div className="aspect-square">
                <FaceCanvas {...look} intensity={0.9} />
              </div>
              <p className="px-4 py-3 font-display text-lg text-espresso">{look.name}</p>
            </motion.button>
          ))}
        </div>
      </div>
    </div>
  );
}
