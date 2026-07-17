"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Gift, Minus, Plus, ShoppingBag, X } from "lucide-react";
import { useStore } from "@/components/providers/StoreProvider";
import { useUI } from "@/components/providers/UIProvider";
import { getProductById } from "@/lib/products";
import { ProductImage } from "@/components/ui/ProductImage";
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
        <div
          className="fixed inset-0 z-[200]"
          role="dialog"
          aria-modal="true"
          aria-label="Shopping bag"
        >
          <motion.div
            variants={backdrop}
            initial="hidden"
            animate="visible"
            exit="exit"
            onClick={close}
            className="bg-espresso/30 absolute inset-0 backdrop-blur-sm"
          />
          <motion.aside
            variants={drawerRight}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="bg-cream shadow-lift absolute top-0 right-0 flex h-full w-full max-w-md flex-col"
          >
            <header className="border-line flex items-center justify-between border-b px-6 py-5">
              <h2 className="font-display text-espresso text-2xl">
                Your Bag{" "}
                <span className="text-taupe text-base">({cart.length})</span>
              </h2>
              <button type="button" onClick={close} aria-label="Close bag">
                <X size={20} />
              </button>
            </header>

            {/* Free shipping progress */}
            <div className="border-line border-b px-6 py-4">
              {freeShippingRemaining > 0 ? (
                <p className="text-cocoa text-xs">
                  You&apos;re {formatPrice(freeShippingRemaining)} away from{" "}
                  <span className="font-medium">complimentary shipping</span>.
                </p>
              ) : (
                <p className="text-success text-xs">
                  You&apos;ve unlocked complimentary shipping.
                </p>
              )}
              <div className="bg-sand mt-2 h-1.5 overflow-hidden rounded-full">
                <motion.div
                  className="gradient-gold h-full"
                  initial={{ width: 0 }}
                  animate={{ width: `${freeShippingProgress}%` }}
                  transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                />
              </div>
            </div>

            {cart.length === 0 ? (
              <div className="flex flex-1 flex-col items-center justify-center gap-4 px-6 text-center">
                <ShoppingBag size={40} className="text-nude" strokeWidth={1} />
                <p className="font-display text-espresso text-2xl">
                  Your bag is empty
                </p>
                <p className="text-taupe max-w-xs text-sm">
                  Discover our bestsellers and build your ritual.
                </p>
                <Button
                  href="/shop"
                  onClick={close}
                  variant="dark"
                  className="mt-2"
                >
                  Explore the shop
                </Button>
              </div>
            ) : (
              <>
                <ul className="divide-line flex-1 divide-y overflow-y-auto px-6">
                  {cart.map((line) => {
                    const product = getProductById(line.productId);
                    if (!product) return null;
                    const shade = product.shades?.find(
                      (s) => s.id === line.shadeId,
                    );
                    return (
                      <li
                        key={`${line.productId}-${line.shadeId}`}
                        className="flex gap-4 py-5"
                      >
                        <div className="h-24 w-20 shrink-0 overflow-hidden rounded-md">
                          <ProductImage
                            seed={product.slug}
                            alt={product.name}
                            category={product.category}
                            className="h-full w-full"
                            rounded={false}
                            sizes="80px"
                          />
                        </div>
                        <div className="flex flex-1 flex-col">
                          <div className="flex justify-between gap-2">
                            <div>
                              <h3 className="font-display text-espresso text-lg leading-tight">
                                {product.name}
                              </h3>
                              {shade && (
                                <p className="text-taupe mt-0.5 flex items-center gap-1.5 text-xs">
                                  <span
                                    className="border-line inline-block h-3 w-3 rounded-full border"
                                    style={{ background: shade.hex }}
                                  />
                                  {shade.name}
                                </p>
                              )}
                            </div>
                            <button
                              type="button"
                              onClick={() =>
                                removeFromCart(line.productId, line.shadeId)
                              }
                              aria-label={`Remove ${product.name}`}
                              className="text-taupe hover:text-error transition-colors"
                            >
                              <X size={16} />
                            </button>
                          </div>

                          <button
                            type="button"
                            onClick={() =>
                              toggleGiftWrap(line.productId, line.shadeId)
                            }
                            className={cn(
                              "mt-1 inline-flex w-fit items-center gap-1.5 text-[0.65rem] tracking-[0.15em] uppercase transition-colors",
                              line.giftWrap
                                ? "text-gold"
                                : "text-taupe hover:text-espresso",
                            )}
                          >
                            <Gift size={12} />{" "}
                            {line.giftWrap ? "Gift wrapped" : "Add gift wrap"}
                          </button>

                          <div className="mt-auto flex items-center justify-between pt-2">
                            <div className="border-line flex items-center gap-3 rounded-full border px-3 py-1.5">
                              <button
                                type="button"
                                onClick={() =>
                                  updateQuantity(
                                    line.productId,
                                    line.shadeId,
                                    line.quantity - 1,
                                  )
                                }
                                aria-label="Decrease quantity"
                              >
                                <Minus size={14} />
                              </button>
                              <span className="w-5 text-center text-sm">
                                {line.quantity}
                              </span>
                              <button
                                type="button"
                                onClick={() =>
                                  updateQuantity(
                                    line.productId,
                                    line.shadeId,
                                    line.quantity + 1,
                                  )
                                }
                                aria-label="Increase quantity"
                              >
                                <Plus size={14} />
                              </button>
                            </div>
                            <span className="text-espresso text-sm font-medium">
                              {formatPrice(product.price * line.quantity)}
                            </span>
                          </div>
                        </div>
                      </li>
                    );
                  })}
                </ul>

                <footer className="border-line border-t px-6 py-5">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-taupe">Subtotal</span>
                    <span className="text-espresso font-medium">
                      {formatPrice(cartSubtotal)}
                    </span>
                  </div>
                  <p className="text-taupe mt-1 text-xs">
                    Shipping & taxes calculated at checkout.
                  </p>
                  <div className="mt-4 grid gap-2">
                    <Button
                      href="/checkout"
                      onClick={close}
                      variant="dark"
                      fullWidth
                    >
                      Secure checkout
                    </Button>
                    <button
                      type="button"
                      onClick={close}
                      className="text-taupe hover:text-espresso text-center text-xs tracking-[0.2em] uppercase"
                    >
                      Continue shopping
                    </button>
                  </div>
                  <p className="text-taupe mt-3 text-center text-[0.65rem] tracking-[0.15em] uppercase">
                    Free returns · Secure payment · Ships from{" "}
                    {SITE.locale.includes("US") ? "USA" : "EU"}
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
