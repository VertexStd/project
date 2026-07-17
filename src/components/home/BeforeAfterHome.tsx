"use client";

import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { BeforeAfterSlider } from "@/components/ui/BeforeAfterSlider";

/** Homepage before/after complexion slider — same portrait both sides. */
export function BeforeAfterHome() {
  return (
    <div className="grid items-center gap-12 lg:grid-cols-2">
      <Reveal>
        <span className="eyebrow">Real results</span>
        <h2 className="font-display text-espresso mt-4 text-4xl leading-tight md:text-5xl">
          Before & After
        </h2>
        <p className="text-taupe mt-4 max-w-md leading-relaxed">
          Luminous Silk Foundation delivers a seamless, skin-like finish that
          photographs beautifully — see the difference for yourself.
        </p>
        <div className="mt-8">
          <Button href="/product/luminous-silk-foundation" variant="secondary">
            Shop foundation
          </Button>
        </div>
      </Reveal>

      <Reveal>
        <BeforeAfterSlider
          slug="luminous-silk-foundation"
          caption="Drag to reveal · Luminous Silk Foundation"
        />
      </Reveal>
    </div>
  );
}
