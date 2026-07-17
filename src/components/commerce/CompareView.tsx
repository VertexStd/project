"use client";

import Link from "next/link";
import { Check, Minus, X } from "lucide-react";
import { useStore } from "@/components/providers/StoreProvider";
import { getProductById } from "@/lib/products";
import { ProductImage } from "@/components/ui/ProductImage";
import { Rating } from "@/components/ui/Rating";
import { Button } from "@/components/ui/Button";
import { formatPrice } from "@/lib/utils";

const ROWS: {
  label: string;
  render: (
    p: NonNullable<ReturnType<typeof getProductById>>,
  ) => React.ReactNode;
}[] = [
  { label: "Price", render: (p) => formatPrice(p.price) },
  {
    label: "Rating",
    render: (p) => <Rating value={p.rating} count={p.reviewCount} size={12} />,
  },
  { label: "Collection", render: (p) => p.collection },
  {
    label: "Finish",
    render: (p) =>
      p.finish ? (
        <span className="capitalize">{p.finish}</span>
      ) : (
        <Minus size={14} className="text-taupe mx-auto" />
      ),
  },
  {
    label: "Coverage",
    render: (p) =>
      p.coverage ? (
        <span className="capitalize">{p.coverage}</span>
      ) : (
        <Minus size={14} className="text-taupe mx-auto" />
      ),
  },
  {
    label: "Shades",
    render: (p) =>
      p.shades ? (
        `${p.shades.length}`
      ) : (
        <Minus size={14} className="text-taupe mx-auto" />
      ),
  },
  {
    label: "Best for",
    render: (p) => (
      <span className="capitalize">{p.suitableFor.slice(0, 3).join(", ")}</span>
    ),
  },
  {
    label: "Vegan",
    render: (p) =>
      p.badges.some((b) => b.toLowerCase().includes("vegan")) ? (
        <Check size={16} className="text-success mx-auto" />
      ) : (
        <Minus size={14} className="text-taupe mx-auto" />
      ),
  },
];

export function CompareView() {
  const { compare, toggleCompare, addToCart, hydrated } = useStore();
  const products = compare
    .map((id) => getProductById(id))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  return (
    <div className="container-lux pt-36 pb-24">
      <div className="border-line border-b pb-8">
        <span className="eyebrow">Side by side</span>
        <h1 className="font-display text-espresso mt-4 text-5xl md:text-6xl">
          Compare
        </h1>
        <p className="text-taupe mt-3">
          Up to four products, compared at a glance.
        </p>
      </div>

      {!hydrated ? null : products.length === 0 ? (
        <div className="flex min-h-[40vh] flex-col items-center justify-center gap-5 text-center">
          <p className="font-display text-espresso text-3xl">
            Nothing to compare yet
          </p>
          <p className="text-taupe max-w-sm">
            Add products to compare from any product page.
          </p>
          <Button href="/shop" variant="dark">
            Browse products
          </Button>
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
                        className="bg-cream/90 text-cocoa absolute top-1 right-1 z-10 flex h-7 w-7 items-center justify-center rounded-full"
                      >
                        <X size={14} />
                      </button>
                      <Link
                        href={`/product/${p.slug}`}
                        className="block aspect-[4/5] overflow-hidden rounded-lg"
                      >
                        <ProductImage
                          seed={p.slug}
                          alt={p.name}
                          className="h-full w-full"
                          rounded={false}
                        />
                      </Link>
                      <p className="font-display text-espresso mt-3 text-lg leading-tight">
                        {p.name}
                      </p>
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {ROWS.map((row) => (
                <tr key={row.label} className="border-line border-t">
                  <th
                    scope="row"
                    className="text-taupe p-3 text-left text-[0.7rem] tracking-[0.15em] uppercase"
                  >
                    {row.label}
                  </th>
                  {products.map((p) => (
                    <td
                      key={p.id}
                      className="text-cocoa p-3 text-center text-sm"
                    >
                      <div className="flex justify-center">{row.render(p)}</div>
                    </td>
                  ))}
                </tr>
              ))}
              <tr className="border-line border-t">
                <th scope="row" />
                {products.map((p) => (
                  <td key={p.id} className="p-3">
                    <Button
                      onClick={() =>
                        addToCart({
                          productId: p.id,
                          shadeId: p.shades?.[0]?.id,
                          quantity: 1,
                        })
                      }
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
