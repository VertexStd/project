"use client";

import Link from "next/link";
import { Check, Minus, X } from "lucide-react";
import { useStore } from "@/components/providers/StoreProvider";
import { getProductById } from "@/lib/products";
import { EditorialMedia, motifForCategory } from "@/components/ui/EditorialMedia";
import { Rating } from "@/components/ui/Rating";
import { Button } from "@/components/ui/Button";
import { formatPrice } from "@/lib/utils";

const ROWS: { label: string; render: (p: NonNullable<ReturnType<typeof getProductById>>) => React.ReactNode }[] = [
  { label: "Price", render: (p) => formatPrice(p.price) },
  { label: "Rating", render: (p) => <Rating value={p.rating} count={p.reviewCount} size={12} /> },
  { label: "Collection", render: (p) => p.collection },
  { label: "Finish", render: (p) => (p.finish ? <span className="capitalize">{p.finish}</span> : <Minus size={14} className="mx-auto text-taupe" />) },
  { label: "Coverage", render: (p) => (p.coverage ? <span className="capitalize">{p.coverage}</span> : <Minus size={14} className="mx-auto text-taupe" />) },
  { label: "Shades", render: (p) => (p.shades ? `${p.shades.length}` : <Minus size={14} className="mx-auto text-taupe" />) },
  { label: "Best for", render: (p) => <span className="capitalize">{p.suitableFor.slice(0, 3).join(", ")}</span> },
  {
    label: "Vegan",
    render: (p) =>
      p.badges.some((b) => b.toLowerCase().includes("vegan")) ? (
        <Check size={16} className="mx-auto text-success" />
      ) : (
        <Minus size={14} className="mx-auto text-taupe" />
      ),
  },
];

export function CompareView() {
  const { compare, toggleCompare, addToCart, hydrated } = useStore();
  const products = compare
    .map((id) => getProductById(id))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  return (
    <div className="container-lux pb-24 pt-36">
      <div className="border-b border-line pb-8">
        <span className="eyebrow">Side by side</span>
        <h1 className="mt-4 font-display text-5xl text-espresso md:text-6xl">Compare</h1>
        <p className="mt-3 text-taupe">Up to four products, compared at a glance.</p>
      </div>

      {!hydrated ? null : products.length === 0 ? (
        <div className="flex min-h-[40vh] flex-col items-center justify-center gap-5 text-center">
          <p className="font-display text-3xl text-espresso">Nothing to compare yet</p>
          <p className="max-w-sm text-taupe">Add products to compare from any product page.</p>
          <Button href="/shop" variant="dark">Browse products</Button>
        </div>
      ) : (
        <div className="mt-10 overflow-x-auto">
          <table className="w-full min-w-[640px] border-collapse">
            <thead>
              <tr>
                <th className="w-32" />
                {products.map((p) => (
                  <th key={p.id} className="p-3 align-top">
                    <div className="relative">
                      <button
                        type="button"
                        onClick={() => toggleCompare(p.id)}
                        aria-label={`Remove ${p.name}`}
                        className="absolute right-1 top-1 z-10 flex h-7 w-7 items-center justify-center rounded-full bg-cream/90 text-cocoa"
                      >
                        <X size={14} />
                      </button>
                      <Link href={`/product/${p.slug}`} className="block aspect-[4/5] overflow-hidden rounded-lg">
                        <EditorialMedia seed={p.slug} motif={motifForCategory(p.category)} className="h-full w-full" rounded={false} />
                      </Link>
                      <p className="mt-3 font-display text-lg leading-tight text-espresso">{p.name}</p>
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {ROWS.map((row) => (
                <tr key={row.label} className="border-t border-line">
                  <th scope="row" className="p-3 text-left text-[0.7rem] uppercase tracking-[0.15em] text-taupe">
                    {row.label}
                  </th>
                  {products.map((p) => (
                    <td key={p.id} className="p-3 text-center text-sm text-cocoa">
                      <div className="flex justify-center">{row.render(p)}</div>
                    </td>
                  ))}
                </tr>
              ))}
              <tr className="border-t border-line">
                <th scope="row" />
                {products.map((p) => (
                  <td key={p.id} className="p-3">
                    <Button
                      onClick={() => addToCart({ productId: p.id, shadeId: p.shades?.[0]?.id, quantity: 1 })}
                      variant="dark"
                      size="sm"
                      fullWidth
                    >
                      Add to bag
                    </Button>
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
