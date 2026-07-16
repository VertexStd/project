"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Send, Sparkles, X } from "lucide-react";
import { useUI } from "@/components/providers/UIProvider";
import { useStore } from "@/components/providers/StoreProvider";
import { respondTo, welcomeMessage } from "@/lib/advisor";
import { getProductBySlug } from "@/lib/products";
import { EditorialMedia, motifForCategory } from "@/components/ui/EditorialMedia";
import { cn, createId, formatPrice } from "@/lib/utils";
import type { ChatMessage } from "@/types";

const QUICK_ROUTES: Record<string, string> = {
  "find my shade": "/shade-finder",
  "find my foundation shade": "/shade-finder",
  "open shade finder": "/shade-finder",
  "take the beauty quiz": "/quiz",
  "open virtual try-on": "/virtual-try-on",
};

export function BeautyAssistant() {
  const { overlay, toggleAssistant, close, consumeAssistantPrompt } = useUI();
  const { addToCart } = useStore();
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const open = overlay === "assistant";

  // Seed the welcome message once.
  useEffect(() => {
    if (messages.length === 0) setMessages([welcomeMessage()]);
  }, [messages.length]);

  // Auto-send a prompt passed via openAssistant().
  useEffect(() => {
    if (!open) return;
    const prompt = consumeAssistantPrompt();
    if (prompt) send(prompt);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, typing]);

  function send(text: string) {
    const trimmed = text.trim();
    if (!trimmed) return;
    const userMsg: ChatMessage = {
      id: createId("msg"),
      sender: "user",
      content: trimmed,
      timestamp: Date.now(),
    };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setTyping(true);

    const delay = 550 + Math.min(1200, trimmed.length * 18);
    setTimeout(() => {
      const reply = respondTo(trimmed);
      setTyping(false);
      setMessages((prev) => [...prev, reply]);
    }, delay);
  }

  return (
    <>
      {/* Floating trigger */}
      <motion.button
        type="button"
        onClick={toggleAssistant}
        aria-label="Open AI beauty assistant"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 2.2, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className={cn(
          "group fixed bottom-6 right-6 z-[190] flex items-center gap-2 rounded-full bg-espresso py-3 pl-3 pr-5 text-cream shadow-lift transition-colors hover:bg-cocoa",
          open && "pointer-events-none opacity-0",
        )}
      >
        <span className="relative flex h-9 w-9 items-center justify-center rounded-full gradient-gold">
          <Sparkles size={18} className="text-espresso" />
          <span className="absolute inset-0 animate-ping rounded-full bg-gold/30" />
        </span>
        <span className="text-[0.7rem] uppercase tracking-[0.2em]">Beauty Advisor</span>
      </motion.button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 40, scale: 0.96 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            role="dialog"
            aria-label="Beauty assistant chat"
            className="fixed bottom-0 right-0 z-[200] flex h-[100dvh] w-full flex-col bg-cream shadow-lift sm:bottom-6 sm:right-6 sm:h-[640px] sm:max-h-[85vh] sm:w-[400px] sm:rounded-lg"
          >
            {/* Header */}
            <div className="flex items-center justify-between gap-3 rounded-t-lg bg-espresso px-5 py-4 text-cream">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-full gradient-gold">
                  <Sparkles size={18} className="text-espresso" />
                </span>
                <div>
                  <p className="font-display text-lg leading-none">Beauty Concierge</p>
                  <p className="mt-1 flex items-center gap-1.5 text-[0.65rem] text-cream/70">
                    <span className="h-1.5 w-1.5 rounded-full bg-success" /> Online — replies instantly
                  </p>
                </div>
              </div>
              <button type="button" onClick={close} aria-label="Close assistant">
                <X size={20} />
              </button>
            </div>

            {/* Messages */}
            <div ref={scrollRef} className="flex-1 space-y-4 overflow-y-auto bg-canvas px-4 py-5">
              {messages.map((msg) => (
                <MessageBubble key={msg.id} message={msg} onSuggest={send} onAdd={addToCart} />
              ))}
              {typing && <TypingIndicator />}
            </div>

            {/* Composer */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                send(input);
              }}
              className="flex items-center gap-2 border-t border-line bg-cream p-3"
            >
              <label htmlFor="assistant-input" className="sr-only">
                Ask the beauty advisor
              </label>
              <input
                id="assistant-input"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about shades, routines, ingredients…"
                className="h-11 flex-1 rounded-full border border-line bg-canvas px-4 text-sm text-espresso placeholder:text-taupe focus:border-espresso focus:outline-none"
              />
              <button
                type="submit"
                aria-label="Send message"
                disabled={!input.trim()}
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-espresso text-cream transition-colors hover:bg-cocoa disabled:opacity-40"
              >
                <Send size={16} />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function MessageBubble({
  message,
  onSuggest,
  onAdd,
}: {
  message: ChatMessage;
  onSuggest: (text: string) => void;
  onAdd: (line: { productId: string; shadeId?: string; quantity: number }) => void;
}) {
  const isUser = message.sender === "user";
  const products = (message.products ?? [])
    .map((slug) => getProductBySlug(slug))
    .filter(Boolean);

  return (
    <div className={cn("flex flex-col", isUser ? "items-end" : "items-start")}>
      <div
        className={cn(
          "max-w-[85%] whitespace-pre-line rounded-2xl px-4 py-3 text-sm leading-relaxed",
          isUser
            ? "rounded-br-sm bg-espresso text-cream"
            : "rounded-bl-sm bg-cream text-espresso shadow-soft",
        )}
      >
        {message.content}
      </div>

      {/* Product recommendations */}
      {products.length > 0 && (
        <div className="mt-3 grid w-full max-w-[92%] gap-2">
          {products.map(
            (product) =>
              product && (
                <div
                  key={product.id}
                  className="flex items-center gap-3 rounded-xl border border-line bg-cream p-2 shadow-soft"
                >
                  <Link href={`/product/${product.slug}`} className="h-14 w-12 shrink-0 overflow-hidden rounded-md">
                    <EditorialMedia
                      seed={product.slug}
                      motif={motifForCategory(product.category)}
                      className="h-full w-full"
                      rounded={false}
                    />
                  </Link>
                  <div className="min-w-0 flex-1">
                    <Link href={`/product/${product.slug}`} className="block truncate font-display text-base text-espresso">
                      {product.name}
                    </Link>
                    <p className="text-xs text-taupe">{formatPrice(product.price)}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      onAdd({ productId: product.id, shadeId: product.shades?.[0]?.id, quantity: 1 })
                    }
                    className="shrink-0 rounded-full bg-espresso px-3 py-1.5 text-[0.6rem] uppercase tracking-[0.15em] text-cream transition-colors hover:bg-cocoa"
                  >
                    Add
                  </button>
                </div>
              ),
          )}
        </div>
      )}

      {/* Quick-reply suggestions */}
      {message.suggestions && message.suggestions.length > 0 && (
        <div className="mt-3 flex max-w-[92%] flex-wrap gap-2">
          {message.suggestions.map((s) => {
            const route = QUICK_ROUTES[s.toLowerCase()];
            if (route) {
              return (
                <Link
                  key={s}
                  href={route}
                  className="rounded-full border border-gold/50 bg-gold/5 px-3 py-1.5 text-xs text-cocoa transition-colors hover:border-gold hover:text-espresso"
                >
                  {s}
                </Link>
              );
            }
            return (
              <button
                key={s}
                type="button"
                onClick={() => onSuggest(s)}
                className="rounded-full border border-line bg-cream px-3 py-1.5 text-xs text-cocoa transition-colors hover:border-espresso hover:text-espresso"
              >
                {s}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

function TypingIndicator() {
  return (
    <div className="flex items-center gap-1.5 rounded-2xl rounded-bl-sm bg-cream px-4 py-3.5 shadow-soft w-fit">
      {[0, 1, 2].map((i) => (
        <motion.span
          key={i}
          className="h-1.5 w-1.5 rounded-full bg-taupe"
          animate={{ opacity: [0.3, 1, 0.3], y: [0, -2, 0] }}
          transition={{ duration: 1, repeat: Infinity, delay: i * 0.15 }}
        />
      ))}
    </div>
  );
}
