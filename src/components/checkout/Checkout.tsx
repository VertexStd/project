"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Check, Lock, ShieldCheck, Tag } from "lucide-react";
import { useStore } from "@/components/providers/StoreProvider";
import { getProductById } from "@/lib/products";
import { EditorialMedia, motifForCategory } from "@/components/ui/EditorialMedia";
import { Button } from "@/components/ui/Button";
import { cn, estimateDeliveryDate, formatPrice } from "@/lib/utils";

const SHIPPING_OPTIONS = [
  { id: "standard", label: "Standard", detail: "2–4 business days", price: 0, days: 4 },
  { id: "express", label: "Express", detail: "1–2 business days", price: 12, days: 2 },
  { id: "priority", label: "Priority Overnight", detail: "Next business day", price: 24, days: 1 },
];

const EXPRESS = ["Apple Pay", "Google Pay", "PayPal", "Shop Pay"];

export function Checkout() {
  const { cart, cartSubtotal, discount, promoCode, applyPromo, clearCart, addPoints } = useStore();
  const [shipping, setShipping] = useState(SHIPPING_OPTIONS[0]);
  const [promoInput, setPromoInput] = useState("");
  const [promoError, setPromoError] = useState(false);
  const [giftCard, setGiftCard] = useState("");
  const [placed, setPlaced] = useState(false);

  const lines = cart
    .map((line) => ({ line, product: getProductById(line.productId) }))
    .filter((x) => x.product);

  const giftWrapTotal = cart.reduce((sum, l) => sum + (l.giftWrap ? 6 * l.quantity : 0), 0);
  const taxable = cartSubtotal - discount;
  const tax = Math.max(0, taxable) * 0.0825;
  const total = Math.max(0, taxable) + shipping.price + tax;

  function handlePromo(e: React.FormEvent) {
    e.preventDefault();
    const ok = applyPromo(promoInput);
    setPromoError(!ok);
  }

  function placeOrder(e: React.FormEvent) {
    e.preventDefault();
    addPoints(Math.round(total));
    setPlaced(true);
    clearCart();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  if (placed) {
    return (
      <div className="container-lux flex min-h-screen flex-col items-center justify-center py-36 text-center">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 200, damping: 15 }}
          className="flex h-20 w-20 items-center justify-center rounded-full gradient-gold"
        >
          <Check size={40} className="text-espresso" />
        </motion.div>
        <span className="eyebrow mt-8">Order confirmed</span>
        <h1 className="mt-4 font-display text-5xl text-espresso md:text-6xl">Thank you</h1>
        <p className="mt-4 max-w-md text-taupe">
          Your order is confirmed and a receipt is on its way. Estimated delivery{" "}
          {estimateDeliveryDate(shipping.days)}. You earned {Math.round(total)} rewards points.
        </p>
        <div className="mt-10 flex gap-3">
          <Button href="/account" variant="dark">Track your order</Button>
          <Button href="/shop" variant="secondary">Continue shopping</Button>
        </div>
      </div>
    );
  }

  if (lines.length === 0) {
    return (
      <div className="container-lux flex min-h-screen flex-col items-center justify-center py-36 text-center">
        <h1 className="font-display text-5xl text-espresso">Your bag is empty</h1>
        <p className="mt-4 text-taupe">Add something beautiful before checking out.</p>
        <Button href="/shop" variant="dark" className="mt-8">Explore the shop</Button>
      </div>
    );
  }

  return (
    <div className="container-lux pb-24 pt-32">
      <div className="mb-10 text-center">
        <Link href="/" className="font-display text-3xl tracking-[0.2em] text-espresso">LUMIÈRE</Link>
        <p className="mt-2 flex items-center justify-center gap-2 text-xs uppercase tracking-[0.2em] text-taupe">
          <Lock size={12} /> Secure checkout
        </p>
      </div>

      <div className="grid gap-12 lg:grid-cols-[1fr_400px]">
        {/* Form */}
        <form onSubmit={placeOrder} className="order-2 lg:order-1">
          {/* Express */}
          <div>
            <h2 className="text-[0.8rem] uppercase tracking-[0.2em] text-espresso">Express checkout</h2>
            <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {EXPRESS.map((label) => (
                <button
                  key={label}
                  type="button"
                  className="flex h-12 items-center justify-center rounded-md border border-line bg-cream text-sm font-medium text-espresso transition-colors hover:border-espresso"
                >
                  {label}
                </button>
              ))}
            </div>
            <div className="my-8 flex items-center gap-4 text-xs uppercase tracking-widest text-taupe">
              <span className="h-px flex-1 bg-line" /> or pay by card <span className="h-px flex-1 bg-line" />
            </div>
          </div>

          <Fieldset legend="Contact">
            <Input id="email" label="Email address" type="email" placeholder="you@email.com" required autoComplete="email" />
          </Fieldset>

          <Fieldset legend="Shipping address">
            <div className="grid gap-4 sm:grid-cols-2">
              <Input id="first" label="First name" required autoComplete="given-name" />
              <Input id="last" label="Last name" required autoComplete="family-name" />
            </div>
            <Input id="address" label="Address" required autoComplete="street-address" />
            <div className="grid gap-4 sm:grid-cols-3">
              <Input id="city" label="City" required autoComplete="address-level2" />
              <Input id="state" label="State" required autoComplete="address-level1" />
              <Input id="zip" label="ZIP code" required autoComplete="postal-code" />
            </div>
          </Fieldset>

          <Fieldset legend="Shipping method">
            <div className="space-y-3">
              {SHIPPING_OPTIONS.map((opt) => (
                <label
                  key={opt.id}
                  className={cn(
                    "flex cursor-pointer items-center justify-between rounded-lg border p-4 transition-all",
                    shipping.id === opt.id ? "border-espresso bg-espresso/[0.03]" : "border-line",
                  )}
                >
                  <span className="flex items-center gap-3">
                    <input
                      type="radio"
                      name="shipping"
                      checked={shipping.id === opt.id}
                      onChange={() => setShipping(opt)}
                      className="h-4 w-4 accent-espresso"
                    />
                    <span>
                      <span className="block text-sm text-espresso">{opt.label}</span>
                      <span className="block text-xs text-taupe">{opt.detail} · Arrives {estimateDeliveryDate(opt.days)}</span>
                    </span>
                  </span>
                  <span className="text-sm font-medium text-espresso">
                    {opt.price === 0 ? "Free" : formatPrice(opt.price)}
                  </span>
                </label>
              ))}
            </div>
          </Fieldset>

          <Fieldset legend="Payment">
            <Input id="card" label="Card number" placeholder="1234 5678 9012 3456" required autoComplete="cc-number" inputMode="numeric" />
            <div className="grid gap-4 sm:grid-cols-2">
              <Input id="exp" label="Expiry (MM/YY)" placeholder="MM/YY" required autoComplete="cc-exp" />
              <Input id="cvc" label="CVC" placeholder="123" required autoComplete="cc-csc" inputMode="numeric" />
            </div>
            <p className="flex items-center gap-2 text-xs text-taupe">
              <ShieldCheck size={14} className="text-success" /> Your payment is encrypted with 256-bit SSL.
            </p>
          </Fieldset>

          <Button type="submit" variant="dark" size="lg" fullWidth className="mt-4">
            <Lock size={15} /> Pay {formatPrice(total)}
          </Button>
          <p className="mt-4 text-center text-xs text-taupe">
            By placing your order you agree to our Terms and Privacy Policy.
          </p>
        </form>

        {/* Summary */}
        <aside className="order-1 lg:order-2">
          <div className="lg:sticky lg:top-28 rounded-lg border border-line bg-cream p-6">
            <h2 className="font-display text-2xl text-espresso">Order summary</h2>
            <ul className="mt-5 space-y-4">
              {lines.map(({ line, product }) => {
                if (!product) return null;
                const shade = product.shades?.find((s) => s.id === line.shadeId);
                return (
                  <li key={`${line.productId}-${line.shadeId}`} className="flex gap-3">
                    <div className="relative h-16 w-14 shrink-0 overflow-hidden rounded-md">
                      <EditorialMedia seed={product.slug} motif={motifForCategory(product.category)} className="h-full w-full" rounded={false} />
                      <span className="absolute -right-1.5 -top-1.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-espresso px-1 text-[0.6rem] text-cream">
                        {line.quantity}
                      </span>
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium text-espresso">{product.name}</p>
                      {shade && <p className="text-xs text-taupe">{shade.name}</p>}
                      {line.giftWrap && <p className="text-xs text-gold">+ Gift wrap</p>}
                    </div>
                    <span className="text-sm text-espresso">{formatPrice(product.price * line.quantity)}</span>
                  </li>
                );
              })}
            </ul>

            {/* Promo + gift card */}
            <div className="mt-6 space-y-3 border-t border-line pt-6">
              <form onSubmit={handlePromo} className="flex gap-2">
                <div className="relative flex-1">
                  <Tag size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-taupe" />
                  <input
                    value={promoInput}
                    onChange={(e) => { setPromoInput(e.target.value); setPromoError(false); }}
                    placeholder="Promo code"
                    aria-label="Promo code"
                    className="h-11 w-full rounded-md border border-line bg-canvas pl-9 pr-3 text-sm focus:border-espresso focus:outline-none"
                  />
                </div>
                <button type="submit" className="rounded-md border border-espresso px-4 text-xs uppercase tracking-wider text-espresso transition-colors hover:bg-espresso hover:text-cream">
                  Apply
                </button>
              </form>
              {promoError && <p className="text-xs text-error">Invalid code. Try LUMIERE10, WELCOME15, or RADIANCE20.</p>}
              {promoCode && <p className="flex items-center gap-1.5 text-xs text-success"><Check size={12} /> {promoCode} applied</p>}

              <input
                value={giftCard}
                onChange={(e) => setGiftCard(e.target.value)}
                placeholder="Gift card number"
                aria-label="Gift card"
                className="h-11 w-full rounded-md border border-line bg-canvas px-3 text-sm focus:border-espresso focus:outline-none"
              />
            </div>

            {/* Totals */}
            <dl className="mt-6 space-y-2 border-t border-line pt-6 text-sm">
              <Line label="Subtotal" value={formatPrice(cartSubtotal - giftWrapTotal)} />
              {giftWrapTotal > 0 && <Line label="Gift wrapping" value={formatPrice(giftWrapTotal)} />}
              {discount > 0 && <Line label={`Discount (${promoCode})`} value={`- ${formatPrice(discount)}`} accent />}
              <Line label="Shipping" value={shipping.price === 0 ? "Free" : formatPrice(shipping.price)} />
              <Line label="Estimated tax" value={formatPrice(tax)} />
              <div className="flex items-center justify-between border-t border-line pt-3 text-base">
                <dt className="font-medium text-espresso">Total</dt>
                <dd className="font-display text-2xl text-espresso">{formatPrice(total)}</dd>
              </div>
            </dl>

            <div className="mt-6 flex flex-wrap items-center justify-center gap-2 border-t border-line pt-6">
              {["Secure SSL", "PCI-DSS", "Money-back"].map((b) => (
                <span key={b} className="flex items-center gap-1.5 rounded-full bg-canvas px-3 py-1.5 text-[0.6rem] uppercase tracking-wider text-cocoa">
                  <ShieldCheck size={12} className="text-success" /> {b}
                </span>
              ))}
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}

function Fieldset({ legend, children }: { legend: string; children: React.ReactNode }) {
  return (
    <fieldset className="mb-8 border-t border-line pt-6">
      <legend className="mb-4 text-[0.8rem] uppercase tracking-[0.2em] text-espresso">{legend}</legend>
      <div className="space-y-4">{children}</div>
    </fieldset>
  );
}

function Input({
  id,
  label,
  ...props
}: { id: string; label: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div>
      <label htmlFor={id} className="sr-only">{label}</label>
      <input
        id={id}
        placeholder={label}
        {...props}
        className="h-12 w-full rounded-md border border-line bg-canvas px-4 text-sm text-espresso placeholder:text-taupe focus:border-espresso focus:outline-none"
      />
    </div>
  );
}

function Line({ label, value, accent }: { label: string; value: string; accent?: boolean }) {
  return (
    <div className="flex items-center justify-between">
      <dt className="text-taupe">{label}</dt>
      <dd className={accent ? "text-success" : "text-espresso"}>{value}</dd>
    </div>
  );
}
