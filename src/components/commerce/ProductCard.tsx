"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Eye, Heart, Plus } from "lucide-react";
import type { Product } from "@/types";
import { ProductImage } from "@/components/ui/ProductImage";
import { Rating } from "@/components/ui/Rating";
import { Badge } from "@/components/ui/Badge";
import { useStore } from "@/components/providers/StoreProvider";
import { useUI } from "@/components/providers/UIProvider";
import { cn, formatPrice } from "@/lib/utils";

interface ProductCardProps {
  product: Product;
  priority?: boolean;
  className?: string;
}

export function ProductCard({ product, priority, className }: ProductCardProps) {
  const { toggleWishlist, isWishlisted, addToCart } = useStore();
  const { openQuickView } = useUI();
  const wishlisted = isWishlisted(product.id);

  const flag = product.isNew
    ? { label: "New", tone: "new" as const }
    : product.bestseller
      ? { label: "Bestseller", tone: "gold" as const }
      : product.limited
        ? { label: "Limited", tone: "dark" as const }
        : null;

  return (
    <motion.article
      className={cn("group relative flex flex-col", className)}
      whileHover="hover"
      initial="rest"
      animate="rest"
    >
      <div className="bg-sand relative aspect-[4/5] overflow-hidden rounded-lg">
        <Link href={`/product/${product.slug}`} aria-label={product.name}>
          <motion.div
            variants={{ rest: { scale: 1 }, hover: { scale: 1.04 } }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="h-full w-full"
          >
            <ProductImage
              seed={product.slug}
              alt={product.name}
              category={product.category}
              className="h-full w-full"
              rounded={false}
              priority={priority}
            />
          </motion.div>
        </Link>

        {/* Flags */}
        <div className="pointer-events-none absolute top-3 left-3 flex flex-col gap-2">
          {flag && <Badge tone={flag.tone}>{flag.label}</Badge>}
          {product.compareAtPrice && <Badge tone="outline">Sale</Badge>}
        </div>

        {/* Wishlist */}
        <button
          type="button"
          onClick={() => toggleWishlist(product.id)}
          aria-label={wishlisted ? "Remove from wishlist" : "Add to wishlist"}
          aria-pressed={wishlisted}
          className="bg-cream/80 text-cocoa hover:text-rose absolute top-3 right-3 flex h-9 w-9 items-center justify-center rounded-full backdrop-blur transition-colors"
        >
          <Heart
            size={16}
            fill={wishlisted ? "currentColor" : "none"}
            className={cn(wishlisted && "text-rose")}
          />
        </button>

        {/* Hover actions */}
        <motion.div
          variants={{
            rest: { y: 12, opacity: 0 },
            hover: { y: 0, opacity: 1 },
          }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-x-3 bottom-3 flex gap-2"
        >
          <button
            type="button"
            onClick={() => openQuickView(product.id)}
            className="bg-cream/90 text-espresso hover:bg-cream flex h-10 flex-1 items-center justify-center gap-1.5 rounded-full text-[0.65rem] tracking-[0.15em] uppercase backdrop-blur transition-colors"
          >
            <Eye size={14} /> Quick view
          </button>
          <button
            type="button"
            onClick={() =>
              addToCart({
                productId: product.id,
                shadeId: product.shades?.[0]?.id,
                quantity: 1,
              })
            }
            aria-label={`Add ${product.name} to bag`}
            className="bg-espresso text-cream hover:bg-cocoa flex h-10 w-10 items-center justify-center rounded-full transition-colors"
          >
            <Plus size={16} />
          </button>
        </motion.div>
      </div>

      {/* Details */}
      <div className="mt-4 flex flex-1 flex-col">
        <p className="text-gold text-[0.65rem] tracking-[0.2em] uppercase">
          {product.collection}
        </p>
        <h3 className="font-display text-espresso mt-1.5 text-xl leading-tight">
          <Link href={`/product/${product.slug}`} className="link-underline">
            {product.name}
          </Link>
        </h3>
        <p className="text-taupe mt-1 line-clamp-1 text-sm">
          {product.subtitle}
        </p>
        <div className="mt-2">
          <Rating
            value={product.rating}
            count={product.reviewCount}
            size={12}
          />
        </div>
        <div className="mt-3 flex items-center gap-2">
          <span className="text-espresso text-sm font-medium">
            {formatPrice(product.price)}
          </span>
          {product.compareAtPrice && (
            <span className="text-taupe text-sm line-through">
              {formatPrice(product.compareAtPrice)}
            </span>
          )}
          {product.shades && (
            <span className="text-taupe ml-auto text-[0.65rem] tracking-[0.15em] uppercase">
              {product.shades.length} shades
            </span>
          )}
        </div>
      </div>
    </motion.article>
  );
}
