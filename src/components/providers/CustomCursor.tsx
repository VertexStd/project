"use client";

import { useEffect, useRef, useState } from "react";

/**
 * A subtle luxury cursor: a small dot with a trailing ring that grows over
 * interactive elements. Automatically disabled on touch devices and when
 * reduced-motion is preferred.
 */
export function CustomCursor() {
  const ringRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (!fine || reduced) return;
    setEnabled(true);

    const pos = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const ring = { x: pos.x, y: pos.y };
    let raf = 0;

    function onMove(e: MouseEvent) {
      pos.x = e.clientX;
      pos.y = e.clientY;
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${pos.x - 3}px, ${pos.y - 3}px, 0)`;
      }
      const target = e.target as HTMLElement;
      const interactive = target.closest(
        "a, button, [role='button'], input, textarea, select, [data-cursor='grow']",
      );
      if (ringRef.current) {
        ringRef.current.dataset.hover = interactive ? "true" : "false";
      }
    }

    function loop() {
      ring.x += (pos.x - ring.x) * 0.18;
      ring.y += (pos.y - ring.y) * 0.18;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ring.x - 18}px, ${ring.y - 18}px, 0)`;
      }
      raf = requestAnimationFrame(loop);
    }

    window.addEventListener("mousemove", onMove);
    raf = requestAnimationFrame(loop);
    return () => {
      window.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  if (!enabled) return null;

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[9999]">
      <div
        ref={ringRef}
        data-hover="false"
        className="border-gold/60 data-[hover=true]:border-gold data-[hover=true]:bg-gold/5 fixed top-0 left-0 h-9 w-9 rounded-full border transition-[width,height,opacity] duration-300 data-[hover=true]:scale-150"
      />
      <div
        ref={dotRef}
        className="bg-espresso fixed top-0 left-0 h-1.5 w-1.5 rounded-full"
      />
    </div>
  );
}
