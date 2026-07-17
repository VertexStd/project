"use client";

import { Heart } from "lucide-react";
import { useStore } from "@/components/providers/StoreProvider";
import { getProductById } from "@/lib/products";
import { ProductCard } from "@/components/commerce/ProductCard";
import { Button } from "@/components/ui/Button";

export function WishlistView() {
  const { wishlist, hydrated } = useStore();
  const products = wishlist
    .map((id) => getProductById(id))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  return (
    <div className="container-lux pt-36 pb-24">
      <div className="border-line border-b pb-8">
        <span className="eyebrow">Saved for later</span>
        <h1 className="font-display text-espresso mt-4 text-5xl md:text-6xl">
          Your Wishlist
        </h1>
        <p className="text-taupe mt-3">
          {products.length} saved {products.length === 1 ? "piece" : "pieces"}
        </p>
      </div>

      {!hydrated ? null : products.length === 0 ? (
        <div className="flex min-h-[40vh] flex-col items-center justify-center gap-5 text-center">
          <Heart size={44} className="text-nude" strokeWidth={1} />
          <p className="font-display text-espresso text-3xl">
            Nothing saved yet
          </p>
          <p className="text-taupe max-w-sm">
            Tap the heart on any product to keep it here for later.
          </p>
          <Button href="/shop" variant="dark">
            Discover products
          </Button>
        </div>
      ) : (
        <ul className="mt-10 grid grid-cols-2 gap-x-5 gap-y-12 md:grid-cols-4">
          {products.map((product) => (
            <li key={product.id}>
              <ProductCard product={product} />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
