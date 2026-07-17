import type {
  Product,
  ProductCategory,
  Review,
  Shade,
  Undertone,
} from "@/types";

/** Generate a spread of realistic reviews for a product. */
function buildReviews(seed: number, rating: number): Review[] {
  const authors = [
    ["Isabelle R.", "#c89a8a"],
    ["Naomi K.", "#8a7a6b"],
    ["Priya S.", "#b08d57"],
    ["Camille D.", "#9c6b5e"],
    ["Mei L.", "#c07f72"],
    ["Sofia A.", "#a07d4f"],
  ];
  const titles = [
    "My new signature",
    "Worth every penny",
    "Editorial-level finish",
    "Beautiful on mature skin",
    "The wear time is unreal",
    "Compliments all day",
  ];
  const bodies = [
    "The texture melts into skin and never settles into fine lines. It photographs beautifully and feels weightless through a full day.",
    "I've repurchased three times now. The finish is refined, never cakey, and the shade range is genuinely inclusive.",
    "This replaced a product twice the price. Pigment is buildable and the longevity is exceptional even in humidity.",
    "Feels like a treatment as much as makeup. My skin looks healthier after weeks of use, not just covered.",
    "The applicator and packaging feel like a true luxury object. A joy to reach for every morning.",
  ];
  return Array.from({ length: 5 }, (_, i) => {
    const a = authors[(seed + i) % authors.length];
    return {
      id: `rev_${seed}_${i}`,
      author: a[0],
      avatarColor: a[1],
      rating: Math.max(4, Math.round(rating + (i % 2 === 0 ? 0 : -1))),
      title: titles[(seed + i) % titles.length],
      body: bodies[(seed + i) % bodies.length],
      date: `2026-0${(i % 6) + 1}-1${i}`,
      verified: i !== 3,
      helpful: 8 + ((seed * (i + 3)) % 120),
      hasVideo: i === 0 || i === 2,
    };
  });
}

/** Build a foundation-style 24-shade range. */
function foundationShades(): Shade[] {
  const tones: { name: string; hex: string; undertone: Undertone }[] = [
    { name: "Porcelain", hex: "#f3ddc9", undertone: "cool" },
    { name: "Alabaster", hex: "#f0d6bd", undertone: "neutral" },
    { name: "Ivory", hex: "#eccdaf", undertone: "warm" },
    { name: "Shell", hex: "#e8c4a3", undertone: "cool" },
    { name: "Vanilla", hex: "#e3bb96", undertone: "neutral" },
    { name: "Buff", hex: "#dcae86", undertone: "warm" },
    { name: "Sand", hex: "#d3a074", undertone: "neutral" },
    { name: "Golden", hex: "#c8925f", undertone: "warm" },
    { name: "Honey", hex: "#bd8452", undertone: "warm" },
    { name: "Amber", hex: "#b0743f", undertone: "neutral" },
    { name: "Caramel", hex: "#a2652f", undertone: "warm" },
    { name: "Chestnut", hex: "#8f5626", undertone: "cool" },
    { name: "Praline", hex: "#7d4a20", undertone: "neutral" },
    { name: "Mocha", hex: "#6b3d1b", undertone: "warm" },
    { name: "Espresso", hex: "#5a3216", undertone: "cool" },
    { name: "Cacao", hex: "#472712", undertone: "neutral" },
  ];
  return tones.map((t, i) => ({
    id: `shade_${i}`,
    name: t.name,
    hex: t.hex,
    undertone: t.undertone,
    depth: Math.round(1 + (i / (tones.length - 1)) * 9),
    inStock: i % 7 !== 0,
  }));
}

/** Build a lip-color shade family. */
function lipShades(): Shade[] {
  const tones: { name: string; hex: string; undertone: Undertone }[] = [
    { name: "Bare Silk", hex: "#c98d7f", undertone: "neutral" },
    { name: "Rosewood", hex: "#a85c54", undertone: "cool" },
    { name: "Terracotta", hex: "#b5573a", undertone: "warm" },
    { name: "Brick", hex: "#93412f", undertone: "warm" },
    { name: "Crimson", hex: "#9c1f2b", undertone: "cool" },
    { name: "Merlot", hex: "#6e1f2c", undertone: "cool" },
    { name: "Mauve Hour", hex: "#8a5a63", undertone: "neutral" },
    { name: "Spiced Nude", hex: "#b07156", undertone: "warm" },
  ];
  return tones.map((t, i) => ({
    id: `lip_${i}`,
    name: t.name,
    hex: t.hex,
    undertone: t.undertone,
    depth: 4 + (i % 5),
    inStock: true,
  }));
}

