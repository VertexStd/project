"use client";

import { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { Product } from "@/types";
import { ProductCard } from "@/components/commerce/ProductCard";

interface ProductRailProps {
  products: Product[];
  ariaLabel?: string;
}

/** Horizontally-scrollable product rail with arrow controls. */
export function ProductRail({
  products,
  ariaLabel = "Products",
}: ProductRailProps) {
  const trackRef = useRef<HTMLUListElement>(null);

  function scrollBy(direction: 1 | -1) {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({
      left: direction * (el.clientWidth * 0.8),
      behavior: "smooth",
    });
  }

  return (
    <div className="relative min-w-0 max-w-full">
      <div className="mb-4 flex justify-end gap-2">
        <button
          type="button"
          onClick={() => scrollBy(-1)}
          aria-label="Scroll left"
          className="border-line text-cocoa hover:border-espresso hover:text-espresso flex h-10 w-10 items-center justify-center rounded-full border transition-colors"
        >
          <ChevronLeft size={18} />
        </button>
        <button
          type="button"
          onClick={() => scrollBy(1)}
          aria-label="Scroll right"
          className="border-line text-cocoa hover:border-espresso hover:text-espresso flex h-10 w-10 items-center justify-center rounded-full border transition-colors"
        >
          <ChevronRight size={18} />
        </button>
      </div>
      <ul
        ref={trackRef}
        className="no-scrollbar flex max-w-full snap-x snap-mandatory gap-5 overflow-x-auto overscroll-x-contain pb-2"
        aria-label={ariaLabel}
      >
        {products.map((product) => (
          <li
            key={product.id}
            className="w-[70%] shrink-0 snap-start sm:w-[45%] md:w-[31%] lg:w-[23.5%]"
          >
            <ProductCard product={product} />
          </li>
        ))}
      </ul>
    </div>
  );
}
