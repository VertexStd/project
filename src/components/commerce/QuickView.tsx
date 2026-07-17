"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Check, X } from "lucide-react";
import { getProductById } from "@/lib/products";
import { useUI } from "@/components/providers/UIProvider";
import { useStore } from "@/components/providers/StoreProvider";
import { ProductImage } from "@/components/ui/ProductImage";
import { ShadeSelector } from "@/components/commerce/ShadeSelector";
import { Rating } from "@/components/ui/Rating";
import { Button } from "@/components/ui/Button";
import { backdrop, scaleIn } from "@/animations/variants";
import { formatPrice } from "@/lib/utils";
import type { Shade } from "@/types";

export function QuickView() {
  const { quickViewId, closeQuickView, openCart } = useUI();
  const { addToCart } = useStore();
  const product = quickViewId ? getProductById(quickViewId) : null;
  const [shade, setShade] = useState<Shade | undefined>(undefined);
  const [added, setAdded] = useState(false);

  useEffect(() => {
    setShade(product?.shades?.[0]);
    setAdded(false);
  }, [product]);

  function handleAdd() {
    if (!product) return;
    addToCart({ productId: product.id, shadeId: shade?.id, quantity: 1 });
    setAdded(true);
    setTimeout(() => {
      closeQuickView();
      openCart();
    }, 700);
  }

  return (
    <AnimatePresence>
      {product && (
        <div
          className="fixed inset-0 z-[210] flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={`Quick view: ${product.name}`}
        >
          <motion.div
            variants={backdrop}
            initial="hidden"
            animate="visible"
            exit="exit"
            onClick={closeQuickView}
            className="bg-espresso/40 absolute inset-0 backdrop-blur-sm"
          />
          <motion.div
            variants={scaleIn}
            initial="hidden"
            animate="visible"
            exit={{ opacity: 0, scale: 0.96 }}
            className="bg-cream shadow-lift relative grid w-full max-w-3xl gap-0 overflow-hidden rounded-lg md:grid-cols-2"
          >
            <button
              type="button"
              onClick={closeQuickView}
              aria-label="Close quick view"
              className="bg-cream/80 text-cocoa absolute top-4 right-4 z-10 flex h-9 w-9 items-center justify-center rounded-full backdrop-blur"
            >
              <X size={18} />
            </button>

            <div className="aspect-square md:aspect-auto">
              <ProductImage
                seed={product.slug}
                alt={product.name}
                category={product.category}
                className="h-full min-h-[280px] w-full"
                rounded={false}
                sizes="50vw"
              />
            </div>

            <div className="flex flex-col p-7">
              <p className="eyebrow">{product.collection}</p>
              <h2 className="font-display text-espresso mt-2 text-3xl">
                {product.name}
              </h2>
              <div className="mt-2">
                <Rating
                  value={product.rating}
                  count={product.reviewCount}
                  size={13}
                />
              </div>
              <p className="text-taupe mt-4 text-sm leading-relaxed">
                {product.description}
              </p>

              {product.shades && (
                <div className="mt-6">
                  <ShadeSelector
                    shades={product.shades}
                    selectedId={shade?.id}
                    onSelect={setShade}
                    size="sm"
                  />
                </div>
              )}

              <div className="mt-auto pt-6">
                <p className="text-espresso mb-3 text-xl font-medium">
                  {formatPrice(product.price)}
                </p>
                <Button onClick={handleAdd} variant="dark" fullWidth>
                  {added ? (
                    <>
                      <Check size={16} /> Added
                    </>
                  ) : (
                    "Add to bag"
                  )}
                </Button>
                <Link
                  href={`/product/${product.slug}`}
                  onClick={closeQuickView}
                  className="text-cocoa hover:text-espresso mt-3 flex items-center justify-center gap-1.5 text-xs tracking-[0.2em] uppercase"
                >
                  View full details <ArrowRight size={14} />
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
