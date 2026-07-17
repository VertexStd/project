"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { MoveHorizontal } from "lucide-react";
import { beforeAfterImage } from "@/lib/product-images";
import { cn } from "@/lib/utils";

interface BeforeAfterSliderProps {
  /** Product slug — reserved for future per-product portraits. */
  slug?: string;
  caption?: string;
  className?: string;
}

/**
 * Before/after slider using ONE portrait so both sides always match.
 * "Before" = natural skin (desaturated, softer).
 * "After"  = flawless finish (full colour, luminous).
 */
export function BeforeAfterSlider({
  slug,
  caption = "Drag to reveal",
  className,
}: BeforeAfterSliderProps) {
  const [pos, setPos] = useState(50);
  const ref = useRef<HTMLDivElement>(null);
  const src = beforeAfterImage(slug);

  function updateFromClientX(clientX: number) {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    const p = ((clientX - rect.left) / rect.width) * 100;
    setPos(Math.max(0, Math.min(100, p)));
  }

  return (
    <div className={className}>
      <div
        ref={ref}
        className="relative aspect-[4/3] w-full overflow-hidden rounded-lg select-none"
        onMouseMove={(e) => e.buttons === 1 && updateFromClientX(e.clientX)}
        onClick={(e) => updateFromClientX(e.clientX)}
      >
        {/* After — full colour, luminous finish */}
        <div className="absolute inset-0">
          <Image
            src={src}
            alt="After — flawless complexion"
            fill
            className="object-cover brightness-[1.04] contrast-[1.06] saturate-[1.08]"
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
          <span className="bg-cream/85 text-espresso dark:bg-espresso/85 dark:text-cream absolute right-3 bottom-3 rounded-full px-3 py-1 text-[0.6rem] tracking-wider uppercase">
            After
          </span>
        </div>

        {/* Before — same photo, natural/unfiltered look */}
        <div
          className="absolute inset-0"
          style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
        >
          <Image
            src={src}
            alt="Before — natural skin"
            fill
            className={cn(
              "object-cover",
              "saturate-[0.72] contrast-[0.92] brightness-[1.02] sepia-[0.12]",
            )}
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
          <span className="bg-espresso/80 text-cream absolute bottom-3 left-3 rounded-full px-3 py-1 text-[0.6rem] tracking-wider uppercase">
            Before
          </span>
        </div>

        {/* Handle */}
        <div
          className="bg-cream dark:bg-gold absolute inset-y-0 w-0.5"
          style={{ left: `${pos}%` }}
        >
          <motion.span
            className="bg-cream text-espresso dark:bg-espresso dark:text-cream shadow-lift absolute top-1/2 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full"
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
      <p className="text-taupe mt-3 text-center text-xs">{caption}</p>
    </div>
  );
}
