import { cn } from "@/lib/utils";

type Tone = "default" | "gold" | "dark" | "new" | "outline";

const TONES: Record<Tone, string> = {
  default: "bg-champagne/60 text-cocoa",
  gold: "gradient-gold text-espresso",
  dark: "bg-espresso text-cream",
  new: "bg-success/15 text-success",
  outline: "border border-espresso/20 text-cocoa",
};

export function Badge({
  children,
  tone = "default",
  className,
}: {
  children: React.ReactNode;
  tone?: Tone;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-3 py-1 text-[0.6rem] font-medium uppercase tracking-[0.2em]",
        TONES[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}
