import type { Undertone } from "@/types";

/**
 * Real, on-device skin-tone analysis. Given the average RGB of a sampled
 * region of skin, derive a depth (1–10) and undertone. No data leaves the
 * browser — the analysis runs entirely on a canvas sample.
 */
export function analyzeRgb(
  r: number,
  g: number,
  b: number,
): {
  depth: number;
  undertone: Undertone;
  hex: string;
} {
  // Perceived luminance (Rec. 709) maps to depth: brighter → fairer.
  const luminance = 0.2126 * r + 0.7152 * g + 0.0722 * b;
  const depth = Math.max(
    1,
    Math.min(10, Math.round(((255 - luminance) / 255) * 9 + 1)),
  );

  // Undertone from the balance of warm (red/yellow) vs cool (blue) channels.
  const warmth = (r + g) / 2 - b;
  let undertone: Undertone;
  if (warmth > 42) undertone = "warm";
  else if (warmth < 26) undertone = "cool";
  else undertone = "neutral";

  const hex = `#${[r, g, b].map((c) => Math.round(c).toString(16).padStart(2, "0")).join("")}`;
  return { depth, undertone, hex };
}

/**
 * Sample the average skin-tone color from an image element by drawing it to a
 * canvas and averaging a central elliptical region (where a face typically is).
 */
export function sampleAverageColor(
  source: CanvasImageSource,
  width: number,
  height: number,
): { r: number; g: number; b: number } | null {
  const canvas = document.createElement("canvas");
  const w = Math.min(240, width);
  const h = Math.round((height / width) * w);
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  if (!ctx) return null;
  ctx.drawImage(source, 0, 0, w, h);

  // Sample a central region to focus on the face.
  const x0 = Math.floor(w * 0.3);
  const x1 = Math.floor(w * 0.7);
  const y0 = Math.floor(h * 0.25);
  const y1 = Math.floor(h * 0.7);

  let r = 0;
  let g = 0;
  let b = 0;
  let count = 0;
  try {
    const data = ctx.getImageData(x0, y0, x1 - x0, y1 - y0).data;
    for (let i = 0; i < data.length; i += 4) {
      const pr = data[i];
      const pg = data[i + 1];
      const pb = data[i + 2];
      // Heuristic skin filter: keep plausible skin pixels only.
      if (pr > 40 && pg > 20 && pb > 10 && pr >= pg && pg >= pb) {
        r += pr;
        g += pg;
        b += pb;
        count++;
      }
    }
  } catch {
    return null;
  }

  if (count < 20) return null;
  return { r: r / count, g: g / count, b: b / count };
}
