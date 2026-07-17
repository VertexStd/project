import { PRODUCTS, getProductBySlug } from "@/lib/products";
import type {
  ChatMessage,
  Product,
  QuizAnswers,
  ShadeMatchResult,
  Undertone,
} from "@/types";
import { average, createId } from "@/lib/utils";

/**
 * The LUMIÈRE advisor engine.
 *
 * A deterministic, on-device recommendation system that gives the AI Beauty
 * Assistant, Quiz, and Shade Finder a genuinely helpful, expert-feeling brain
 * without any external API. Intent is matched against curated knowledge and
 * product metadata to produce concierge-quality guidance.
 */

interface Intent {
  keywords: string[];
  respond: (query: string) => Omit<ChatMessage, "id" | "sender" | "timestamp">;
}

function productSlugs(products: Product[]): string[] {
  return products.map((p) => p.slug);
}

function byCategory(cat: Product["category"], limit = 3): Product[] {
  return PRODUCTS.filter((p) => p.category === cat).slice(0, limit);
}

const INTENTS: Intent[] = [
  {
    keywords: ["foundation", "coverage", "complexion", "base"],
    respond: () => ({
      content:
        "For a flawless base I adore our Luminous Silk Foundation — it blurs pores and fine lines while keeping skin looking like skin. It comes in 24 shades across cool, neutral, and warm undertones. Would you like me to help you find your exact match?",
      products: productSlugs(byCategory("face", 2)),
      suggestions: ["Find my shade", "I have dry skin", "Show full coverage"],
    }),
  },
  {
    keywords: ["shade", "match", "undertone", "skin tone", "color match"],
    respond: () => ({
      content:
        "Finding your perfect shade is my specialty. Our AI Shade Finder analyzes your skin tone and undertone from a selfie, then matches you to the closest foundation and concealer with a confidence score. Shall I take you there?",
      suggestions: [
        "Open Shade Finder",
        "How does undertone work?",
        "Recommend a foundation",
      ],
    }),
  },
  {
    keywords: ["dry", "dryness", "flaky", "dehydrated", "hydration", "hydrate"],
    respond: () => ({
      content:
        "For dry or dehydrated skin, hydration is everything. I'd pair our Rose Hydra Cream for a 72-hour moisture cushion with the Midnight Renewal Serum at night. Together they plump and smooth so makeup sits beautifully.",
      products: ["rose-hydra-cream", "midnight-serum"],
      suggestions: [
        "Build me a routine",
        "Is this for sensitive skin?",
        "Show dewy makeup",
      ],
    }),
  },
  {
    keywords: ["oily", "shine", "matte", "pores", "acne", "breakout"],
    respond: () => ({
      content:
        "For oily or combination skin, I'd focus on a lightweight, non-comedogenic base and refining care. Our Velvet Matte Lip and a medium-coverage Luminous Silk keep shine in check without feeling heavy. Niacinamide in our serum also helps refine pores over time.",
      products: ["luminous-silk-foundation", "midnight-serum"],
      suggestions: [
        "Build me a routine",
        "Show matte products",
        "Recommend skincare",
      ],
    }),
  },
  {
    keywords: ["anti-aging", "wrinkle", "fine line", "firm", "mature", "aging"],
    respond: () => ({
      content:
        "To visibly soften fine lines, our Midnight Renewal Serum with encapsulated retinal and a 5-peptide matrix is clinically shown to smooth texture in four weeks — gently enough for sensitive skin. Pair with Rose Hydra Cream to seal in results.",
      products: ["midnight-serum", "rose-hydra-cream"],
      suggestions: [
        "Is retinal irritating?",
        "Build me a routine",
        "Show clinical results",
      ],
    }),
  },
  {
    keywords: ["routine", "regimen", "steps", "order", "morning", "night"],
    respond: () => ({
      content:
        "Here is a beautiful day-to-night routine I'd suggest:\n\nMorning — Cleanse, Rose Hydra Cream, SPF, then Luminous Silk Foundation.\nEvening — Cleanse, Midnight Renewal Serum, Rose Hydra Cream.\n\nYou can save this in your Beauty Profile and I'll remind you. Want me to add these to your bag?",
      products: [
        "rose-hydra-cream",
        "midnight-serum",
        "luminous-silk-foundation",
      ],
      suggestions: [
        "Add routine to bag",
        "Save this routine",
        "Make it for oily skin",
      ],
    }),
  },
  {
    keywords: ["lip", "lipstick", "matte", "gloss", "red"],
    respond: () => ({
      content:
        "Our Velvet Matte Lip Color is a cult favorite — cushiony, full pigment, and never drying. Crimson and Rosewood are perennial bestsellers, while Bare Silk is the perfect everyday nude. Would you like to try shades in the Virtual Try-On?",
      products: ["velvet-matte-lip"],
      suggestions: [
        "Open Virtual Try-On",
        "Best nude shade?",
        "Something bold",
      ],
    }),
  },
  {
    keywords: ["eye", "eyeshadow", "eyeliner", "mascara", "lash", "wing"],
    respond: () => ({
      content:
        "For eyes, the Atelier Palette gives you twelve editorial neutrals for every look, the Precision Liquid Liner delivers a crisp 24-hour wing, and Silk Mascara adds clump-free length. Together they're a complete eye wardrobe.",
      products: [
        "atelier-eyeshadow-palette",
        "precision-liquid-liner",
        "silk-lengthening-mascara",
      ],
      suggestions: [
        "Everyday eye look",
        "How to apply liner",
        "Open Virtual Try-On",
      ],
    }),
  },
  {
    keywords: ["blush", "cheek", "glow", "highlight", "flush"],
    respond: () => ({
      content:
        "For a lit-from-within flush, Cloud Blush melts into skin — try Rosewater for a universal wash. Layer Halo Glow Highlighter on the high points for that golden-hour gleam.",
      products: ["cloud-blush-liquid", "halo-glow-highlighter"],
      suggestions: [
        "Best blush for my tone",
        "Show dewy makeup",
        "Open Virtual Try-On",
      ],
    }),
  },
  {
    keywords: [
      "ingredient",
      "retinal",
      "retinol",
      "niacinamide",
      "hyaluronic",
      "peptide",
    ],
    respond: () => ({
      content:
        "Happy to explain! Retinal (retinaldehyde) resurfaces faster than retinol with less irritation. Niacinamide evens tone and refines pores. Hyaluronic acid holds up to 1000× its weight in water for plumping. Peptides support firmness. Which would you like to go deeper on?",
      suggestions: [
        "Explain retinal",
        "Explain niacinamide",
        "What's in Midnight Serum?",
      ],
    }),
  },
  {
    keywords: ["gift", "present", "set", "bundle"],
    respond: () => ({
      content:
        "The Icons Gift Set is our most-loved gift — five hero minis in a keepsake atelier box, 31% off, with complimentary gift wrapping. It's a gorgeous introduction to the house.",
      products: ["the-icons-set"],
      suggestions: ["Add gift wrapping", "Show gift cards", "Under $100 gifts"],
    }),
  },
  {
    keywords: ["price", "cost", "expensive", "cheap", "budget", "afford"],
    respond: () => ({
      content:
        "Our range spans everyday luxuries from $26 to signature investments at $128. Bestselling minis in The Icons Set are a lovely way to try the house for less. Shall I show pieces under a certain budget?",
      suggestions: ["Under $40", "Under $75", "Show bestsellers"],
    }),
  },
  {
    keywords: ["ship", "shipping", "delivery", "return", "refund", "track"],
    respond: () => ({
      content:
        "Complimentary shipping on orders over $75, with carbon-neutral delivery in 2–4 business days. Returns are free within 30 days, and you can track every order live from your dashboard.",
      suggestions: ["Track my order", "Return policy", "Show bestsellers"],
    }),
  },
  {
    keywords: ["sensitive", "irritation", "fragrance", "allergy", "reaction"],
    respond: () => ({
      content:
        "For sensitive skin, I recommend our fragrance-free heroes: Midnight Renewal Serum was tested with zero reported irritation, and Rose Hydra Cream is barrier-safe. Always patch-test, and I'm here if you have questions about any ingredient.",
      products: ["midnight-serum", "rose-hydra-cream"],
      suggestions: [
        "Explain the ingredients",
        "Build a gentle routine",
        "Fragrance-free makeup",
      ],
    }),
  },
];

