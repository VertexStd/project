"use client";

import { useState } from "react";
import { Check, Gift } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { cn, formatPrice } from "@/lib/utils";

const AMOUNTS = [25, 50, 100, 150, 250];
const DESIGNS = [
  { id: "gold", name: "Gilded", css: "linear-gradient(135deg,#b08d57,#c9a877,#e7d9c4)" },
  { id: "blush", name: "Blush", css: "linear-gradient(135deg,#c89a8a,#e8cdc4,#f2e7dc)" },
  { id: "noir", name: "Noir", css: "linear-gradient(135deg,#241c17,#4a3c31,#8a7a6b)" },
];

export function GiftCards() {
  const [amount, setAmount] = useState(50);
  const [custom, setCustom] = useState("");
  const [design, setDesign] = useState(DESIGNS[0]);
  const [added, setAdded] = useState(false);

  const value = custom ? Number(custom) : amount;

  return (
    <div className="grid gap-12 lg:grid-cols-2 lg:items-start">
      {/* Preview */}
      <div className="lg:sticky lg:top-28">
        <div
          className="relative flex aspect-[8/5] flex-col justify-between overflow-hidden rounded-lg p-8 text-cream shadow-lift"
          style={{ background: design.css }}
        >
          <div className="absolute inset-0 bg-grain opacity-40" />
          <div className="relative flex items-center justify-between">
            <span className="font-display text-3xl tracking-[0.2em]">LUMIÈRE</span>
            <Gift size={24} />
          </div>
          <div className="relative">
            <p className="text-xs uppercase tracking-[0.3em] opacity-80">Gift card</p>
            <p className="font-display text-5xl">{formatPrice(value || 0)}</p>
          </div>
        </div>
      </div>

      {/* Config */}
      <div>
        <div>
          <p className="text-[0.7rem] uppercase tracking-[0.2em] text-cocoa">Design</p>
          <div className="mt-3 flex gap-3">
            {DESIGNS.map((d) => (
              <button
                key={d.id}
                type="button"
                onClick={() => setDesign(d)}
                aria-label={d.name}
                className={cn("h-12 w-20 rounded-md ring-offset-2 ring-offset-canvas transition-all", design.id === d.id ? "ring-2 ring-espresso" : "ring-1 ring-line")}
                style={{ background: d.css }}
              />
            ))}
          </div>
        </div>

        <div className="mt-8">
          <p className="text-[0.7rem] uppercase tracking-[0.2em] text-cocoa">Amount</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {AMOUNTS.map((a) => (
              <button
                key={a}
                type="button"
                onClick={() => { setAmount(a); setCustom(""); }}
                className={cn("filter-chip", !custom && amount === a && "filter-chip-active")}
              >
                {formatPrice(a)}
              </button>
            ))}
            <input
              type="number"
              min={10}
              max={1000}
              value={custom}
              onChange={(e) => setCustom(e.target.value)}
              placeholder="Custom"
              aria-label="Custom amount"
              className="w-24 rounded-full border border-line bg-canvas px-4 text-sm focus:border-espresso focus:outline-none"
            />
          </div>
        </div>

        <div className="mt-8 space-y-4">
          <Field id="g-to" label="Recipient name" />
          <Field id="g-email" label="Recipient email" type="email" />
          <div>
            <label htmlFor="g-msg" className="sr-only">Personal message</label>
            <textarea id="g-msg" rows={3} placeholder="Add a personal message (optional)" className="w-full resize-none rounded-md border border-line bg-canvas p-3 text-sm focus:border-espresso focus:outline-none" />
          </div>
        </div>

        <Button
          onClick={() => { setAdded(true); setTimeout(() => setAdded(false), 2000); }}
          variant="dark"
          size="lg"
          fullWidth
          className="mt-8"
        >
          {added ? (<><Check size={16} /> Added to bag</>) : `Add gift card · ${formatPrice(value || 0)}`}
        </Button>
        <p className="mt-3 text-center text-xs text-taupe">Delivered by email · Never expires</p>
      </div>
    </div>
  );
}

function Field({ id, label, ...props }: { id: string; label: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div>
      <label htmlFor={id} className="sr-only">{label}</label>
      <input id={id} placeholder={label} {...props} className="h-12 w-full rounded-md border border-line bg-canvas px-4 text-sm focus:border-espresso focus:outline-none" />
    </div>
  );
}
