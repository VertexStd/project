import { Suspense } from "react";
import { ShopView } from "@/components/commerce/ShopView";
import { buildMetadata, breadcrumbSchema } from "@/lib/seo";
import { JsonLd } from "@/components/ui/JsonLd";

export const metadata = buildMetadata({
  title: "Shop",
  path: "/shop",
  description:
    "Explore the full LUMIÈRE boutique — foundation, lip, eyes, and clinically-proven skincare. Filter by concern, finish, and price.",
});

export default function ShopPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", url: "/" },
          { name: "Shop", url: "/shop" },
        ])}
      />
      <Suspense
        fallback={
          <div className="container-lux flex min-h-[60vh] items-center justify-center pt-36">
            <span className="font-display text-taupe text-3xl">
              Loading the boutique…
            </span>
          </div>
        }
      >
        <ShopView />
      </Suspense>
    </>
  );
}
