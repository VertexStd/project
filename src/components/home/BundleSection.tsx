"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { ProductImage } from "@/components/ui/ProductImage";
import { Reveal } from "@/components/ui/Reveal";
import { PRODUCTS } from "@/lib/products";
import { EDITORIAL_IMAGES } from "@/lib/product-images";
import { formatPrice } from "@/lib/utils";

const BUNDLES = [
  {
    id: "lip-duo",
    name: "Lip Couture Duo",
    description:
      "Matte lipstick and gloss in complementary nudes — the perfect pair for every occasion.",
    price: 62,
    compareAt: 74,
    savings: "16%",
    productSlugs: ["velvet-matte-lip"],
    href: "/shop?category=lips",
  },
  {
    id: "complexion-essentials",
    name: "Complexion Essentials",
    description:
      "Our silk foundation and cloud blush for a seamless, airbrushed finish in minutes.",
    price: 98,
    compareAt: 116,
    savings: "15%",
    productSlugs: ["luminous-silk-foundation", "cloud-blush-liquid"],
    href: "/shop?category=face",
  },
  {
    id: "icons-set",
    name: "The Icons Collection",
    description:
      "Five bestselling minis in a keepsake atelier box — the ultimate introduction to the house.",
    price: 96,
    compareAt: 140,
    savings: "31%",
    productSlugs: ["the-icons-set"],
    href: "/product/the-icons-set",
  },
];

/** ZERO-style "Bundle Up & Save" section with strikethrough pricing. */
export function BundleSection() {
  return (
    <div className="grid min-w-0 items-center gap-10 lg:grid-cols-2">
      <Reveal className="min-w-0">
        <div className="relative aspect-[4/5] overflow-hidden rounded-lg lg:aspect-square">
          <ProductImage
            seed="bundle-hero"
            src={EDITORIAL_IMAGES.bundle}
            alt="LUMIÈRE gift bundles"
            className="h-full w-full"
            rounded={false}
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
          <div className="from-espresso/60 absolute inset-0 flex flex-col justify-end bg-gradient-to-t to-transparent p-8">
            <span className="eyebrow text-cream/80">Exclusive savings</span>
            <h2 className="font-display text-cream mt-3 text-4xl leading-tight md:text-5xl">
              Bundle Up & Save
            </h2>
            <p className="text-cream/80 mt-3 max-w-sm text-sm">
              Up to 31% off curated sets — the smartest way to discover the
              house.
            </p>
            <Button href="/shop?category=sets" variant="secondary" className="mt-6 w-fit border-cream/40 text-cream hover:bg-cream/10">
              Shop bundles <ArrowRight size={16} />
            </Button>
          </div>
        </div>
      </Reveal>

      <div className="flex min-w-0 flex-col gap-4">
        {BUNDLES.map((bundle) => {
          const thumb = PRODUCTS.find((p) =>
            bundle.productSlugs.includes(p.slug),
          );
          return (
            <Reveal key={bundle.id} className="min-w-0">
              <Link
                href={bundle.href}
                className="border-line bg-cream hover:border-espresso group flex min-w-0 gap-3 rounded-lg border p-4 transition-colors sm:gap-5 sm:p-5"
              >
                {thumb && (
                  <div className="relative h-24 w-20 shrink-0 overflow-hidden rounded-md">
                    <ProductImage
                      seed={thumb.slug}
                      alt={thumb.name}
                      category={thumb.category}
                      className="h-full w-full"
                      rounded={false}
                      sizes="80px"
                    />
                  </div>
                )}
                <div className="flex flex-1 flex-col">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="font-display text-espresso text-xl leading-tight">
                      {bundle.name}
                    </h3>
                    <span className="bg-rose/15 text-rose shrink-0 rounded-full px-2.5 py-0.5 text-[0.6rem] tracking-wider uppercase">
                      Save {bundle.savings}
                    </span>
                  </div>
                  <p className="text-taupe mt-1.5 line-clamp-2 text-sm">
                    {bundle.description}
                  </p>
                  <div className="mt-3 flex items-baseline gap-2">
                    <span className="text-espresso font-medium">
                      {formatPrice(bundle.price)}
                    </span>
                    <span className="text-taupe text-sm line-through">
                      {formatPrice(bundle.compareAt)}
                    </span>
                  </div>
                </div>
                <ArrowRight
                  size={18}
                  className="text-taupe mt-1 shrink-0 transition-transform group-hover:translate-x-1"
                />
              </Link>
            </Reveal>
          );
        })}
      </div>
    </div>
  );
}
