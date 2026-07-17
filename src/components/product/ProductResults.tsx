"use client";

import type { Product } from "@/types";
import { Reveal } from "@/components/ui/Reveal";
import { BeforeAfterSlider } from "@/components/ui/BeforeAfterSlider";

export function ProductResults({ product }: { product: Product }) {
  return (
    <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
      {product.clinicalResults && (
        <Reveal>
          <span className="eyebrow">Clinically proven</span>
          <h2 className="font-display text-espresso mt-4 text-4xl">
            Results you can see
          </h2>
          <p className="text-taupe mt-3 max-w-md">
            Independently tested in consumer and clinical trials.
          </p>
          <div className="mt-10 grid gap-8 sm:grid-cols-3">
            {product.clinicalResults.map((result) => (
              <div key={result.label}>
                <p className="font-display text-espresso text-5xl">
                  {result.stat}
                </p>
                <p className="text-cocoa mt-2 text-sm font-medium">
                  {result.label}
                </p>
                <p className="text-taupe mt-1 text-xs">{result.detail}</p>
              </div>
            ))}
          </div>
        </Reveal>
      )}

      <Reveal>
        <BeforeAfterSlider
          slug={product.slug}
          caption={`Drag to reveal · ${product.name}`}
        />
      </Reveal>
    </div>
  );
}
