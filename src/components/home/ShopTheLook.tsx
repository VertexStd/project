"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { ProductImage } from "@/components/ui/ProductImage";
import { Reveal } from "@/components/ui/Reveal";
import { getProductBySlug } from "@/lib/products";
import { EDITORIAL_IMAGES } from "@/lib/product-images";
import { formatPrice } from "@/lib/utils";

const LOOK_ITEMS = [
  { slug: "silk-lengthening-mascara", label: "Mascara" },
  { slug: "precision-liquid-liner", label: "Liner" },
  { slug: "luminous-silk-foundation", label: "Foundation" },
  { slug: "cloud-blush-liquid", label: "Blush" },
  { slug: "velvet-matte-lip", label: "Lip" },
];

/** ZERO-style "Shop the Look" editorial strip. */
export function ShopTheLook() {
  const products = LOOK_ITEMS.map((item) => ({
    ...item,
    product: getProductBySlug(item.slug),
  })).filter((item) => item.product);

  return (
    <div className="grid min-w-0 items-center gap-10 lg:grid-cols-12">
      <Reveal className="min-w-0 lg:col-span-5">
        <div className="relative aspect-[3/4] overflow-hidden rounded-lg">
          <Image
            src={EDITORIAL_IMAGES.shopLook}
            alt="Nude makeup look"
            fill
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 40vw"
          />
          <div className="from-espresso/50 absolute inset-0 bg-gradient-to-t to-transparent" />
          <div className="absolute bottom-6 left-6 right-6">
            <span className="eyebrow">The edit</span>
            <h2 className="font-display text-cream mt-2 text-4xl">Shop The Look</h2>
            <p className="text-cream/80 mt-2 text-sm">The Nude — worn everywhere</p>
          </div>
        </div>
      </Reveal>

      <div className="min-w-0 lg:col-span-7">
        <Reveal>
          <p className="text-taupe max-w-md text-sm leading-relaxed">
            A complete complexion ritual in five steps — from flawless base to
            defined eyes and a perfected pout.
          </p>
        </Reveal>

        <ul className="no-scrollbar mt-8 flex max-w-full gap-4 overflow-x-auto overscroll-x-contain pb-2">
          {products.map(({ product, label }) =>
            product ? (
              <li key={product.id} className="w-44 shrink-0">
                <Link href={`/product/${product.slug}`} className="group block">
                  <div className="relative aspect-square overflow-hidden rounded-lg">
                    <ProductImage
                      seed={product.slug}
                      alt={product.name}
                      category={product.category}
                      className="h-full w-full transition-transform duration-500 group-hover:scale-105"
                      rounded={false}
                      sizes="176px"
                    />
                  </div>
                  <p className="text-gold mt-3 text-[0.6rem] tracking-[0.2em] uppercase">
                    {label}
                  </p>
                  <p className="font-display text-espresso mt-0.5 text-base leading-tight">
                    {product.name}
                  </p>
                  <p className="text-espresso mt-1 text-sm">
                    {formatPrice(product.price)}
                  </p>
                </Link>
              </li>
            ) : null,
          )}
        </ul>

        <div className="mt-8">
          <Button href="/shop?category=face" variant="dark">
            Shop the look <ArrowRight size={16} />
          </Button>
        </div>
      </div>
    </div>
  );
}
