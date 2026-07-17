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
            <p className="font-display text-espresso flex gap-3 text-xl">
              <span className="text-gold">Q.</span> {qa.question}
            </p>
            <p className="text-cocoa mt-2 flex gap-3 text-sm leading-relaxed">
              <span className="text-gold font-medium">A.</span> {qa.answer}
            </p>
            <p className="text-taupe mt-2 pl-6 text-xs">
              {qa.author} · {formatDate(qa.date)}
            </p>
          </li>
        ))}
      </ul>

      <div className="lg:sticky lg:top-28 lg:self-start">
        <div className="border-line bg-cream rounded-lg border p-6">
          <MessageSquare size={24} className="text-gold" />
          <h3 className="font-display text-espresso mt-4 text-2xl">
            Have a question?
          </h3>
          <p className="text-taupe mt-2 text-sm">
            Our beauty concierge typically replies instantly, day or night.
          </p>
          <label htmlFor="ask" className="sr-only">
            Your question
          </label>
          <textarea
            id="ask"
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            rows={3}
            placeholder="e.g. Is this suitable for sensitive skin?"
            className="border-line bg-canvas focus:border-espresso mt-4 w-full resize-none rounded-md border p-3 text-sm focus:outline-none"
          />
          <Button
            onClick={() =>
              openAssistant(draft || "I have a question about this product")
            }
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
