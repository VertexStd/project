"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  type ReactNode,
} from "react";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import { getProductById } from "@/lib/products";
import { SITE } from "@/lib/site";
import type { CartLine } from "@/types";

interface StoreContextValue {
  hydrated: boolean;
  // Cart
  cart: CartLine[];
  addToCart: (line: CartLine) => void;
  updateQuantity: (
    productId: string,
    shadeId: string | undefined,
    qty: number,
  ) => void;
  toggleGiftWrap: (productId: string, shadeId?: string) => void;
  removeFromCart: (productId: string, shadeId?: string) => void;
  clearCart: () => void;
  cartCount: number;
  cartSubtotal: number;
  freeShippingRemaining: number;
  freeShippingProgress: number;
  // Promo / gift
  promoCode: string | null;
  applyPromo: (code: string) => boolean;
  discount: number;
  // Wishlist
  wishlist: string[];
  toggleWishlist: (productId: string) => void;
  isWishlisted: (productId: string) => boolean;
  // Compare
  compare: string[];
  toggleCompare: (productId: string) => void;
  isComparing: (productId: string) => boolean;
  // Recently viewed
  recentlyViewed: string[];
  addRecentlyViewed: (productId: string) => void;
  // Rewards points (demo)
  points: number;
  addPoints: (amount: number) => void;
}

const StoreContext = createContext<StoreContextValue | null>(null);

const PROMOS: Record<string, number> = {
  LUMIERE10: 0.1,
  WELCOME15: 0.15,
  RADIANCE20: 0.2,
};

export function StoreProvider({ children }: { children: ReactNode }) {
  const [cart, setCart, cartHydrated] = useLocalStorage<CartLine[]>(
    "lumiere.cart",
    [],
  );
  const [wishlist, setWishlist] = useLocalStorage<string[]>(
    "lumiere.wishlist",
    [],
  );
  const [compare, setCompare] = useLocalStorage<string[]>(
    "lumiere.compare",
    [],
  );
  const [recentlyViewed, setRecentlyViewed] = useLocalStorage<string[]>(
    "lumiere.recent",
    [],
  );
  const [promoCode, setPromoCode] = useLocalStorage<string | null>(
    "lumiere.promo",
    null,
  );
  const [points, setPoints] = useLocalStorage<number>("lumiere.points", 1240);

  const addToCart = useCallback(
    (line: CartLine) => {
      setCart((prev) => {
        const idx = prev.findIndex(
          (l) => l.productId === line.productId && l.shadeId === line.shadeId,
        );
        if (idx >= 0) {
          const next = [...prev];
          next[idx] = {
            ...next[idx],
            quantity: next[idx].quantity + line.quantity,
            giftWrap: line.giftWrap ?? next[idx].giftWrap,
          };
          return next;
        }
        return [...prev, line];
      });
    },
    [setCart],
  );

  const updateQuantity = useCallback(
    (productId: string, shadeId: string | undefined, qty: number) => {
      setCart((prev) =>
        prev
          .map((l) =>
            l.productId === productId && l.shadeId === shadeId
              ? { ...l, quantity: Math.max(0, qty) }
              : l,
          )
          .filter((l) => l.quantity > 0),
      );
    },
    [setCart],
  );

  const toggleGiftWrap = useCallback(
    (productId: string, shadeId?: string) => {
      setCart((prev) =>
        prev.map((l) =>
          l.productId === productId && l.shadeId === shadeId
            ? { ...l, giftWrap: !l.giftWrap }
            : l,
        ),
      );
    },
    [setCart],
  );

  const removeFromCart = useCallback(
    (productId: string, shadeId?: string) => {
      setCart((prev) =>
        prev.filter(
          (l) => !(l.productId === productId && l.shadeId === shadeId),
        ),
      );
    },
    [setCart],
  );

  const clearCart = useCallback(() => setCart([]), [setCart]);

  const toggleWishlist = useCallback(
    (productId: string) => {
      setWishlist((prev) =>
        prev.includes(productId)
          ? prev.filter((id) => id !== productId)
          : [productId, ...prev],
      );
    },
    [setWishlist],
  );

  const toggleCompare = useCallback(
    (productId: string) => {
      setCompare((prev) => {
        if (prev.includes(productId))
          return prev.filter((id) => id !== productId);
        return [...prev, productId].slice(-4);
      });
    },
    [setCompare],
  );

  const addRecentlyViewed = useCallback(
    (productId: string) => {
      setRecentlyViewed((prev) =>
        [productId, ...prev.filter((id) => id !== productId)].slice(0, 8),
      );
    },
    [setRecentlyViewed],
  );

  const applyPromo = useCallback(
    (code: string) => {
      const normalized = code.trim().toUpperCase();
      if (PROMOS[normalized]) {
        setPromoCode(normalized);
        return true;
      }
      return false;
    },
    [setPromoCode],
  );

  const addPoints = useCallback(
    (amount: number) => setPoints((p) => p + amount),
    [setPoints],
  );

  const cartSubtotal = useMemo(
    () =>
      cart.reduce((total, line) => {
        const product = getProductById(line.productId);
        if (!product) return total;
        const wrap = line.giftWrap ? 6 : 0;
        return total + (product.price + wrap) * line.quantity;
      }, 0),
    [cart],
  );

  const discount = useMemo(() => {
    if (!promoCode || !PROMOS[promoCode]) return 0;
    return cartSubtotal * PROMOS[promoCode];
  }, [promoCode, cartSubtotal]);

  const cartCount = useMemo(
    () => cart.reduce((total, line) => total + line.quantity, 0),
    [cart],
  );

  const freeShippingRemaining = Math.max(
    0,
    SITE.freeShippingThreshold - cartSubtotal,
  );
  const freeShippingProgress = Math.min(
    100,
    (cartSubtotal / SITE.freeShippingThreshold) * 100,
  );

  const value: StoreContextValue = {
    hydrated: cartHydrated,
    cart,
    addToCart,
    updateQuantity,
    toggleGiftWrap,
    removeFromCart,
    clearCart,
    cartCount,
    cartSubtotal,
    freeShippingRemaining,
    freeShippingProgress,
    promoCode,
    applyPromo,
    discount,
    wishlist,
    toggleWishlist,
    isWishlisted: (id) => wishlist.includes(id),
    compare,
    toggleCompare,
    isComparing: (id) => compare.includes(id),
    recentlyViewed,
    addRecentlyViewed,
    points,
    addPoints,
  };

  return (
    <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
  );
}

export function useStore(): StoreContextValue {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used within StoreProvider");
  return ctx;
}
