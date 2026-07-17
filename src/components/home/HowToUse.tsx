"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";

const STEPS = [
  {
    key: "conceal",
    label: "Concealer",
    title: "Conceals & corrects",
    body: "Tap onto dark circles and uneven areas. The silk texture melts in without settling into fine lines.",
  },
  {
    key: "blend",
    label: "Blender",
    title: "Seamlessly blended",
    body: "Diffuse with our blending brush using pressing motions — a flawless, airbrushed finish in seconds.",
  },
  {
    key: "lip",
    label: "Lipstick",
    title: "Defines your pout",
    body: "Outline and fill with a velvet matte shade. Buildable pigment that stays comfortable all day.",
  },
  {
    key: "blush",
    label: "Blush",
    title: "Warms the cheek",
    body: "Sweep cloud blush onto the apple of the cheek for a lit-from-within glow.",
  },
  {
    key: "powder",
    label: "Powder",
    title: "Sets for hours",
    body: "Lock everything in with a whisper of setting powder. Your look stays fresh from morning to evening.",
  },
];

/** ZERO-style step-by-step "How to use" ritual guide. */
export function HowToUse() {
  const [active, setActive] = useState(0);
  const step = STEPS[active];

  return (
    <div className="text-center">
      <Reveal>
        <span className="eyebrow">The ritual</span>
        <h2 className="font-display text-espresso mt-4 text-4xl leading-tight md:text-5xl">
          How to use the LUMIÈRE Edit
        </h2>
        <p className="text-taupe mx-auto mt-4 max-w-lg text-sm">
          Five steps to a complete complexion — formulated for convenience,
          refined for luxury.
        </p>
      </Reveal>

      <div className="mt-10 flex flex-wrap justify-center gap-2">
        {STEPS.map((s, i) => (
          <button
            key={s.key}
            type="button"
            onClick={() => setActive(i)}
            aria-pressed={active === i}
            className={cn(
              "rounded-full px-5 py-2.5 text-[0.65rem] tracking-[0.2em] uppercase transition-all duration-300",
              active === i
                ? "bg-espresso text-cream"
                : "border-line text-cocoa hover:border-espresso border",
            )}
          >
            {s.label}
          </button>
        ))}
      </div>

      <Reveal key={step.key} className="mx-auto mt-10 max-w-xl">
        <h3 className="font-display text-espresso text-2xl">{step.title}</h3>
        <p className="text-taupe mt-3 leading-relaxed">{step.body}</p>
      </Reveal>

      <div className="mt-10">
        <Button href="/shop?category=face" variant="dark">
          Shop the edit <ArrowRight size={16} />
        </Button>
      </div>
    </div>
  );
}