interface Seed {
  slug: string;
  name: string;
  subtitle: string;
  category: ProductCategory;
  collection: string;
  price: number;
  compareAtPrice?: number;
  rating: number;
  reviewCount: number;
  description: string;
  story: string;
  badges: string[];
  finish?: Product["finish"];
  coverage?: Product["coverage"];
  shades?: Shade[];
  benefits: string[];
  howToUse: string[];
  ingredients: Product["ingredients"];
  clinicalResults?: Product["clinicalResults"];
  inventory: number;
  suitableFor: Product["suitableFor"];
  concerns: string[];
  tags: string[];
  bestseller?: boolean;
  isNew?: boolean;
  limited?: boolean;
}

const SEEDS: Seed[] = [
  {
    slug: "luminous-silk-foundation",
    name: "Luminous Silk Foundation",
    subtitle: "Weightless radiant-matte coverage",
    category: "face",
    collection: "The Complexion Edit",
    price: 68,
    rating: 4.8,
    reviewCount: 2417,
    description:
      "A second-skin foundation that diffuses imperfections while letting your natural luminosity show through. Buildable from a sheer veil to full, breathable coverage.",
    story:
      "Developed over three years with a soft-focus pigment technology, Luminous Silk blurs without masking — the way light behaves on truly healthy skin.",
    badges: ["Bestseller", "24-Shade Range", "Dermatologist Tested"],
    finish: "radiant",
    coverage: "medium",
    shades: foundationShades(),
    benefits: [
      "Blurs pores and fine lines instantly",
      "Hydrating hyaluronic complex for all-day comfort",
      "Transfer-resistant, up to 16-hour wear",
      "Non-comedogenic and fragrance-free",
    ],
    howToUse: [
      "Start with a single pump at the center of the face.",
      "Blend outward with a damp sponge or brush.",
      "Layer only where more coverage is desired.",
      "Set with a light dusting of powder if preferred.",
    ],
    ingredients: [
      {
        name: "Hyaluronic Acid",
        purpose: "Deep hydration and plumping",
        highlight: true,
      },
      {
        name: "Niacinamide",
        purpose: "Evens tone and refines texture",
        highlight: true,
      },
      { name: "Vitamin E", purpose: "Antioxidant protection" },
      {
        name: "Soft-Focus Silica",
        purpose: "Optical blurring of imperfections",
      },
    ],
    clinicalResults: [
      {
        stat: "96%",
        label: "saw blurred imperfections",
        detail: "after first application",
      },
      {
        stat: "91%",
        label: "reported all-day comfort",
        detail: "in a 4-week study",
      },
      {
        stat: "16h",
        label: "measured wear time",
        detail: "clinically validated",
      },
    ],
    inventory: 42,
    suitableFor: ["normal", "dry", "combination"],
    concerns: ["uneven-tone", "pores", "dullness"],
    tags: ["foundation", "complexion", "radiant"],
    bestseller: true,
  },
  {
    slug: "velvet-matte-lip",
    name: "Velvet Matte Lip Color",
    subtitle: "Cushiony full-pigment matte",
    category: "lips",
    collection: "Maison Lip",
    price: 34,
    rating: 4.7,
    reviewCount: 1893,
    description:
      "A weightless matte that feels like a whisper and wears like couture. Saturated pigment glides on in one stroke and stays comfortable for hours.",
    story:
      "Our lip artists wanted matte without compromise — no drag, no drought. A whipped-cream base makes the impossible feel effortless.",
    badges: ["Cult Favorite", "8-Hour Wear", "Vegan"],
    finish: "matte",
    shades: lipShades(),
    benefits: [
      "One-stroke full pigment",
      "Non-drying whipped formula",
      "Comfortable, flexible matte film",
      "Vegan and cruelty-free",
    ],
    howToUse: [
      "Line lips to define the shape.",
      "Apply from the center outward.",
      "Blot and reapply for an intensified stain.",
    ],
    ingredients: [
      {
        name: "Shea Butter",
        purpose: "Softens and conditions",
        highlight: true,
      },
      { name: "Vitamin E", purpose: "Antioxidant care" },
      { name: "Jojoba Esters", purpose: "Weightless slip" },
    ],
    inventory: 88,
    suitableFor: ["normal", "combination", "oily", "dry"],
    concerns: ["longevity"],
    tags: ["lipstick", "matte", "lips"],
    bestseller: true,
  },
  {
    slug: "cloud-blush-liquid",
    name: "Cloud Blush",
    subtitle: "Soft-focus liquid flush",
    category: "face",
    collection: "The Complexion Edit",
    price: 29,
    rating: 4.6,
    reviewCount: 1204,
    description:
      "A gel-cream blush that melts into skin for a lit-from-within flush. A little awakens the whole face; a lot creates a modern monochrome look.",
    story:
      "Inspired by the natural warmth of a morning walk, Cloud Blush gives dimension the way real circulation does.",
    badges: ["New", "Buildable", "Skin-Loving"],
    finish: "dewy",
    shades: [
      {
        id: "b0",
        name: "Peony",
        hex: "#e0a0a0",
        undertone: "cool",
        depth: 3,
        inStock: true,
      },
      {
        id: "b1",
        name: "Apricot",
        hex: "#e8a071",
        undertone: "warm",
        depth: 4,
        inStock: true,
      },
      {
        id: "b2",
        name: "Rosewater",
        hex: "#d98a8f",
        undertone: "neutral",
        depth: 3,
        inStock: true,
      },
      {
        id: "b3",
        name: "Terra",
        hex: "#c06a4f",
        undertone: "warm",
        depth: 6,
        inStock: true,
      },
    ],
    benefits: [
      "Seamless gel-to-powder finish",
      "Infused with squalane",
      "Long-wear, non-patchy",
    ],
    howToUse: [
      "Dot onto the apples of the cheeks.",
      "Tap and blend with fingertips before it sets.",
      "Layer for a bolder wash of color.",
    ],
    ingredients: [
      { name: "Squalane", purpose: "Lightweight moisture", highlight: true },
      { name: "Raspberry Extract", purpose: "Antioxidant glow" },
    ],
    inventory: 63,
    suitableFor: ["normal", "dry", "combination", "sensitive"],
    concerns: ["dullness"],
    tags: ["blush", "cheeks", "dewy"],
    isNew: true,
  },
  {
    slug: "midnight-serum",
    name: "Midnight Renewal Serum",
    subtitle: "Overnight resurfacing concentrate",
    category: "skincare",
    collection: "Laboratoire",
    price: 92,
    compareAtPrice: 110,
    rating: 4.9,
    reviewCount: 3320,
    description:
      "A potent yet gentle overnight serum that resurfaces, hydrates, and rebuilds while you sleep. Wake to visibly smoother, more even skin.",
    story:
      "Formulated with encapsulated retinal and a peptide matrix, Midnight works with your skin's circadian rhythm for renewal without irritation.",
    badges: ["Award Winner", "Clinically Proven", "Fragrance-Free"],
    benefits: [
      "Encapsulated retinal for gentle resurfacing",
      "5-peptide matrix supports firmness",
      "Ceramides restore the moisture barrier",
      "Suitable for sensitive skin",
    ],
    howToUse: [
      "Apply 3–4 drops to clean, dry skin at night.",
      "Follow with a moisturizer to seal.",
      "Always wear SPF the following morning.",
    ],
    ingredients: [
      {
        name: "Encapsulated Retinal",
        purpose: "Resurfacing and renewal",
        highlight: true,
      },
      { name: "Peptide Matrix", purpose: "Supports firmness", highlight: true },
      { name: "Ceramide NP", purpose: "Barrier repair" },
      { name: "Squalane", purpose: "Hydration" },
    ],
    clinicalResults: [
      { stat: "89%", label: "smoother texture", detail: "after 4 weeks" },
      { stat: "84%", label: "more even tone", detail: "after 8 weeks" },
      {
        stat: "0",
        label: "reported irritation",
        detail: "in sensitivity trial",
      },
    ],
    inventory: 21,
    suitableFor: ["normal", "dry", "combination", "sensitive", "oily"],
    concerns: ["fine-lines", "uneven-tone", "dullness", "texture"],
    tags: ["serum", "skincare", "retinal", "anti-aging"],
    bestseller: true,
  },
  {
    slug: "halo-glow-highlighter",
    name: "Halo Glow Highlighter",
    subtitle: "Liquid light in a bottle",
    category: "face",
    collection: "The Complexion Edit",
    price: 32,
    rating: 4.7,
    reviewCount: 980,
    description:
      "A finely-milled liquid highlighter that catches light like satin, never glitter. Wear alone for a wet gleam or mix into foundation for all-over glow.",
    story:
      "We chased the exact quality of golden-hour light and captured it in a fluid pearl.",
    badges: ["Editor's Pick", "Buildable"],
    finish: "radiant",
    shades: [
      {
        id: "h0",
        name: "Moonstone",
        hex: "#f2e2d0",
        undertone: "cool",
        depth: 2,
        inStock: true,
      },
      {
        id: "h1",
        name: "Champagne",
        hex: "#e9cfa5",
        undertone: "warm",
        depth: 3,
        inStock: true,
      },
      {
        id: "h2",
        name: "Bronze Hour",
        hex: "#c99566",
        undertone: "warm",
        depth: 6,
        inStock: true,
      },
    ],
    benefits: [
      "Finely-milled, never glittery",
      "Skin-care infused base",
      "Mixable and buildable",
    ],
    howToUse: [
      "Apply to the high points of the face.",
      "Blend edges with a fingertip.",
      "Mix a drop into foundation for lit-from-within skin.",
    ],
    ingredients: [
      { name: "Squalane", purpose: "Smooth application", highlight: true },
      { name: "Light-Reflecting Pearls", purpose: "Satin luminosity" },
    ],
    inventory: 57,
    suitableFor: ["normal", "dry", "combination"],
    concerns: ["dullness"],
    tags: ["highlighter", "glow", "complexion"],
  },
  {
    slug: "atelier-eyeshadow-palette",
    name: "Atelier Eyeshadow Palette",
    subtitle: "Twelve editorial neutrals",
    category: "eyes",
    collection: "Maison Eyes",
    price: 58,
    rating: 4.8,
    reviewCount: 1442,
    description:
      "Twelve buttery, pigment-rich shades — from soft-lit mattes to liquid-foil sparkles — curated to build every look from bare to bold.",
    story:
      "A palette designed like a painter's tray: warm and cool neutrals that flatter every eye color and skin tone.",
    badges: ["12 Shades", "Bestseller"],
    finish: "satin",
    benefits: [
      "Buttery, blendable formula",
      "High pigment, low fallout",
      "Mix of matte and shimmer",
    ],
    howToUse: [
      "Sweep a transition shade through the crease.",
      "Pack color onto the lid with a flat brush.",
      "Deepen the outer corner and blend.",
    ],
    ingredients: [
      {
        name: "Mineral Pigments",
        purpose: "True-to-pan color",
        highlight: true,
      },
      { name: "Silica Microspheres", purpose: "Seamless blending" },
    ],
    inventory: 34,
    suitableFor: ["normal", "oily", "combination", "dry"],
    concerns: [],
    tags: ["eyeshadow", "palette", "eyes"],
    bestseller: true,
  },
  {
    slug: "precision-liquid-liner",
    name: "Precision Liquid Liner",
    subtitle: "Ink-black, all-day wing",
    category: "eyes",
    collection: "Maison Eyes",
    price: 26,
    rating: 4.6,
    reviewCount: 760,
    description:
      "A flexible micro-brush and saturated ink deliver a crisp wing from hairline-fine to bold — smudge-proof for up to 24 hours.",
    story: "Engineered with calligraphers in mind: total control, zero skips.",
    badges: ["24-Hour Wear", "Waterproof"],
    finish: "matte",
    benefits: [
      "Flexible micro-brush",
      "Intense one-pass pigment",
      "Waterproof and smudge-proof",
    ],
    howToUse: [
      "Rest the brush at the lash line.",
      "Draw a thin line toward the outer corner.",
      "Flick upward to create the wing, then fill.",
    ],
    ingredients: [
      {
        name: "Film-Forming Polymers",
        purpose: "Long-wear hold",
        highlight: true,
      },
    ],
    inventory: 120,
    suitableFor: ["normal", "oily", "combination", "dry", "sensitive"],
    concerns: ["longevity"],
    tags: ["eyeliner", "liner", "eyes"],
  },
  {
    slug: "silk-lengthening-mascara",
    name: "Silk Lengthening Mascara",
    subtitle: "Weightless, clump-free length",
    category: "eyes",
    collection: "Maison Eyes",
    price: 28,
    rating: 4.5,
    reviewCount: 1120,
    description:
      "A tapered brush and silk-protein formula separate and extend each lash for a fluttery, natural-looking length that never flakes.",
    story:
      "Silk proteins condition as they lengthen — lashes look longer and feel softer.",
    badges: ["Clump-Free", "Conditioning"],
    finish: "natural",
    benefits: [
      "Buildable length",
      "Conditioning silk proteins",
      "Flake-free wear",
    ],
    howToUse: [
      "Wiggle the brush at the base of the lashes.",
      "Sweep upward to the tips.",
      "Layer for more drama.",
    ],
    ingredients: [
      {
        name: "Silk Proteins",
        purpose: "Conditioning length",
        highlight: true,
      },
    ],
    inventory: 95,
    suitableFor: ["normal", "oily", "combination", "dry", "sensitive"],
    concerns: [],
    tags: ["mascara", "lashes", "eyes"],
  },
  {
    slug: "rose-hydra-cream",
    name: "Rose Hydra Cream",
    subtitle: "72-hour moisture cushion",
    category: "skincare",
    collection: "Laboratoire",
    price: 74,
    rating: 4.8,
    reviewCount: 2010,
    description:
      "A cloud-soft cream that floods skin with 72-hour hydration and leaves a plump, cushiony finish — the perfect canvas for makeup.",
    story:
      "Damask rose and a triple-hyaluronic complex restore bounce and comfort.",
    badges: ["72-Hour Hydration", "Barrier-Safe"],
    benefits: [
      "Triple-weight hyaluronic acid",
      "Damask rose soothing extract",
      "Non-greasy cushion finish",
    ],
    howToUse: [
      "Warm a pearl-sized amount between fingertips.",
      "Press into cleansed skin morning and night.",
    ],
    ingredients: [
      {
        name: "Triple Hyaluronic Acid",
        purpose: "Multi-depth hydration",
        highlight: true,
      },
      { name: "Damask Rose", purpose: "Soothing and toning" },
      { name: "Ceramides", purpose: "Barrier support" },
    ],
    clinicalResults: [
      {
        stat: "72h",
        label: "continuous hydration",
        detail: "single application",
      },
      { stat: "93%", label: "skin felt plumper", detail: "after 1 week" },
    ],
    inventory: 48,
    suitableFor: ["dry", "normal", "sensitive", "combination"],
    concerns: ["dryness", "fine-lines", "dullness"],
    tags: ["moisturizer", "skincare", "hydration"],
  },
  {
    slug: "eau-de-lumiere",
    name: "Eau de Lumière",
    subtitle: "Warm amber & white florals",
    category: "fragrance",
    collection: "Le Parfum",
    price: 128,
    rating: 4.9,
    reviewCount: 640,
    description:
      "A luminous eau de parfum built on warm amber, jasmine sambac, and a whisper of vanilla orchid — intimate, radiant, and unmistakably you.",
    story: "Composed in Grasse, Eau de Lumière is the scent of light on skin.",
    badges: ["Signature Scent", "Eau de Parfum"],
    benefits: [
      "Long-lasting eau de parfum",
      "Composed in Grasse, France",
      "Refillable flacon",
    ],
    howToUse: [
      "Spray onto pulse points.",
      "Layer with the body cream for longevity.",
    ],
    ingredients: [
      {
        name: "Jasmine Sambac",
        purpose: "Radiant floral heart",
        highlight: true,
      },
      { name: "Amber Accord", purpose: "Warm, lasting base" },
      { name: "Vanilla Orchid", purpose: "Soft sweetness" },
    ],
    inventory: 30,
    suitableFor: ["normal", "dry", "combination", "oily", "sensitive"],
    concerns: [],
    tags: ["fragrance", "perfume", "amber"],
    limited: true,
  },
  {
    slug: "sculpt-contour-stick",
    name: "Sculpt Contour Stick",
    subtitle: "Cream-to-skin dimension",
    category: "face",
    collection: "The Complexion Edit",
    price: 30,
    rating: 4.5,
    reviewCount: 712,
    description:
      "A creamy, blendable contour that mimics the look of natural shadow. Warm and neutral tones sculpt without muddiness.",
    story:
      "Cool-toned taupes create believable shadow — the secret of the pros.",
    badges: ["Buildable", "Blendable"],
    finish: "natural",
    shades: [
      {
        id: "c0",
        name: "Fair Taupe",
        hex: "#b89676",
        undertone: "cool",
        depth: 3,
        inStock: true,
      },
      {
        id: "c1",
        name: "Medium Taupe",
        hex: "#9a7350",
        undertone: "neutral",
        depth: 5,
        inStock: true,
      },
      {
        id: "c2",
        name: "Deep Cocoa",
        hex: "#6f4a2c",
        undertone: "warm",
        depth: 8,
        inStock: true,
      },
    ],
    benefits: [
      "Cream-to-powder finish",
      "Cool undertones for real shadow",
      "Effortless blending",
    ],
    howToUse: [
      "Draw along the hollows of the cheeks and jaw.",
      "Blend upward with a brush or sponge.",
    ],
    ingredients: [
      { name: "Vitamin E", purpose: "Smooth application", highlight: true },
    ],
    inventory: 66,
    suitableFor: ["normal", "oily", "combination", "dry"],
    concerns: [],
    tags: ["contour", "complexion", "sculpt"],
  },
  {
    slug: "the-icons-set",
    name: "The Icons Gift Set",
    subtitle: "Five hero minis, one atelier box",
    category: "sets",
    collection: "Gifting",
    price: 96,
    compareAtPrice: 140,
    rating: 4.9,
    reviewCount: 388,
    description:
      "A curated wardrobe of our five most-loved heroes in travel-luxe minis, presented in a keepsake atelier box with a satin ribbon.",
    story: "The perfect introduction — or the most generous gift.",
    badges: ["Save 31%", "Gift-Ready", "Limited"],
    benefits: [
      "Five bestselling minis",
      "Keepsake magnetic box",
      "Complimentary gift wrapping",
    ],
    howToUse: ["A complete routine from prep to finish, curated for you."],
    ingredients: [
      {
        name: "Curated Assortment",
        purpose: "Five hero formulas",
        highlight: true,
      },
    ],
    inventory: 18,
    suitableFor: ["normal", "dry", "combination", "oily", "sensitive"],
    concerns: [],
    tags: ["set", "gift", "bundle"],
    limited: true,
  },
];

