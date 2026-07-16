"use client";

import { useState } from "react";
import { MessageSquare } from "lucide-react";
import type { QandA } from "@/types";
import { Button } from "@/components/ui/Button";
import { formatDate } from "@/lib/utils";
import { useUI } from "@/components/providers/UIProvider";

export function ProductQA({ items }: { items: QandA[] }) {
  const { openAssistant } = useUI();
  const [draft, setDraft] = useState("");

  return (
    <div className="grid gap-10 lg:grid-cols-[1fr_340px]">
      <ul className="space-y-8">
        {items.map((qa) => (
          <li key={qa.id}>
            <p className="flex gap-3 font-display text-xl text-espresso">
              <span className="text-gold">Q.</span> {qa.question}
            </p>
            <p className="mt-2 flex gap-3 text-sm leading-relaxed text-cocoa">
              <span className="font-medium text-gold">A.</span> {qa.answer}
            </p>
            <p className="mt-2 pl-6 text-xs text-taupe">
              {qa.author} · {formatDate(qa.date)}
            </p>
          </li>
        ))}
      </ul>

      <div className="lg:sticky lg:top-28 lg:self-start">
        <div className="rounded-lg border border-line bg-cream p-6">
          <MessageSquare size={24} className="text-gold" />
          <h3 className="mt-4 font-display text-2xl text-espresso">Have a question?</h3>
          <p className="mt-2 text-sm text-taupe">
            Our beauty concierge typically replies instantly, day or night.
          </p>
          <label htmlFor="ask" className="sr-only">Your question</label>
          <textarea
            id="ask"
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            rows={3}
            placeholder="e.g. Is this suitable for sensitive skin?"
            className="mt-4 w-full resize-none rounded-md border border-line bg-canvas p-3 text-sm focus:border-espresso focus:outline-none"
          />
          <Button
            onClick={() => openAssistant(draft || "I have a question about this product")}
            variant="dark"
            fullWidth
            className="mt-3"
          >
            Ask the advisor
          </Button>
        </div>
      </div>
    </div>
  );
}