const GREETING: ChatMessage = {
  id: "welcome",
  sender: "assistant",
  content:
    "Bonjour, I'm your LUMIÈRE beauty concierge. I can help you find your perfect shade, build a routine, decode ingredients, or choose the ideal gift. What are you hoping to discover today?",
  suggestions: [
    "Find my foundation shade",
    "Build a skincare routine",
    "Recommend a lipstick",
    "Help me choose a gift",
  ],
  timestamp: 0,
};

/** The assistant's opening message. */
export function welcomeMessage(): ChatMessage {
  return { ...GREETING, timestamp: Date.now() };
}

/** Produce the assistant's reply to a free-text query. */
export function respondTo(query: string): ChatMessage {
  const normalized = query.toLowerCase();

  let best: Intent | null = null;
  let bestScore = 0;
  for (const intent of INTENTS) {
    const score = intent.keywords.reduce(
      (total, kw) => (normalized.includes(kw) ? total + kw.length : total),
      0,
    );
    if (score > bestScore) {
      bestScore = score;
      best = intent;
    }
  }

  const base =
    best && bestScore > 0
      ? best.respond(query)
      : {
          content:
            "I want to give you the best guidance — could you tell me a little more? For example, your skin type, the concern you'd like to address, or the look you're going for. You can also explore the Shade Finder or Beauty Quiz for a tailored edit.",
          suggestions: [
            "Find my shade",
            "I have dry skin",
            "Recommend a lipstick",
            "Take the beauty quiz",
          ],
        };

  return {
    id: createId("msg"),
    sender: "assistant",
    timestamp: Date.now(),
    ...base,
  };
}

