"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import type { Product } from "@/types";
import { ProductImage } from "@/components/ui/ProductImage";
import { Rating } from "@/components/ui/Rating";
import { Badge } from "@/components/ui/Badge";
import { useStore } from "@/components/providers/StoreProvider";
import { cn, formatPrice } from "@/lib/utils";

interface BestsellersGridProps {
  products: Product[];
}

/** ZERO-style bestseller grid with inline shade swatches and quick add. */
export function BestsellersGrid({ products }: BestsellersGridProps) {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {products.slice(0, 4).map((product) => (
        <BestsellerCard key={product.id} product={product} />
      ))}
    </div>
  );
}

function BestsellerCard({ product }: { product: Product }) {
  const { addToCart } = useStore();
  const [shadeId, setShadeId] = useState(product.shades?.[0]?.id);
  const activeShade = product.shades?.find((s) => s.id === shadeId);

  return (
    <motion.article
      className="group flex flex-col"
      whileHover={{ y: -4 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
    >
      <Link
        href={`/product/${product.slug}`}
        className="relative aspect-square overflow-hidden rounded-lg"
      >
        <ProductImage
          seed={product.slug}
          alt={product.name}
          category={product.category}
          className="h-full w-full transition-transform duration-700 group-hover:scale-105"
          rounded={false}
        />
        {product.bestseller && (
          <Badge tone="gold" className="absolute top-3 left-3">
            Bestseller
          </Badge>
        )}
      </Link>

      <div className="mt-4 flex flex-1 flex-col">
        <p className="text-taupe text-[0.65rem] tracking-[0.2em] uppercase">
          Loved by our community
        </p>
        <h3 className="font-display text-espresso mt-1 text-xl leading-tight">
          <Link href={`/product/${product.slug}`} className="link-underline">
            {product.name}
          </Link>
        </h3>

        <div className="mt-2">
          <Rating value={product.rating} count={product.reviewCount} size={12} />
        </div>

        <div className="mt-3 flex items-baseline gap-2">
          <span className="text-espresso font-medium">
            {formatPrice(product.price)}
          </span>
          {product.compareAtPrice && (
            <span className="text-taupe text-sm line-through">
              {formatPrice(product.compareAtPrice)}
            </span>
          )}
        </div>

        {product.shades && product.shades.length > 0 && (
          <div className="mt-4">
            <p className="text-taupe mb-2 text-[0.6rem] tracking-[0.2em] uppercase">
              Select shade
            </p>
            <div className="flex flex-wrap gap-1.5">
              {product.shades.slice(0, 8).map((shade) => (
                <button
                  key={shade.id}
                  type="button"
                  title={shade.name}
                  disabled={!shade.inStock}
                  onClick={() => setShadeId(shade.id)}
                  aria-label={`Shade ${shade.name}`}
                  aria-pressed={shadeId === shade.id}
                  className={cn(
                    "h-6 w-6 rounded-full ring-offset-2 transition-all",
                    shadeId === shade.id
                      ? "ring-espresso ring-2"
                      : "ring-line ring-1",
                    !shade.inStock && "cursor-not-allowed opacity-40",
                  )}
                  style={{ backgroundColor: shade.hex }}
                />
              ))}
            </div>
            {activeShade && (
              <p className="text-cocoa mt-2 text-xs">{activeShade.name}</p>
            )}
          </div>
        )}

        <button
          type="button"
          onClick={() =>
            addToCart({
              productId: product.id,
              shadeId,
              quantity: 1,
            })
          }
          className="bg-espresso text-cream hover:bg-cocoa mt-4 w-full rounded-full py-3 text-[0.65rem] tracking-[0.2em] uppercase transition-colors"
        >
          Add to cart
        </button>
      </div>
    </motion.article>
  );
}
