"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Gift, Minus, Plus, ShoppingBag, X } from "lucide-react";
import { useStore } from "@/components/providers/StoreProvider";
import { useUI } from "@/components/providers/UIProvider";
import { getProductById } from "@/lib/products";
import { EditorialMedia, motifForCategory } from "@/components/ui/EditorialMedia";
import { Button } from "@/components/ui/Button";
import { backdrop, drawerRight } from "@/animations/variants";
import { cn, formatPrice } from "@/lib/utils";
import { SITE } from "@/lib/site";

export function CartDrawer() {
  const { overlay, close } = useUI();
  const {
    cart,
    updateQuantity,
    toggleGiftWrap,
    removeFromCart,
    cartSubtotal,
    freeShippingRemaining,
    freeShippingProgress,
  } = useStore();

  const open = overlay === "cart";

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[200]" role="dialog" aria-modal="true" aria-label="Shopping bag">
          <motion.div
            variants={backdrop}
            initial="hidden"
            animate="visible"
            exit="exit"
            onClick={close}
            className="absolute inset-0 bg-espresso/30 backdrop-blur-sm"
          />
          <motion.aside
            variants={drawerRight}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="absolute right-0 top-0 flex h-full w-full max-w-md flex-col bg-cream shadow-lift"
          >
            <header className="flex items-center justify-between border-b border-line px-6 py-5">
              <h2 className="font-display text-2xl text-espresso">
                Your Bag{" "}
                <span className="text-base text-taupe">({cart.length})</span>
              </h2>
              <button type="button" onClick={close} aria-label="Close bag">
                <X size={20} />
              </button>
            </header>

            {/* Free shipping progress */}
            <div className="border-b border-line px-6 py-4">
              {freeShippingRemaining > 0 ? (
                <p className="text-xs text-cocoa">
                  You&apos;re {formatPrice(freeShippingRemaining)} away from{" "}
                  <span className="font-medium">complimentary shipping</span>.
                </p>
              ) : (
                <p className="text-xs text-success">
                  You&apos;ve unlocked complimentary shipping.
                </p>
              )}
              <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-sand">
                <motion.div
                  className="h-full gradient-gold"
                  initial={{ width: 0 }}
                  animate={{ width: `${freeShippingProgress}%` }}
                  transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                />
              </div>
            </div>

            {cart.length === 0 ? (
              <div className="flex flex-1 flex-col items-center justify-center gap-4 px-6 text-center">
                <ShoppingBag size={40} className="text-nude" strokeWidth={1} />
                <p className="font-display text-2xl text-espresso">Your bag is empty</p>
                <p className="max-w-xs text-sm text-taupe">
                  Discover our bestsellers and build your ritual.
                </p>
                <Button href="/shop" onClick={close} variant="dark" className="mt-2">
                  Explore the shop
                </Button>
              </div>
            ) : (
              <>
                <ul className="flex-1 divide-y divide-line overflow-y-auto px-6">
                  {cart.map((line) => {
                    const product = getProductById(line.productId);
                    if (!product) return null;
                    const shade = product.shades?.find((s) => s.id === line.shadeId);
                    return (
                      <li key={`${line.productId}-${line.shadeId}`} className="flex gap-4 py-5">
                        <div className="h-24 w-20 shrink-0 overflow-hidden rounded-md">
                          <EditorialMedia
                            seed={product.slug}
                            motif={motifForCategory(product.category)}
                            className="h-full w-full"
                            rounded={false}
                          />
                        </div>
                        <div className="flex flex-1 flex-col">
                          <div className="flex justify-between gap-2">
                            <div>
                              <h3 className="font-display text-lg leading-tight text-espresso">
                                {product.name}
                              </h3>
                              {shade && (
                                <p className="mt-0.5 flex items-center gap-1.5 text-xs text-taupe">
                                  <span
                                    className="inline-block h-3 w-3 rounded-full border border-line"
                                    style={{ background: shade.hex }}
                                  />
                                  {shade.name}
                                </p>
                              )}
                            </div>
                            <button
                              type="button"
                              onClick={() => removeFromCart(line.productId, line.shadeId)}
                              aria-label={`Remove ${product.name}`}
                              className="text-taupe transition-colors hover:text-error"
                            >
                              <X size={16} />
                            </button>
                          </div>

                          <button
                            type="button"
                            onClick={() => toggleGiftWrap(line.productId, line.shadeId)}
                            className={cn(
                              "mt-1 inline-flex w-fit items-center gap-1.5 text-[0.65rem] uppercase tracking-[0.15em] transition-colors",
                              line.giftWrap ? "text-gold" : "text-taupe hover:text-espresso",
                            )}
                          >
                            <Gift size={12} /> {line.giftWrap ? "Gift wrapped" : "Add gift wrap"}
                          </button>

                          <div className="mt-auto flex items-center justify-between pt-2">
                            <div className="flex items-center gap-3 rounded-full border border-line px-3 py-1.5">
                              <button
                                type="button"
                                onClick={() =>
                                  updateQuantity(line.productId, line.shadeId, line.quantity - 1)
                                }
                                aria-label="Decrease quantity"
                              >
                                <Minus size={14} />
                              </button>
                              <span className="w-5 text-center text-sm">{line.quantity}</span>
                              <button
                                type="button"
                                onClick={() =>
                                  updateQuantity(line.productId, line.shadeId, line.quantity + 1)
                                }
                                aria-label="Increase quantity"
                              >
                                <Plus size={14} />
                              </button>
                            </div>
                            <span className="text-sm font-medium text-espresso">
                              {formatPrice(product.price * line.quantity)}
                            </span>
                          </div>
                        </div>
                      </li>
                    );
                  })}
                </ul>

                <footer className="border-t border-line px-6 py-5">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-taupe">Subtotal</span>
                    <span className="font-medium text-espresso">
                      {formatPrice(cartSubtotal)}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-taupe">
                    Shipping & taxes calculated at checkout.
                  </p>
                  <div className="mt-4 grid gap-2">
                    <Button href="/checkout" onClick={close} variant="dark" fullWidth>
                      Secure checkout
                    </Button>
                    <button
                      type="button"
                      onClick={close}
                      className="text-center text-xs uppercase tracking-[0.2em] text-taupe hover:text-espresso"
                    >
                      Continue shopping
                    </button>
                  </div>
                  <p className="mt-3 text-center text-[0.65rem] uppercase tracking-[0.15em] text-taupe">
                    Free returns · Secure payment · Ships from {SITE.locale.includes("US") ? "USA" : "EU"}
                  </p>
                </footer>
              </>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
