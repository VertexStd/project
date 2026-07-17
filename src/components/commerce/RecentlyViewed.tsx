"use client";

import { useStore } from "@/components/providers/StoreProvider";
import { getProductById } from "@/lib/products";
import { ProductRail } from "@/components/commerce/ProductRail";
import { SectionHeader } from "@/components/ui/Section";

/** Shows the visitor's recently-viewed products, excluding one optional id. */
export function RecentlyViewed({ excludeId }: { excludeId?: string }) {
  const { recentlyViewed, hydrated } = useStore();
  const products = recentlyViewed
    .filter((id) => id !== excludeId)
    .map((id) => getProductById(id))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  if (!hydrated || products.length === 0) return null;

  return (
    <section className="py-20">
      <div className="container-lux">
        <SectionHeader eyebrow="Continue browsing" title="Recently viewed" />
        <div className="mt-12">
          <ProductRail
            products={products}
            ariaLabel="Recently viewed products"
          />
        </div>
      </div>
    </section>
  );
}
