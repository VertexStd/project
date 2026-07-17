import { artFor, artToCss } from "@/lib/images";
import { cn } from "@/lib/utils";

export type Motif = "bottle" | "compact" | "lipstick" | "dropper" | "jar" | "flat";

interface EditorialMediaProps {
  seed: string;
  motif?: Motif;
  label?: string;
  className?: string;
  rounded?: boolean;
  /** Overrides the deterministic gradient with a specific accent color. */
  accent?: string;
}

/**
 * A self-contained editorial "campaign still". Renders a warm duotone gradient
 * field with soft light bloom, film grain, and a minimal product silhouette —
 * a consistent, premium visual that never breaks and needs no network.
 */
export function EditorialMedia({
  seed,
  motif = "bottle",
  label,
  className,
  rounded = true,
  accent,
}: EditorialMediaProps) {
  const art = artFor(seed);
  const background = accent
    ? `radial-gradient(120% 120% at 30% 20%, ${art.glow} 0%, transparent 45%), linear-gradient(${art.angle}deg, ${art.from} 0%, ${accent} 100%)`
    : artToCss(art);

  return (
    <div
      className={cn(
        "bg-sand relative isolate flex items-center justify-center overflow-hidden",
        rounded && "rounded-lg",
        className,
      )}
      style={{ background }}
      role="img"
      aria-label={label ?? "Editorial product still"}
    >
      <div className="bg-grain absolute inset-0 opacity-60" aria-hidden />
      <div
        className="absolute -top-10 -right-10 h-40 w-40 rounded-full opacity-40 blur-2xl"
        style={{ background: art.glow }}
        aria-hidden
      />
      <ProductMotif motif={motif} accent={art.to} />
      {label && (
        <span className="font-display text-espresso/70 absolute bottom-4 left-4 max-w-[70%] text-sm italic">
          {label}
        </span>
      )}
    </div>
  );
}

/** Minimal SVG silhouettes evoking a luxury product without heavy imagery. */
function ProductMotif({ motif, accent }: { motif: Motif; accent: string }) {
  const stroke = "rgba(36,28,23,0.55)";
  const fill = "rgba(255,255,255,0.35)";

  const common = {
    fill,
    stroke,
    strokeWidth: 1.5,
    vectorEffect: "non-scaling-stroke" as const,
  };

  return (
    <svg
      viewBox="0 0 120 160"
      className="relative z-10 h-1/2 w-auto drop-shadow-[0_12px_24px_rgba(36,28,23,0.18)]"
      aria-hidden
    >
      <defs>
        <linearGradient id={`g-${motif}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="rgba(255,255,255,0.6)" />
          <stop offset="100%" stopColor={accent} stopOpacity="0.35" />
        </linearGradient>
      </defs>
      {motif === "bottle" && (
        <>
          <rect x="46" y="8" width="28" height="16" rx="3" {...common} />
          <rect
            x="38"
            y="24"
            width="44"
            height="120"
            rx="10"
            fill={`url(#g-${motif})`}
            stroke={stroke}
            strokeWidth={1.5}
          />
          <line
            x1="38"
            y1="70"
            x2="82"
            y2="70"
            stroke={stroke}
            strokeWidth={1}
            opacity={0.5}
          />
        </>
      )}
      {motif === "dropper" && (
        <>
          <rect x="48" y="4" width="24" height="26" rx="4" {...common} />
          <path
            d="M42 30 h36 v96 a18 18 0 0 1 -18 18 a18 18 0 0 1 -18 -18 z"
            fill={`url(#g-${motif})`}
            stroke={stroke}
            strokeWidth={1.5}
          />
        </>
      )}
      {motif === "lipstick" && (
        <>
          <path d="M50 6 l20 0 l-4 34 l-12 0 z" {...common} />
          <rect x="46" y="40" width="28" height="18" rx="3" {...common} />
          <rect
            x="42"
            y="58"
            width="36"
            height="86"
            rx="6"
            fill={`url(#g-${motif})`}
            stroke={stroke}
            strokeWidth={1.5}
          />
        </>
      )}
      {motif === "compact" && (
        <>
          <ellipse
            cx="60"
            cy="80"
            rx="46"
            ry="46"
            fill={`url(#g-${motif})`}
            stroke={stroke}
            strokeWidth={1.5}
          />
          <ellipse
            cx="60"
            cy="80"
            rx="30"
            ry="30"
            fill={fill}
            stroke={stroke}
            strokeWidth={1}
          />
        </>
      )}
      {motif === "jar" && (
        <>
          <rect x="34" y="20" width="52" height="18" rx="6" {...common} />
          <rect
            x="30"
            y="38"
            width="60"
            height="100"
            rx="14"
            fill={`url(#g-${motif})`}
            stroke={stroke}
            strokeWidth={1.5}
          />
        </>
      )}
      {motif === "flat" && (
        <>
          <rect
            x="24"
            y="40"
            width="72"
            height="80"
            rx="10"
            fill={`url(#g-${motif})`}
            stroke={stroke}
            strokeWidth={1.5}
          />
          <circle
            cx="60"
            cy="80"
            r="18"
            fill={fill}
            stroke={stroke}
            strokeWidth={1}
          />
        </>
      )}
    </svg>
  );
}

/** Pick a motif for a product category. */
export function motifForCategory(category: string): Motif {
  switch (category) {
    case "lips":
      return "lipstick";
    case "skincare":
      return "dropper";
    case "fragrance":
      return "bottle";
    case "eyes":
      return "compact";
    case "sets":
      return "flat";
    default:
      return "jar";
  }
}
