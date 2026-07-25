"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Send, Sparkles, X } from "lucide-react";
import { useUI } from "@/components/providers/UIProvider";
import { useStore } from "@/components/providers/StoreProvider";
import { respondTo, welcomeMessage } from "@/lib/advisor";
import { getProductBySlug } from "@/lib/products";
import { ProductImage } from "@/components/ui/ProductImage";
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
    scrollRef.current?.scrollTo({
      top: scrollRef.current.scrollHeight,
      behavior: "smooth",
    });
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
          "group bg-espresso text-cream shadow-lift hover:bg-cocoa fixed right-4 bottom-4 z-[190] flex max-w-[calc(100vw-2rem)] items-center gap-2 rounded-full py-3 pr-4 pl-3 transition-colors sm:right-6 sm:bottom-6 sm:pr-5",
          open && "pointer-events-none opacity-0",
        )}
      >
        <span className="gradient-gold relative flex h-9 w-9 items-center justify-center rounded-full">
          <Sparkles size={18} className="text-espresso" />
          <span className="bg-gold/30 absolute inset-0 animate-ping rounded-full" />
        </span>
        <span className="text-[0.7rem] tracking-[0.2em] uppercase">
          Beauty Advisor
        </span>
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
            className="bg-cream shadow-lift fixed right-0 bottom-0 z-[200] flex h-[100dvh] w-full flex-col sm:right-6 sm:bottom-6 sm:h-[640px] sm:max-h-[85vh] sm:w-[400px] sm:rounded-lg"
          >
            {/* Header */}
            <div className="bg-espresso text-cream flex items-center justify-between gap-3 rounded-t-lg px-5 py-4">
              <div className="flex items-center gap-3">
                <span className="gradient-gold flex h-10 w-10 items-center justify-center rounded-full">
                  <Sparkles size={18} className="text-espresso" />
                </span>
                <div>
                  <p className="font-display text-lg leading-none">
                    Beauty Concierge
                  </p>
                  <p className="text-cream/70 mt-1 flex items-center gap-1.5 text-[0.65rem]">
                    <span className="bg-success h-1.5 w-1.5 rounded-full" />{" "}
                    Online — replies instantly
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={close}
                aria-label="Close assistant"
              >
                <X size={20} />
              </button>
            </div>

            {/* Messages */}
            <div
              ref={scrollRef}
              className="bg-canvas flex-1 space-y-4 overflow-y-auto px-4 py-5"
            >
              {messages.map((msg) => (
                <MessageBubble
                  key={msg.id}
                  message={msg}
                  onSuggest={send}
                  onAdd={addToCart}
                />
              ))}
              {typing && <TypingIndicator />}
            </div>

            {/* Composer */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                send(input);
              }}
              className="border-line bg-cream flex items-center gap-2 border-t p-3"
            >
              <label htmlFor="assistant-input" className="sr-only">
                Ask the beauty advisor
              </label>
              <input
                id="assistant-input"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about shades, routines, ingredients…"
                className="border-line bg-canvas text-espresso placeholder:text-taupe focus:border-espresso h-11 flex-1 rounded-full border px-4 text-sm focus:outline-none"
              />
              <button
                type="submit"
                aria-label="Send message"
                disabled={!input.trim()}
                className="bg-espresso text-cream hover:bg-cocoa flex h-11 w-11 shrink-0 items-center justify-center rounded-full transition-colors disabled:opacity-40"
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
  onAdd: (line: {
    productId: string;
    shadeId?: string;
    quantity: number;
  }) => void;
}) {
  const isUser = message.sender === "user";
  const products = (message.products ?? [])
    .map((slug) => getProductBySlug(slug))
    .filter(Boolean);

  return (
    <div className={cn("flex flex-col", isUser ? "items-end" : "items-start")}>
      <div
        className={cn(
          "max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed whitespace-pre-line",
          isUser
            ? "bg-espresso text-cream rounded-br-sm"
            : "bg-cream text-espresso shadow-soft rounded-bl-sm",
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
                  className="border-line bg-cream shadow-soft flex items-center gap-3 rounded-xl border p-2"
                >
                  <Link
                    href={`/product/${product.slug}`}
                    className="h-14 w-12 shrink-0 overflow-hidden rounded-md"
                  >
                    <ProductImage
                      seed={product.slug}
                      alt={product.name}
                      className="h-full w-full"
                      rounded={false}
                    />
                  </Link>
                  <div className="min-w-0 flex-1">
                    <Link
                      href={`/product/${product.slug}`}
                      className="font-display text-espresso block truncate text-base"
                    >
                      {product.name}
                    </Link>
                    <p className="text-taupe text-xs">
                      {formatPrice(product.price)}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      onAdd({
                        productId: product.id,
                        shadeId: product.shades?.[0]?.id,
                        quantity: 1,
                      })
                    }
                    className="bg-espresso text-cream hover:bg-cocoa shrink-0 rounded-full px-3 py-1.5 text-[0.6rem] tracking-[0.15em] uppercase transition-colors"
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
                  className="border-gold/50 bg-gold/5 text-cocoa hover:border-gold hover:text-espresso rounded-full border px-3 py-1.5 text-xs transition-colors"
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
                className="border-line bg-cream text-cocoa hover:border-espresso hover:text-espresso rounded-full border px-3 py-1.5 text-xs transition-colors"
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
    <div className="bg-cream shadow-soft flex w-fit items-center gap-1.5 rounded-2xl rounded-bl-sm px-4 py-3.5">
      {[0, 1, 2].map((i) => (
        <motion.span
          key={i}
          className="bg-taupe h-1.5 w-1.5 rounded-full"
          animate={{ opacity: [0.3, 1, 0.3], y: [0, -2, 0] }}
          transition={{ duration: 1, repeat: Infinity, delay: i * 0.15 }}
        />
      ))}
    </div>
  );
}
