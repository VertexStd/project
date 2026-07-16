/** Global brand + site configuration used across metadata and UI. */
export const SITE = {
  name: "LUMIÈRE",
  tagline: "Beauty, illuminated.",
  description:
    "LUMIÈRE is a house of modern luxury beauty — radiant complexion, couture color, and clinically-proven skincare, guided by an intelligent beauty concierge.",
  url: "https://lumiere-beauty.example.com",
  locale: "en-US",
  currency: "USD",
  email: "concierge@lumiere.beauty",
  phone: "+1 (800) 000-2026",
  social: {
    instagram: "https://instagram.com",
    tiktok: "https://tiktok.com",
    youtube: "https://youtube.com",
    pinterest: "https://pinterest.com",
  },
  studio: {
    name: "Vertex Studio",
    url: "https://vertexstudio.site",
  },
  freeShippingThreshold: 75,
} as const;

export const NAV_LINKS = [
  { label: "Shop", href: "/shop" },
  { label: "Shade Finder", href: "/shade-finder" },
  { label: "Virtual Try-On", href: "/virtual-try-on" },
  { label: "Beauty Quiz", href: "/quiz" },
  { label: "Rewards", href: "/rewards" },
] as const;
