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
    <div className="container-lux pb-24 pt-36">
      <div className="border-b border-line pb-8">
        <span className="eyebrow">Saved for later</span>
        <h1 className="mt-4 font-display text-5xl text-espresso md:text-6xl">Your Wishlist</h1>
        <p className="mt-3 text-taupe">{products.length} saved {products.length === 1 ? "piece" : "pieces"}</p>
      </div>

      {!hydrated ? null : products.length === 0 ? (
        <div className="flex min-h-[40vh] flex-col items-center justify-center gap-5 text-center">
          <Heart size={44} className="text-nude" strokeWidth={1} />
          <p className="font-display text-3xl text-espresso">Nothing saved yet</p>
          <p className="max-w-sm text-taupe">
            Tap the heart on any product to keep it here for later.
          </p>
          <Button href="/shop" variant="dark">Discover products</Button>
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
