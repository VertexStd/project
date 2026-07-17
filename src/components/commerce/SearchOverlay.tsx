"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Search, X } from "lucide-react";
import { PRODUCTS } from "@/lib/products";
import { ProductImage } from "@/components/ui/ProductImage";
import { useUI } from "@/components/providers/UIProvider";
import { backdrop } from "@/animations/variants";
import { formatPrice } from "@/lib/utils";

const TRENDING = ["Foundation", "Retinal", "Red lipstick", "Gift sets", "Glow"];

export function SearchOverlay() {
  const { overlay, close } = useUI();
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const open = overlay === "search";

  useEffect(() => {
    if (open) {
      setQuery("");
      const t = setTimeout(() => inputRef.current?.focus(), 120);
      return () => clearTimeout(t);
    }
  }, [open]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return PRODUCTS.filter((p) =>
      [p.name, p.subtitle, p.collection, p.category, ...p.tags]
        .join(" ")
        .toLowerCase()
        .includes(q),
    ).slice(0, 6);
  }, [query]);

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-[200]"
          role="dialog"
          aria-modal="true"
          aria-label="Search"
        >
          <motion.div
            variants={backdrop}
            initial="hidden"
            animate="visible"
            exit="exit"
            onClick={close}
            className="bg-espresso/40 absolute inset-0 backdrop-blur-sm"
          />
          <motion.div
            initial={{ y: -30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -30, opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="bg-cream shadow-lift absolute inset-x-0 top-0"
          >
            <div className="container-lux py-6">
              <div className="border-espresso/20 flex items-center gap-4 border-b pb-4">
                <Search size={22} className="text-taupe" />
                <input
                  ref={inputRef}
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search products, ingredients, concerns…"
                  aria-label="Search"
                  className="font-display text-espresso placeholder:text-taupe w-full bg-transparent text-2xl focus:outline-none md:text-3xl"
                />
                <button type="button" onClick={close} aria-label="Close search">
                  <X size={24} />
                </button>
              </div>

              <div className="max-h-[60vh] overflow-y-auto py-6">
                {query.trim() === "" ? (
                  <div>
                    <p className="eyebrow">Trending</p>
                    <div className="mt-4 flex flex-wrap gap-3">
                      {TRENDING.map((term) => (
                        <button
                          key={term}
                          type="button"
                          onClick={() => setQuery(term)}
                          className="border-line text-cocoa hover:border-espresso hover:text-espresso rounded-full border px-4 py-2 text-sm transition-colors"
                        >
                          {term}
                        </button>
                      ))}
                    </div>
                  </div>
                ) : results.length === 0 ? (
                  <p className="text-taupe text-center">
                    No results for &ldquo;{query}&rdquo;. Try a different term.
                  </p>
                ) : (
                  <ul className="grid gap-2">
                    {results.map((product) => (
                      <li key={product.id}>
                        <Link
                          href={`/product/${product.slug}`}
                          onClick={close}
                          className="hover:bg-sand/60 flex items-center gap-4 rounded-lg p-3 transition-colors"
                        >
                          <div className="h-16 w-14 shrink-0 overflow-hidden rounded-md">
                            <ProductImage
                              seed={product.slug}
                              alt={product.name}
                              className="h-full w-full"
                              rounded={false}
                            />
                          </div>
                          <div className="flex-1">
                            <p className="font-display text-espresso text-lg">
                              {product.name}
                            </p>
                            <p className="text-taupe text-sm">
                              {product.subtitle}
                            </p>
                          </div>
                          <span className="text-espresso text-sm font-medium">
                            {formatPrice(product.price)}
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
