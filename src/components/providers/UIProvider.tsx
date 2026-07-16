"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

type Overlay = "cart" | "search" | "assistant" | "menu" | null;

interface UIContextValue {
  overlay: Overlay;
  quickViewId: string | null;
  openCart: () => void;
  openSearch: () => void;
  openMenu: () => void;
  toggleAssistant: () => void;
  openAssistant: (prompt?: string) => void;
  assistantPrompt: string | null;
  consumeAssistantPrompt: () => string | null;
  openQuickView: (productId: string) => void;
  closeQuickView: () => void;
  close: () => void;
}

const UIContext = createContext<UIContextValue | null>(null);

export function UIProvider({ children }: { children: ReactNode }) {
  const [overlay, setOverlay] = useState<Overlay>(null);
  const [quickViewId, setQuickViewId] = useState<string | null>(null);
  const [assistantPrompt, setAssistantPrompt] = useState<string | null>(null);

  const close = () => setOverlay(null);
  const openCart = () => setOverlay("cart");
  const openSearch = () => setOverlay("search");
  const openMenu = () => setOverlay("menu");
  const toggleAssistant = () =>
    setOverlay((o) => (o === "assistant" ? null : "assistant"));
  const openAssistant = (prompt?: string) => {
    if (prompt) setAssistantPrompt(prompt);
    setOverlay("assistant");
  };
  const consumeAssistantPrompt = () => {
    const p = assistantPrompt;
    setAssistantPrompt(null);
    return p;
  };
  const openQuickView = (id: string) => setQuickViewId(id);
  const closeQuickView = () => setQuickViewId(null);

  // Close overlays with Escape and lock body scroll while an overlay is open.
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setOverlay(null);
        setQuickViewId(null);
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    const locked = overlay !== null || quickViewId !== null;
    document.body.style.overflow = locked ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [overlay, quickViewId]);

  const value: UIContextValue = {
    overlay,
    quickViewId,
    openCart,
    openSearch,
    openMenu,
    toggleAssistant,
    openAssistant,
    assistantPrompt,
    consumeAssistantPrompt,
    openQuickView,
    closeQuickView,
    close,
  };

  return <UIContext.Provider value={value}>{children}</UIContext.Provider>;
}

export function useUI(): UIContextValue {
  const ctx = useContext(UIContext);
  if (!ctx) throw new Error("useUI must be used within UIProvider");
  return ctx;
}
