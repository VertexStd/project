"use client";

import type { ReactNode } from "react";
import { StoreProvider } from "@/components/providers/StoreProvider";
import { UIProvider } from "@/components/providers/UIProvider";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import { SmoothScroll } from "@/components/providers/SmoothScroll";

/** Composes all client-side context providers in one place. */
export function AppProviders({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider>
      <StoreProvider>
        <UIProvider>
          <SmoothScroll>{children}</SmoothScroll>
        </UIProvider>
      </StoreProvider>
    </ThemeProvider>
  );
}
