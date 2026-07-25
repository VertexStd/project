"use client";

import type { ReactNode } from "react";
import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { LoadingScreen } from "@/components/providers/LoadingScreen";
import { CustomCursor } from "@/components/providers/CustomCursor";
import { CartDrawer } from "@/components/commerce/CartDrawer";
import { SearchOverlay } from "@/components/commerce/SearchOverlay";
import { QuickView } from "@/components/commerce/QuickView";
import { BeautyAssistant } from "@/components/assistant/BeautyAssistant";

/** The persistent chrome around every route, plus global overlays. */
export function AppShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();

  useEffect(() => {
    window.scrollTo(0, 0);
    const lenis = (window as unknown as { lenis?: { scrollTo: (y: number) => void } })
      .lenis;
    lenis?.scrollTo(0);
  }, [pathname]);

  return (
    <>
      <LoadingScreen />
      <CustomCursor />
      <Header />
      <main id="main" className="min-h-screen w-full max-w-full overflow-x-clip">
        {children}
      </main>
      <Footer />

      {/* Global overlays */}
      <CartDrawer />
      <SearchOverlay />
      <QuickView />
      <BeautyAssistant />
    </>
  );
}
