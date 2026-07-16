"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import type { Product } from "@/types";
import { EditorialMedia, motifForCategory } from "@/components/ui/EditorialMedia";
import { Button } from "@/components/ui/Button";
import { useStore } from "@/components/providers/StoreProvider";
import { formatPrice } from "@/lib/utils";

/** "Complete the ritual" bundle with selectable add-ons. */
export function FrequentlyBought({
  main,
  extras,
}: {
  main: Product;
  extras: Product[];
}) {
  const { addToCart } = useStore();
  const items = [main, ...extras.slice(0, 2)];
  const [selected, setSelected] = useState<Record<string, boolean>>(
    Object.fromEntries(items.map((p) => [p.id, true])),
  );

  const chosen = items.filter((p) => selected[p.id]);
  const total = chosen.reduce((sum, p) => sum + p.price, 0);

  function addAll() {
    chosen.forEach((p) =>
      addToCart({ productId: p.id, shadeId: p.shades?.[0]?.id, quantity: 1 }),
    );
  }

  return (
    <div className="rounded-lg border border-line bg-cream p-6 md:p-8">
      <div className="flex flex-wrap items-center gap-4">
        {items.map((product, i) => (
          <div key={product.id} className="flex items-center gap-4">
            <label className="group relative cursor-pointer">
              <input
                type="checkbox"
                checked={selected[product.id] ?? false}
                onChange={(e) =>
                  setSelected((prev) => ({ ...prev, [product.id]: e.target.checked }))
                }
                className="peer sr-only"
              />
              <div className="h-24 w-20 overflow-hidden rounded-md ring-2 ring-transparent transition-all peer-checked:ring-espresso">
                <EditorialMedia
                  seed={product.slug}
                  motif={motifForCategory(product.category)}
                  className="h-full w-full"
                  rounded={false}
                />
              </div>
              <span className="absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full border border-line bg-cream text-espresso peer-checked:gradient-gold">
                <Plus size={12} />
              </span>
            </label>
            {i < items.length - 1 && <Plus size={16} className="text-taupe" />}
          </div>
        ))}
      </div>

      <ul className="mt-6 space-y-2">
        {items.map((product) => (
          <li key={product.id} className="flex items-center justify-between text-sm">
            <span className="flex items-center gap-2 text-cocoa">
              <span
                className={`h-2 w-2 rounded-full ${selected[product.id] ? "bg-gold" : "bg-nude"}`}
              />
              {product.name}
            </span>
            <span className="text-espresso">{formatPrice(product.price)}</span>
          </li>
        ))}
      </ul>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-6">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-taupe">Total for {chosen.length}</p>
          <p className="font-display text-3xl text-espresso">{formatPrice(total)}</p>
        </div>
        <Button onClick={addAll} variant="dark" disabled={chosen.length === 0}>
          Add {chosen.length} to bag
        </Button>
      </div>
    </div>
  );
}