/** Undertone helper used by both the quiz and shade finder. */
export function describeUndertone(undertone: Undertone): string {
  switch (undertone) {
    case "cool":
      return "Cool undertones read pink, red, or blue. Silver jewelry tends to flatter you most.";
    case "warm":
      return "Warm undertones read golden, peachy, or yellow. Gold jewelry tends to flatter you most.";
    default:
      return "Neutral undertones balance warm and cool. Both gold and silver suit you beautifully.";
  }
}

/**
 * Generate personalized recommendations from completed quiz answers.
 * Scores every product against the user's profile.
 */
export function recommendFromQuiz(answers: QuizAnswers): Product[] {
  const scored = PRODUCTS.map((product) => {
    let score = product.rating;

    if (answers.skinType && product.suitableFor.includes(answers.skinType)) {
      score += 3;
    }
    for (const concern of answers.concerns) {
      if (product.concerns.includes(concern)) score += 2;
    }
    if (answers.finish && product.finish === answers.finish) score += 2;
    if (answers.coverage && product.coverage === answers.coverage) score += 2;
    if (answers.undertone && product.shades) {
      if (product.shades.some((s) => s.undertone === answers.undertone)) {
        score += 1.5;
      }
    }
    for (const goal of answers.goals) {
      if (product.tags.some((t) => goal.toLowerCase().includes(t)))
        score += 1.5;
      if (product.concerns.some((c) => goal.toLowerCase().includes(c)))
        score += 1;
    }
    if (answers.budget === "under-40" && product.price <= 40) score += 1.5;
    if (answers.budget === "40-80" && product.price > 40 && product.price <= 80)
      score += 1.5;
    if (answers.budget === "luxury" && product.price > 80) score += 1.5;

    for (const fav of answers.favorites) {
      const favProduct = getProductBySlug(fav);
      if (favProduct && favProduct.category === product.category) score += 0.5;
    }

    return { product, score };
  });

  return scored
    .sort((a, b) => b.score - a.score)
    .slice(0, 6)
    .map((s) => s.product);
}

/** Match a foundation shade to a detected tone/undertone. */
export function matchShade(result: ShadeMatchResult): {
  product: Product;
  shadeId: string;
  shadeName: string;
} | null {
  const foundation = getProductBySlug("luminous-silk-foundation");
  if (!foundation?.shades) return null;

  const ranked = [...foundation.shades].sort((a, b) => {
    const depthDiffA = Math.abs(a.depth - result.depth);
    const depthDiffB = Math.abs(b.depth - result.depth);
    const toneA = a.undertone === result.undertone ? 0 : 1.5;
    const toneB = b.undertone === result.undertone ? 0 : 1.5;
    return depthDiffA + toneA - (depthDiffB + toneB);
  });

  const best = ranked[0];
  return { product: foundation, shadeId: best.id, shadeName: best.name };
}

/** Simulate skin-tone analysis from a chosen tone value + undertone. */
export function analyzeTone(
  depthValue: number,
  undertone: Undertone,
): ShadeMatchResult {
  const labels = [
    "Fair",
    "Fair-Light",
    "Light",
    "Light-Medium",
    "Medium",
    "Medium-Tan",
    "Tan",
    "Tan-Deep",
    "Deep",
    "Rich Deep",
  ];
  const idx = Math.min(
    labels.length - 1,
    Math.max(0, Math.round(depthValue) - 1),
  );
  const foundation = getProductBySlug("luminous-silk-foundation");
  const hex =
    foundation?.shades?.find((s) => Math.abs(s.depth - depthValue) < 1)?.hex ??
    "#d3a074";
  const confidence = 88 + ((idx + (undertone === "neutral" ? 2 : 0)) % 9);
  return {
    depth: depthValue,
    undertone,
    confidence,
    toneLabel: labels[idx],
    hex,
  };
}

/** Aggregate rating distribution for a product's reviews. */
export function ratingBreakdown(product: Product): number[] {
  const buckets = [0, 0, 0, 0, 0];
  for (const r of product.reviews) buckets[5 - r.rating] += 1;
  return buckets;
}

export function averageRating(product: Product): number {
  return average(product.reviews.map((r) => r.rating));
}
