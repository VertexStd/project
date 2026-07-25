import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Reveal } from "@/components/ui/Reveal";

interface SectionHeaderProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
}

/** Consistent editorial section heading. */
export function SectionHeader({
  eyebrow,
  title,
  description,
  align = "left",
  className,
}: SectionHeaderProps) {
  return (
    <Reveal
      className={cn(
        "flex flex-col gap-4",
        align === "center" && "items-center text-center",
        className,
      )}
    >
      {eyebrow && <span className="eyebrow">{eyebrow}</span>}
      <h2 className="font-display text-espresso max-w-3xl text-4xl leading-[1.05] text-balance md:text-5xl">
        {title}
      </h2>
      {description && (
        <p className="text-taupe max-w-xl text-base leading-relaxed text-balance">
          {description}
        </p>
      )}
    </Reveal>
  );
}

/** Vertical rhythm wrapper. */
export function Section({
  children,
  className,
  id,
}: {
  children: ReactNode;
  className?: string;
  id?: string;
}) {
  return (
    <section id={id} className={cn("w-full min-w-0 py-16 md:py-28", className)}>
      {children}
    </section>
  );
}
