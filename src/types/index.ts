/**
 * Central domain types for the LUMIÈRE platform.
 * These describe products, commerce entities, and personalization data.
 */

export type ProductCategory =
  | "face"
  | "eyes"
  | "lips"
  | "skincare"
  | "fragrance"
  | "tools"
  | "sets";

export type SkinType = "dry" | "oily" | "combination" | "normal" | "sensitive";

export type Undertone = "cool" | "neutral" | "warm";

export type Finish = "matte" | "satin" | "dewy" | "radiant" | "natural";

export type Coverage = "sheer" | "medium" | "full";

export interface Shade {
  id: string;
  name: string;
  /** CSS color used for swatches and try-on previews. */
  hex: string;
  /** Matching undertone, used by the shade finder. */
  undertone: Undertone;
  /** Relative depth from 1 (fairest) to 10 (deepest). */
  depth: number;
  inStock: boolean;
}

export interface Review {
  id: string;
  author: string;
  avatarColor: string;
  rating: number;
  title: string;
  body: string;
  date: string;
  verified: boolean;
  skinType?: SkinType;
  helpful: number;
  hasVideo?: boolean;
}

export interface QandA {
  id: string;
  question: string;
  answer: string;
  author: string;
  date: string;
}

export interface ClinicalResult {
  stat: string;
  label: string;
  detail: string;
}

export interface Ingredient {
  name: string;
  purpose: string;
  highlight?: boolean;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  subtitle: string;
  category: ProductCategory;
  collection: string;
  price: number;
  compareAtPrice?: number;
  currency: string;
  rating: number;
  reviewCount: number;
  description: string;
  story: string;
  images: string[];
  video?: string;
  badges: string[];
  bestseller?: boolean;
  isNew?: boolean;
  limited?: boolean;
  finish?: Finish;
  coverage?: Coverage;
  shades?: Shade[];
  benefits: string[];
  howToUse: string[];
  ingredients: Ingredient[];
  clinicalResults?: ClinicalResult[];
  reviews: Review[];
  qanda: QandA[];
  inventory: number;
  suitableFor: SkinType[];
  concerns: string[];
  tags: string[];
}

export interface CartLine {
  productId: string;
  shadeId?: string;
  quantity: number;
  giftWrap?: boolean;
}

export interface CartState {
  lines: CartLine[];
  promoCode?: string;
  giftCard?: string;
}

export interface WishlistState {
  productIds: string[];
}

export interface CompareState {
  productIds: string[];
}

export type RewardTier = "Bronze" | "Silver" | "Gold" | "Diamond";

export interface TierDefinition {
  tier: RewardTier;
  minPoints: number;
  accent: string;
  perks: string[];
}

export interface Order {
  id: string;
  date: string;
  status: "processing" | "shipped" | "out-for-delivery" | "delivered";
  total: number;
  items: { name: string; quantity: number; image: string }[];
  tracking: { label: string; complete: boolean }[];
}

export type Sender = "assistant" | "user";

export interface ChatMessage {
  id: string;
  sender: Sender;
  content: string;
  /** Optional product recommendations attached to an assistant reply. */
  products?: string[];
  /** Quick-reply suggestions the user can tap. */
  suggestions?: string[];
  timestamp: number;
}

export interface QuizAnswers {
  skinType?: SkinType;
  skinTone?: number;
  undertone?: Undertone;
  ageRange?: string;
  goals: string[];
  coverage?: Coverage;
  finish?: Finish;
  budget?: string;
  favorites: string[];
  concerns: string[];
}

export interface ShadeMatchResult {
  depth: number;
  undertone: Undertone;
  confidence: number;
  toneLabel: string;
  hex: string;
}
