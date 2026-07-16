"use client";

import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { MoveHorizontal } from "lucide-react";
import type { Product } from "@/types";
import { EditorialMedia, motifForCategory } from "@/components/ui/EditorialMedia";
import { Reveal } from "@/components/ui/Reveal";

export function ProductResults({ product }: { product: Product }) {
  return (
    <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
      {product.clinicalResults && (
        <Reveal>
          <span className="eyebrow">Clinically proven</span>
          <h2 className="mt-4 font-display text-4xl text-espresso">Results you can see</h2>
          <p className="mt-3 max-w-md text-taupe">
            Independently tested in consumer and clinical trials.
          </p>
          <div className="mt-10 grid gap-8 sm:grid-cols-3">
            {product.clinicalResults.map((result) => (
              <div key={result.label}>
                <p className="font-display text-5xl text-espresso">{result.stat}</p>
                <p className="mt-2 text-sm font-medium text-cocoa">{result.label}</p>
                <p className="mt-1 text-xs text-taupe">{result.detail}</p>
              </div>
            ))}
          </div>
        </Reveal>
      )}

      <Reveal>
        <BeforeAfter product={product} />
      </Reveal>
    </div>
  );
}

function BeforeAfter({ product }: { product: Product }) {
  const [pos, setPos] = useState(50);
  const ref = useRef<HTMLDivElement>(null);

  function updateFromClientX(clientX: number) {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    const p = ((clientX - rect.left) / rect.width) * 100;
    setPos(Math.max(0, Math.min(100, p)));
  }

  return (
    <div>
      <div
        ref={ref}
        className="relative aspect-[4/3] w-full select-none overflow-hidden rounded-lg"
        onMouseMove={(e) => e.buttons === 1 && updateFromClientX(e.clientX)}
        onClick={(e) => updateFromClientX(e.clientX)}
      >
        {/* After (full) */}
        <div className="absolute inset-0">
          <EditorialMedia seed={`${product.slug}-after`} motif={motifForCategory(product.category)} className="h-full w-full" rounded={false} />
          <span className="absolute bottom-3 right-3 rounded-full bg-cream/85 px-3 py-1 text-[0.6rem] uppercase tracking-wider text-espresso">After</span>
        </div>
        {/* Before (clipped) */}
        <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
          <EditorialMedia seed={`${product.slug}-before`} motif={motifForCategory(product.category)} accent="#b7a89a" className="h-full w-full" rounded={false} />
          <span className="absolute bottom-3 left-3 rounded-full bg-espresso/80 px-3 py-1 text-[0.6rem] uppercase tracking-wider text-cream">Before</span>
        </div>
        {/* Handle */}
        <div className="absolute inset-y-0 w-0.5 bg-cream" style={{ left: `${pos}%` }}>
          <motion.span
            className="absolute top-1/2 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-cream text-espresso shadow-lift"
            whileTap={{ scale: 0.9 }}
          >
            <MoveHorizontal size={18} />
          </motion.span>
        </div>
        <input
          type="range"
          min={0}
          max={100}
          value={pos}
          onChange={(e) => setPos(Number(e.target.value))}
          aria-label="Reveal before and after"
          className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
        />
      </div>
      <p className="mt-3 text-center text-xs text-taupe">Drag to reveal · 8-week results</p>
    </div>
  );
}
