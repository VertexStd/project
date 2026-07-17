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
        <span className="text-cocoa text-[0.7rem] tracking-[0.2em] uppercase">
          Shade{selected ? `: ${selected.name}` : ""}
        </span>
        <span className="text-taupe text-[0.7rem]">{shades.length} shades</span>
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
                "ring-offset-cream relative rounded-full ring-offset-2 transition-all",
                dim,
                active
                  ? "ring-espresso ring-2"
                  : "ring-line hover:ring-cocoa ring-1",
                !shade.inStock && "cursor-not-allowed opacity-40",
              )}
              style={{ background: shade.hex }}
            >
              {active && (
                <Check
                  size={14}
                  className="text-cream absolute inset-0 m-auto mix-blend-difference"
                />
              )}
              {!shade.inStock && (
                <span className="bg-espresso/50 absolute inset-0 m-auto h-px w-full rotate-45" />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