/** Fully-hydrated product catalog. */
export const PRODUCTS: Product[] = SEEDS.map((s, i) => ({
  id: `prod_${i + 1}`,
  slug: s.slug,
  name: s.name,
  subtitle: s.subtitle,
  category: s.category,
  collection: s.collection,
  price: s.price,
  compareAtPrice: s.compareAtPrice,
  currency: "USD",
  rating: s.rating,
  reviewCount: s.reviewCount,
  description: s.description,
  story: s.story,
  images: [s.slug, `${s.slug}-2`, `${s.slug}-3`, `${s.slug}-4`],
  badges: s.badges,
  bestseller: s.bestseller,
  isNew: s.isNew,
  limited: s.limited,
  finish: s.finish,
  coverage: s.coverage,
  shades: s.shades,
  benefits: s.benefits,
  howToUse: s.howToUse,
  ingredients: s.ingredients,
  clinicalResults: s.clinicalResults,
  reviews: buildReviews(i + 1, s.rating),
  qanda: [
    {
      id: `qa_${i}_0`,
      question: "Is this suitable for sensitive skin?",
      answer:
        "Yes — this formula is fragrance-free where noted and dermatologist tested. We always recommend patch-testing new products.",
      author: "LUMIÈRE Beauty Advisor",
      date: "2026-05-12",
    },
    {
      id: `qa_${i}_1`,
      question: "How long does one product last?",
      answer:
        "With daily use, most customers find a single product lasts three to four months.",
      author: "LUMIÈRE Beauty Advisor",
      date: "2026-04-02",
    },
  ],
  inventory: s.inventory,
  suitableFor: s.suitableFor,
  concerns: s.concerns,
  tags: s.tags,
}));

export function getProductBySlug(slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}

export function getProductById(id: string): Product | undefined {
  return PRODUCTS.find((p) => p.id === id);
}

export function getProductsByCategory(category: ProductCategory): Product[] {
  return PRODUCTS.filter((p) => p.category === category);
}

export function getBestsellers(): Product[] {
  return PRODUCTS.filter((p) => p.bestseller);
}

export function getRelated(product: Product, count = 4): Product[] {
  const sameCategory = PRODUCTS.filter(
    (p) => p.id !== product.id && p.category === product.category,
  );
  const others = PRODUCTS.filter((p) => p.id !== product.id);
  const deduped = Array.from(
    new Map([...sameCategory, ...others].map((p) => [p.id, p])).values(),
  );
  return deduped.slice(0, count);
}

export const CATEGORIES: { key: ProductCategory; label: string }[] = [
  { key: "face", label: "Face" },
  { key: "eyes", label: "Eyes" },
  { key: "lips", label: "Lips" },
  { key: "skincare", label: "Skincare" },
  { key: "fragrance", label: "Fragrance" },
  { key: "sets", label: "Gift Sets" },
];
