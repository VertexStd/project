"use client";

import type { ReactNode } from "react";
import { StoreProvider } from "@/components/providers/StoreProvider";
import { UIProvider } from "@/components/providers/UIProvider";
import { SmoothScroll } from "@/components/providers/SmoothScroll";

/** Composes all client-side context providers in one place. */
export function AppProviders({ children }: { children: ReactNode }) {
  return (
    <StoreProvider>
      <UIProvider>
        <SmoothScroll>{children}</SmoothScroll>
      </UIProvider>
    </StoreProvider>
  );
}
