import type { ProductCategory } from "@/types";

/** Local generated assets — topic-matched per product & category. */
const PRODUCT_DIR = "/images/products";
const CATEGORY_DIR = "/images/categories";
const EDITORIAL_DIR = "/images/editorial";

/** Per-product hero image mapped by slug. */
export const PRODUCT_IMAGES: Record<string, string> = {
  "luminous-silk-foundation": `${PRODUCT_DIR}/luminous-silk-foundation.png`,
  "velvet-matte-lip": `${PRODUCT_DIR}/velvet-matte-lip.png`,
  "cloud-blush-liquid": `${PRODUCT_DIR}/cloud-blush-liquid.png`,
  "midnight-serum": `${PRODUCT_DIR}/midnight-serum.png`,
  "halo-glow-highlighter": `${PRODUCT_DIR}/halo-glow-highlighter.png`,
  "atelier-eyeshadow-palette": `${PRODUCT_DIR}/atelier-eyeshadow-palette.png`,
  "precision-liquid-liner": `${PRODUCT_DIR}/precision-liquid-liner.png`,
  "silk-lengthening-mascara": `${PRODUCT_DIR}/silk-lengthening-mascara.png`,
  "rose-hydra-cream": `${PRODUCT_DIR}/rose-hydra-cream.png`,
  "eau-de-lumiere": `${PRODUCT_DIR}/eau-de-lumiere.png`,
  "sculpt-contour-stick": `${PRODUCT_DIR}/sculpt-contour-stick.png`,
  "the-icons-set": `${PRODUCT_DIR}/the-icons-set.png`,
};

/** Gallery uses the same product still — each angle is the matched product photo. */
export function galleryImages(slug: string, count = 4): string[] {
  const base = PRODUCT_IMAGES[slug] ?? `${EDITORIAL_DIR}/hero-beauty.png`;
  return Array.from({ length: count }, () => base);
}

/** Category header images for the popular-categories grid. */
export const CATEGORY_IMAGES: Record<string, string> = {
  face: `${CATEGORY_DIR}/face.png`,
  lips: `${CATEGORY_DIR}/lips.png`,
  eyes: `${CATEGORY_DIR}/eyes.png`,
  skincare: `${CATEGORY_DIR}/skincare.png`,
  fragrance: `${CATEGORY_DIR}/fragrance.png`,
  sets: `${CATEGORY_DIR}/sets.png`,
};

/** Editorial / marketing stills used on the homepage. */
export const EDITORIAL_IMAGES = {
  hero: `${EDITORIAL_DIR}/hero-beauty.png`,
  heroMobile: `${EDITORIAL_DIR}/hero-beauty.png`,
  brandStory: `${EDITORIAL_DIR}/brand-story.png`,
  shopLook: `${EDITORIAL_DIR}/shop-the-look.png`,
  /** Single portrait used for both sides of the before/after slider. */
  beforeAfter: `${EDITORIAL_DIR}/before-after-portrait.png`,
  bundle: `${PRODUCT_DIR}/the-icons-set.png`,
} as const;

export function imageForProduct(slug: string): string | undefined {
  return PRODUCT_IMAGES[slug];
}

export function imageForCategory(category: ProductCategory | string): string {
  return CATEGORY_IMAGES[category] ?? `${EDITORIAL_DIR}/hero-beauty.png`;
}

/** Before/after portrait — same image, CSS filters differentiate the sides. */
export function beforeAfterImage(_slug?: string): string {
  return EDITORIAL_IMAGES.beforeAfter;
}
