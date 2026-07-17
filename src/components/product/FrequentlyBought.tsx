"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import type { Product } from "@/types";
import { ProductImage } from "@/components/ui/ProductImage";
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
    <div className="border-line bg-cream rounded-lg border p-6 md:p-8">
      <div className="flex flex-wrap items-center gap-4">
        {items.map((product, i) => (
          <div key={product.id} className="flex items-center gap-4">
            <label className="group relative cursor-pointer">
              <input
                type="checkbox"
                checked={selected[product.id] ?? false}
                onChange={(e) =>
                  setSelected((prev) => ({
                    ...prev,
                    [product.id]: e.target.checked,
                  }))
                }
                className="peer sr-only"
              />
              <div className="peer-checked:ring-espresso h-24 w-20 overflow-hidden rounded-md ring-2 ring-transparent transition-all">
                <ProductImage
                  seed={product.slug}
                  alt={product.name}
                  className="h-full w-full"
                  rounded={false}
                />
              </div>
              <span className="border-line bg-cream text-espresso peer-checked:gradient-gold absolute -top-2 -right-2 flex h-5 w-5 items-center justify-center rounded-full border">
                <Plus size={12} />
              </span>
            </label>
            {i < items.length - 1 && <Plus size={16} className="text-taupe" />}
          </div>
        ))}
      </div>

      <ul className="mt-6 space-y-2">
        {items.map((product) => (
          <li
            key={product.id}
            className="flex items-center justify-between text-sm"
          >
            <span className="text-cocoa flex items-center gap-2">
              <span
                className={`h-2 w-2 rounded-full ${selected[product.id] ? "bg-gold" : "bg-nude"}`}
              />
              {product.name}
            </span>
            <span className="text-espresso">{formatPrice(product.price)}</span>
          </li>
        ))}
      </ul>

      <div className="border-line mt-6 flex flex-wrap items-center justify-between gap-4 border-t pt-6">
        <div>
          <p className="text-taupe text-xs tracking-[0.2em] uppercase">
            Total for {chosen.length}
          </p>
          <p className="font-display text-espresso text-3xl">
            {formatPrice(total)}
          </p>
        </div>
        <Button onClick={addAll} variant="dark" disabled={chosen.length === 0}>
          Add {chosen.length} to bag
        </Button>
      </div>
    </div>
  );
}
