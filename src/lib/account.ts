import type { Order, RewardTier, TierDefinition } from "@/types";

export const CUSTOMER = {
  name: "Amara Laurent",
  firstName: "Amara",
  email: "amara@example.com",
  memberSince: "2024",
};

export const TIERS: TierDefinition[] = [
  {
    tier: "Bronze",
    minPoints: 0,
    accent: "#c08457",
    perks: ["Welcome gift", "Birthday treat", "Early sale access"],
  },
  {
    tier: "Silver",
    minPoints: 500,
    accent: "#b9bcc2",
    perks: [
      "All Bronze perks",
      "Free standard shipping",
      "Double-point events",
    ],
  },
  {
    tier: "Gold",
    minPoints: 1500,
    accent: "#c9a877",
    perks: [
      "All Silver perks",
      "Free express shipping",
      "Exclusive products",
      "15% VIP discount",
    ],
  },
  {
    tier: "Diamond",
    minPoints: 4000,
    accent: "#bcd6df",
    perks: [
      "All Gold perks",
      "Personal concierge",
      "First access to launches",
      "Complimentary gifting",
    ],
  },
];

export function tierForPoints(points: number): TierDefinition {
  return [...TIERS].reverse().find((t) => points >= t.minPoints) ?? TIERS[0];
}

export function nextTier(points: number): TierDefinition | null {
  return TIERS.find((t) => t.minPoints > points) ?? null;
}

export const ORDERS: Order[] = [
  {
    id: "LUM-24815",
    date: "2026-07-02",
    status: "out-for-delivery",
    total: 162,
    items: [
      {
        name: "Luminous Silk Foundation",
        quantity: 1,
        image: "luminous-silk-foundation",
      },
      { name: "Midnight Renewal Serum", quantity: 1, image: "midnight-serum" },
    ],
    tracking: [
      { label: "Order placed", complete: true },
      { label: "Processing", complete: true },
      { label: "Shipped", complete: true },
      { label: "Out for delivery", complete: true },
      { label: "Delivered", complete: false },
    ],
  },
  {
    id: "LUM-24790",
    date: "2026-06-18",
    status: "delivered",
    total: 96,
    items: [
      { name: "The Icons Gift Set", quantity: 1, image: "the-icons-set" },
    ],
    tracking: [
      { label: "Order placed", complete: true },
      { label: "Processing", complete: true },
      { label: "Shipped", complete: true },
      { label: "Out for delivery", complete: true },
      { label: "Delivered", complete: true },
    ],
  },
  {
    id: "LUM-24710",
    date: "2026-05-29",
    status: "delivered",
    total: 62,
    items: [
      {
        name: "Velvet Matte Lip Color",
        quantity: 1,
        image: "velvet-matte-lip",
      },
      { name: "Cloud Blush", quantity: 1, image: "cloud-blush-liquid" },
    ],
    tracking: [
      { label: "Order placed", complete: true },
      { label: "Processing", complete: true },
      { label: "Shipped", complete: true },
      { label: "Out for delivery", complete: true },
      { label: "Delivered", complete: true },
    ],
  },
];

export const ADDRESSES = [
  {
    id: "addr1",
    label: "Home",
    name: "Amara Laurent",
    line: "128 Rue Saint-Honoré",
    city: "Paris",
    region: "Île-de-France",
    zip: "75001",
    country: "France",
    default: true,
  },
  {
    id: "addr2",
    label: "Studio",
    name: "Amara Laurent",
    line: "45 Greene Street, 4F",
    city: "New York",
    region: "NY",
    zip: "10013",
    country: "United States",
    default: false,
  },
];

export const SUBSCRIPTIONS = [
  {
    id: "sub1",
    product: "Midnight Renewal Serum",
    cadence: "Every 2 months",
    next: "2026-08-14",
    price: 92,
  },
  {
    id: "sub2",
    product: "Rose Hydra Cream",
    cadence: "Every 3 months",
    next: "2026-09-01",
    price: 74,
  },
];

export const SAVED_ROUTINES = [
  {
    id: "r1",
    name: "Morning Radiance",
    steps: [
      "Rose Hydra Cream",
      "Luminous Silk Foundation",
      "Halo Glow Highlighter",
      "Cloud Blush",
    ],
  },
  {
    id: "r2",
    name: "Evening Renewal",
    steps: ["Gentle Cleanse", "Midnight Renewal Serum", "Rose Hydra Cream"],
  },
];

export const BEAUTY_PROFILE = {
  skinType: "Combination",
  undertone: "Warm",
  tone: "Medium",
  concerns: ["Fine lines", "Uneven tone", "Dullness"],
  shadeMatch: "Sand (Luminous Silk)",
  favoriteFinish: "Radiant",
};

export const TIER_LABELS: RewardTier[] = [
  "Bronze",
  "Silver",
  "Gold",
  "Diamond",
];
