"use client";

import { Check } from "lucide-react";
import type { Shade } from "@/types";
import { cn } from "@/lib/utils";

interface ShadeSelectorProps {
  shades: Shade[];
  selectedId?: string;
  onSelect: (shade: Shade) => void;
  size?: "sm" | "md";
}

/** Accessible swatch grid for choosing a product shade. */
export function ShadeSelector({
  shades,
  selectedId,
  onSelect,
  size = "md",
}: ShadeSelectorProps) {
  const selected = shades.find((s) => s.id === selectedId);
  const dim = size === "sm" ? "h-7 w-7" : "h-9 w-9";

  return (
    <div>
      <div className="flex items-center justify-between">
        <span className="text-[0.7rem] uppercase tracking-[0.2em] text-cocoa">
          Shade{selected ? `: ${selected.name}` : ""}
        </span>
        <span className="text-[0.7rem] text-taupe">{shades.length} shades</span>
      </div>
      <div
        className="mt-3 flex flex-wrap gap-2"
        role="radiogroup"
        aria-label="Select a shade"
      >
        {shades.map((shade) => {
          const active = shade.id === selectedId;
          return (
            <button
              key={shade.id}
              type="button"
              role="radio"
              aria-checked={active}
              aria-label={`${shade.name}${shade.inStock ? "" : " (out of stock)"}`}
              disabled={!shade.inStock}
              onClick={() => onSelect(shade)}
              className={cn(
                "relative rounded-full ring-offset-2 ring-offset-cream transition-all",
                dim,
                active ? "ring-2 ring-espresso" : "ring-1 ring-line hover:ring-cocoa",
                !shade.inStock && "cursor-not-allowed opacity-40",
              )}
              style={{ background: shade.hex }}
            >
              {active && (
                <Check
                  size={14}
                  className="absolute inset-0 m-auto text-cream mix-blend-difference"
                />
              )}
              {!shade.inStock && (
                <span className="absolute inset-0 m-auto h-px w-full rotate-45 bg-espresso/50" />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
