"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  Check,
  Heart,
  Minus,
  Plus,
  RefreshCcw,
  ShieldCheck,
  Sparkles,
  Truck,
} from "lucide-react";
import type { Product, Shade } from "@/types";
import { ProductGallery } from "@/components/product/ProductGallery";
import { ShadeSelector } from "@/components/commerce/ShadeSelector";
import { Accordion } from "@/components/ui/Accordion";
import { Rating } from "@/components/ui/Rating";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { ProductImage } from "@/components/ui/ProductImage";
import { useStore } from "@/components/providers/StoreProvider";
import { useUI } from "@/components/providers/UIProvider";
import { cn, estimateDeliveryDate, formatPrice } from "@/lib/utils";

export function ProductDetail({ product }: { product: Product }) {
  const store = useStore();
  const { openCart } = useUI();
  const [shade, setShade] = useState<Shade | undefined>(product.shades?.[0]);
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);
  const [showSticky, setShowSticky] = useState(false);

  const wishlisted = store.isWishlisted(product.id);
  const comparing = store.isComparing(product.id);

  useEffect(() => {
    store.addRecentlyViewed(product.id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [product.id]);

  useEffect(() => {
    const onScroll = () => setShowSticky(window.scrollY > 700);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  function handleAdd() {
    store.addToCart({
      productId: product.id,
      shadeId: shade?.id,
      quantity: qty,
    });
    store.addPoints(Math.round(product.price));
    setAdded(true);
    setTimeout(() => setAdded(false), 1600);
    openCart();
  }

  const lowStock = product.inventory <= 25;

  const accordionItems = [
    {
      title: "Benefits",
      content: (
        <ul className="space-y-2">
          {product.benefits.map((b) => (
            <li key={b} className="flex items-start gap-2">
              <Check size={15} className="text-gold mt-0.5 shrink-0" /> {b}
            </li>
          ))}
        </ul>
      ),
    },
    {
      title: "How to use",
      content: (
        <ol className="space-y-3">
          {product.howToUse.map((step, i) => (
            <li key={step} className="flex gap-3">
              <span className="bg-champagne/60 text-espresso flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs">
                {i + 1}
              </span>
              {step}
            </li>
          ))}
        </ol>
      ),
    },
    {
      title: "Key ingredients",
      content: (
        <ul className="space-y-3">
          {product.ingredients.map((ing) => (
            <li key={ing.name}>
              <span
                className={cn(
                  "font-medium",
                  ing.highlight ? "text-espresso" : "text-cocoa",
                )}
              >
                {ing.name}
              </span>
              <span className="text-taupe"> — {ing.purpose}</span>
            </li>
          ))}
        </ul>
      ),
    },
    {
      title: "The story",
      content: <p>{product.story}</p>,
    },
  ];

  return (
    <div className="container-lux pt-28">
      {/* Breadcrumbs */}
      <nav
        aria-label="Breadcrumb"
        className="text-taupe py-4 text-xs tracking-[0.15em] uppercase"
      >
        <ol className="flex flex-wrap items-center gap-2">
          <li>
            <Link href="/" className="hover:text-espresso">
              Home
            </Link>
          </li>
          <li aria-hidden>/</li>
          <li>
            <Link href="/shop" className="hover:text-espresso">
              Shop
            </Link>
          </li>
          <li aria-hidden>/</li>
          <li>
            <Link
              href={`/shop?category=${product.category}`}
              className="hover:text-espresso capitalize"
            >
              {product.category}
            </Link>
          </li>
          <li aria-hidden>/</li>
          <li className="text-espresso">{product.name}</li>
        </ol>
      </nav>

      <div className="grid gap-10 pb-20 lg:grid-cols-2 lg:gap-16">
        <ProductGallery product={product} />

        {/* Buy box */}
        <div>
          <div className="flex flex-wrap gap-2">
            {product.badges.map((badge) => (
              <Badge
                key={badge}
                tone={
                  badge.toLowerCase().includes("sale") || badge.includes("%")
                    ? "gold"
                    : "default"
                }
              >
                {badge}
              </Badge>
            ))}
          </div>

          <p className="text-gold mt-5 text-[0.7rem] tracking-[0.25em] uppercase">
            {product.collection}
          </p>
          <h1 className="font-display text-espresso mt-2 text-4xl leading-tight md:text-5xl">
            {product.name}
          </h1>
          <p className="text-taupe mt-2 text-lg">{product.subtitle}</p>

          <div className="mt-4 flex items-center gap-4">
            <Rating
              value={product.rating}
              count={product.reviewCount}
              size={15}
            />
            <a
              href="#reviews"
              className="text-cocoa text-xs tracking-wider uppercase underline-offset-4 hover:underline"
            >
              Read reviews
            </a>
          </div>

          <div className="mt-6 flex items-baseline gap-3">
            <span className="font-display text-espresso text-4xl">
              {formatPrice(product.price)}
            </span>
            {product.compareAtPrice && (
              <>
                <span className="text-taupe text-xl line-through">
                  {formatPrice(product.compareAtPrice)}
                </span>
                <Badge tone="gold">
                  Save {formatPrice(product.compareAtPrice - product.price)}
                </Badge>
              </>
            )}
          </div>

          <p className="text-cocoa mt-6 text-base leading-relaxed">
            {product.description}
          </p>

          {/* Shade + texture */}
          {product.shades && (
            <div className="mt-8">
              <ShadeSelector
                shades={product.shades}
                selectedId={shade?.id}
                onSelect={setShade}
              />
              {shade && (
                <div className="border-line bg-cream mt-4 flex items-center gap-3 rounded-lg border p-3">
                  <span
                    className="h-12 w-12 rounded-md"
                    style={{
                      background: `linear-gradient(135deg, ${shade.hex}, ${shade.hex}dd)`,
                    }}
                    aria-hidden
                  />
                  <div>
                    <p className="text-taupe text-xs tracking-wider uppercase">
                      Texture preview
                    </p>
                    <p className="font-display text-espresso text-lg">
                      {shade.name} · {shade.undertone} undertone
                    </p>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Quantity + actions */}
          <div className="mt-8 flex items-center gap-4">
            <div className="border-line flex items-center gap-4 rounded-full border px-4 py-3">
              <button
                type="button"
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                aria-label="Decrease quantity"
              >
                <Minus size={16} />
              </button>
              <span className="w-6 text-center">{qty}</span>
              <button
                type="button"
                onClick={() => setQty((q) => q + 1)}
                aria-label="Increase quantity"
              >
                <Plus size={16} />
              </button>
            </div>
            <Button
              onClick={handleAdd}
              variant="dark"
              size="lg"
              className="flex-1"
            >
              <AnimatePresence mode="wait" initial={false}>
                {added ? (
                  <motion.span
                    key="added"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex items-center gap-2"
                  >
                    <Check size={16} /> Added to bag
                  </motion.span>
                ) : (
                  <motion.span
                    key="add"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                  >
                    Add to bag · {formatPrice(product.price * qty)}
                  </motion.span>
                )}
              </AnimatePresence>
            </Button>
            <button
              type="button"
              onClick={() => store.toggleWishlist(product.id)}
              aria-label="Add to wishlist"
              aria-pressed={wishlisted}
              className="border-line text-cocoa hover:border-rose hover:text-rose flex h-14 w-14 shrink-0 items-center justify-center rounded-full border transition-colors"
            >
              <Heart
                size={20}
                fill={wishlisted ? "currentColor" : "none"}
                className={cn(wishlisted && "text-rose")}
              />
            </button>
          </div>

          <div className="mt-3 flex items-center justify-between">
            <button
              type="button"
              onClick={() => store.toggleCompare(product.id)}
              className={cn(
                "text-xs tracking-[0.15em] uppercase transition-colors",
                comparing ? "text-gold" : "text-taupe hover:text-espresso",
              )}
            >
              {comparing ? "✓ Added to compare" : "+ Add to compare"}
            </button>
            {lowStock && (
              <span className="text-error flex items-center gap-2 text-xs">
                <span className="bg-error h-1.5 w-1.5 animate-pulse rounded-full" />
                Only {product.inventory} left in stock
              </span>
            )}
          </div>

          {/* Trust / shipping */}
          <div className="border-line bg-cream mt-8 space-y-3 rounded-lg border p-5">
            <Row
              icon={<Truck size={17} />}
              title="Complimentary shipping"
              detail="On orders over $75 · Carbon-neutral"
            />
            <Row
              icon={<Sparkles size={17} />}
              title={`Arrives ${estimateDeliveryDate(3)}`}
              detail="Order within 6 hrs for fastest delivery"
            />
            <Row
              icon={<RefreshCcw size={17} />}
              title="Free 30-day returns"
              detail="Shop with complete confidence"
            />
            <Row
              icon={<ShieldCheck size={17} />}
              title="Secure checkout"
              detail="256-bit encryption · Apple Pay, PayPal, Stripe"
            />
          </div>

          {/* Accordions */}
          <div className="mt-8">
            <Accordion items={accordionItems} />
          </div>

          {/* Payment badges */}
          <div className="mt-6 flex flex-wrap items-center gap-2">
            {["VISA", "AMEX", "Pay", "G Pay", "PayPal", "Shop"].map((label) => (
              <span
                key={label}
                className="border-line bg-cream text-cocoa rounded-md border px-3 py-1.5 text-[0.65rem] font-medium tracking-wider"
              >
                {label}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Sticky add-to-cart */}
      <AnimatePresence>
        {showSticky && (
          <motion.div
            initial={{ y: 100 }}
            animate={{ y: 0 }}
            exit={{ y: 100 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="border-line bg-cream/95 fixed inset-x-0 bottom-0 z-[120] border-t backdrop-blur-xl"
          >
            <div className="container-lux flex items-center justify-between gap-4 py-3">
              <div className="flex items-center gap-3">
                <div className="hidden h-12 w-10 overflow-hidden rounded-md sm:block">
                  <ProductImage
                    seed={product.slug}
                    alt={product.name}
                    className="h-full w-full"
                    rounded={false}
                  />
                </div>
                <div>
                  <p className="font-display text-espresso text-lg leading-tight">
                    {product.name}
                  </p>
                  <p className="text-taupe text-xs">
                    {shade ? `${shade.name} · ` : ""}
                    {formatPrice(product.price)}
                  </p>
                </div>
              </div>
              <Button onClick={handleAdd} variant="dark">
                Add to bag
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function Row({
  icon,
  title,
  detail,
}: {
  icon: React.ReactNode;
  title: string;
  detail: string;
}) {
  return (
    <div className="flex items-center gap-3">
      <span className="text-gold">{icon}</span>
      <div>
        <p className="text-espresso text-sm font-medium">{title}</p>
        <p className="text-taupe text-xs">{detail}</p>
      </div>
    </div>
  );
}
