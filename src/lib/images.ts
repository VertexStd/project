/**
 * Editorial art direction system.
 *
 * Rather than depend on remote stock photography (which risks broken images
 * and slower performance), LUMIÈRE ships a deterministic, self-contained
 * visual language: soft duotone gradient fields with grain and light bloom.
 * Every product renders a consistent, premium "campaign still" derived from
 * its own palette — guaranteeing a flawless look offline and a perfect
 * performance budget.
 */

export interface ArtDirection {
  from: string;
  via: string;
  to: string;
  glow: string;
  angle: number;
}

/** Deterministic pseudo-random from a string seed (0..1). */
function seededRandom(seed: string, salt = 0): number {
  let h = 2166136261 ^ salt;
  for (let i = 0; i < seed.length; i++) {
    h = Math.imul(h ^ seed.charCodeAt(i), 16777619);
  }
  return ((h >>> 0) % 10000) / 10000;
}

/** A refined, warm luxury palette to draw gradient fields from. */
const PALETTES: ArtDirection[] = [
  {
    from: "#efe0cf",
    via: "#e3c7b0",
    to: "#c89a8a",
    glow: "#fff4e8",
    angle: 145,
  },
  {
    from: "#f2e7dc",
    via: "#dcc3a8",
    to: "#b08d57",
    glow: "#fff7ec",
    angle: 120,
  },
  {
    from: "#e8d5cc",
    via: "#d3a898",
    to: "#9c6b5e",
    glow: "#ffeede",
    angle: 160,
  },
  {
    from: "#efe9e2",
    via: "#cfc0b0",
    to: "#8a7a6b",
    glow: "#fbf6f0",
    angle: 135,
  },
  {
    from: "#f4e4e0",
    via: "#e0b7ac",
    to: "#c07f72",
    glow: "#fff0ea",
    angle: 150,
  },
  {
    from: "#ece3d4",
    via: "#cbb591",
    to: "#a07d4f",
    glow: "#fdf6e9",
    angle: 110,
  },
  {
    from: "#e6dbe0",
    via: "#c9aab6",
    to: "#8f6b7c",
    glow: "#f8eef3",
    angle: 165,
  },
  {
    from: "#e4e6df",
    via: "#b9c0ac",
    to: "#7d8a6b",
    glow: "#f4f7ee",
    angle: 130,
  },
];

/** Pick a deterministic art direction for a seed (product id/slug). */
export function artFor(seed: string): ArtDirection {
  const index = Math.floor(seededRandom(seed) * PALETTES.length);
  return PALETTES[index];
}

/** Build a small deterministic set of art directions for a product gallery. */
export function galleryArt(seed: string, count = 4): ArtDirection[] {
  return Array.from({ length: count }, (_, i) => {
    const idx = Math.floor(seededRandom(seed, i + 1) * PALETTES.length);
    const base = PALETTES[idx];
    return { ...base, angle: (base.angle + i * 24) % 360 };
  });
}

/** Convert an art direction to a CSS background value. */
export function artToCss(art: ArtDirection): string {
  return `radial-gradient(120% 120% at 30% 20%, ${art.glow} 0%, transparent 45%), linear-gradient(${art.angle}deg, ${art.from} 0%, ${art.via} 52%, ${art.to} 100%)`;
}
