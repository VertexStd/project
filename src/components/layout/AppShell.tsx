"use client";

import type { ReactNode } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { LoadingScreen } from "@/components/providers/LoadingScreen";
import { CustomCursor } from "@/components/providers/CustomCursor";
import { CartDrawer } from "@/components/commerce/CartDrawer";
import { SearchOverlay } from "@/components/commerce/SearchOverlay";
import { QuickView } from "@/components/commerce/QuickView";
import { BeautyAssistant } from "@/components/assistant/BeautyAssistant";
import { pageTransition } from "@/animations/variants";

/** The persistent chrome around every route, plus global overlays. */
export function AppShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();

  return (
    <>
      <LoadingScreen />
      <CustomCursor />
      <Header />
      <AnimatePresence mode="wait">
        <motion.main
          key={pathname}
          id="main"
          variants={pageTransition}
          initial="hidden"
          animate="visible"
          exit="exit"
          className="min-h-screen"
        >
          {children}
        </motion.main>
      </AnimatePresence>
      <Footer />

      {/* Global overlays */}
      <CartDrawer />
      <SearchOverlay />
      <QuickView />
      <BeautyAssistant />
    </>
  );
}
