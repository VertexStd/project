import { Star } from "lucide-react";
import { cn } from "@/lib/utils";

interface RatingProps {
  value: number;
  count?: number;
  size?: number;
  className?: string;
  showValue?: boolean;
}

/** Read-only star rating with fractional fill and an accessible label. */
export function Rating({
  value,
  count,
  size = 14,
  className,
  showValue = true,
}: RatingProps) {
  const rounded = Math.round(value * 10) / 10;
  return (
    <div
      className={cn("flex items-center gap-2", className)}
      aria-label={`Rated ${rounded} out of 5${count ? ` from ${count} reviews` : ""}`}
    >
      <div className="flex items-center gap-0.5" aria-hidden>
        {Array.from({ length: 5 }).map((_, i) => {
          const fill = Math.max(0, Math.min(1, value - i));
          return (
            <span
              key={i}
              className="relative inline-block"
              style={{ width: size, height: size }}
            >
              <Star
                size={size}
                className="text-nude absolute inset-0"
                strokeWidth={1.5}
              />
              <span
                className="absolute inset-0 overflow-hidden"
                style={{ width: `${fill * 100}%` }}
              >
                <Star
                  size={size}
                  className="text-gold"
                  strokeWidth={1.5}
                  fill="currentColor"
                />
              </span>
            </span>
          );
        })}
      </div>
      {showValue && (
        <span className="text-taupe text-xs">
          {rounded.toFixed(1)}
          {count !== undefined && (
            <span className="text-taupe/70"> ({count.toLocaleString()})</span>
          )}
        </span>
      )}
    </div>
  );
}
