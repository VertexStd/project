"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Expand, Play, RotateCw, X, ZoomIn } from "lucide-react";
import { EditorialMedia, motifForCategory } from "@/components/ui/EditorialMedia";
import type { Product } from "@/types";
import { cn } from "@/lib/utils";

type ViewMode = "gallery" | "360" | "video";

interface ProductGalleryProps {
  product: Product;
  accent?: string;
}

/** Premium gallery with zoom, fullscreen, a 360° viewer, and video mode. */
export function ProductGallery({ product, accent }: ProductGalleryProps) {
  const [active, setActive] = useState(0);
  const [mode, setMode] = useState<ViewMode>("gallery");
  const [fullscreen, setFullscreen] = useState(false);
  const [zoom, setZoom] = useState(false);
  const [origin, setOrigin] = useState("50% 50%");
  const [angle, setAngle] = useState(0);
  const dragging = useRef(false);
  const lastX = useRef(0);

  const seeds = product.images;

  function onMove(e: React.MouseEvent) {
    if (!zoom) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setOrigin(`${x}% ${y}%`);
  }

  function on360Down(e: React.MouseEvent) {
    dragging.current = true;
    lastX.current = e.clientX;
  }
  function on360Move(e: React.MouseEvent) {
    if (!dragging.current) return;
    const delta = e.clientX - lastX.current;
    lastX.current = e.clientX;
    setAngle((a) => (a + delta) % 360);
  }
  function on360Up() {
    dragging.current = false;
  }

  return (
    <div className="lg:sticky lg:top-28">
      <div className="flex flex-col-reverse gap-4 sm:flex-row">
        {/* Thumbnails */}
        <div className="flex gap-3 sm:flex-col">
          {seeds.map((seed, i) => (
            <button
              key={seed}
              type="button"
              onClick={() => {
                setActive(i);
                setMode("gallery");
              }}
              aria-label={`View image ${i + 1}`}
              aria-current={mode === "gallery" && active === i}
              className={cn(
                "h-16 w-16 shrink-0 overflow-hidden rounded-md ring-offset-2 ring-offset-canvas transition-all",
                mode === "gallery" && active === i ? "ring-2 ring-espresso" : "ring-1 ring-line",
              )}
            >
              <EditorialMedia seed={seed} motif={motifForCategory(product.category)} accent={accent} className="h-full w-full" rounded={false} />
            </button>
          ))}
          <button
            type="button"
            onClick={() => setMode("360")}
            aria-label="360 degree view"
            className={cn(
              "flex h-16 w-16 shrink-0 flex-col items-center justify-center gap-1 rounded-md ring-1 ring-line transition-all",
              mode === "360" && "ring-2 ring-espresso",
            )}
          >
            <RotateCw size={18} className="text-cocoa" />
            <span className="text-[0.5rem] uppercase tracking-wider text-taupe">360°</span>
          </button>
          <button
            type="button"
            onClick={() => setMode("video")}
            aria-label="Play product video"
            className={cn(
              "flex h-16 w-16 shrink-0 flex-col items-center justify-center gap-1 rounded-md ring-1 ring-line transition-all",
              mode === "video" && "ring-2 ring-espresso",
            )}
          >
            <Play size={18} className="text-cocoa" />
            <span className="text-[0.5rem] uppercase tracking-wider text-taupe">Video</span>
          </button>
        </div>

        {/* Main stage */}
        <div className="relative flex-1">
          <div
            className="relative aspect-[4/5] overflow-hidden rounded-lg bg-sand"
            onMouseMove={mode === "gallery" ? onMove : mode === "360" ? on360Move : undefined}
            onMouseEnter={() => mode === "gallery" && setZoom(true)}
            onMouseLeave={() => {
              setZoom(false);
              on360Up();
            }}
            onMouseDown={mode === "360" ? on360Down : undefined}
            onMouseUp={on360Up}
          >
            <AnimatePresence mode="wait">
              {mode === "gallery" && (
                <motion.div
                  key={`g-${active}`}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.4 }}
                  className="h-full w-full"
                  style={{
                    transformOrigin: origin,
                    transform: zoom ? "scale(1.8)" : "scale(1)",
                    transition: "transform 0.3s ease",
                    cursor: zoom ? "zoom-in" : "default",
                  }}
                >
                  <EditorialMedia seed={seeds[active]} motif={motifForCategory(product.category)} accent={accent} className="h-full w-full" rounded={false} />
                </motion.div>
              )}

              {mode === "360" && (
                <motion.div
                  key="360"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex h-full w-full cursor-grab items-center justify-center active:cursor-grabbing"
                  style={{ transform: `rotateY(${angle}deg)` }}
                >
                  <EditorialMedia seed={`${product.slug}-${Math.floor(angle / 30)}`} motif={motifForCategory(product.category)} accent={accent} className="h-full w-full" rounded={false} />
                </motion.div>
              )}

              {mode === "video" && (
                <motion.div
                  key="video"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="relative flex h-full w-full items-center justify-center"
                >
                  <EditorialMedia seed={`${product.slug}-film`} motif={motifForCategory(product.category)} accent={accent} className="h-full w-full" rounded={false} />
                  <button
                    type="button"
                    className="absolute flex h-16 w-16 items-center justify-center rounded-full bg-cream/90 text-espresso shadow-lift"
                    aria-label="Play video"
                  >
                    <Play size={24} fill="currentColor" />
                  </button>
                  <span className="absolute bottom-4 left-4 rounded-full bg-espresso/80 px-3 py-1 text-xs text-cream">
                    The Ritual · 0:45
                  </span>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Controls */}
            <div className="absolute right-3 top-3 flex gap-2">
              {mode === "gallery" && (
                <span className="flex items-center gap-1 rounded-full bg-cream/80 px-3 py-1.5 text-[0.6rem] uppercase tracking-wider text-cocoa backdrop-blur">
                  <ZoomIn size={12} /> Hover to zoom
                </span>
              )}
              <button
                type="button"
                onClick={() => setFullscreen(true)}
                aria-label="View fullscreen"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-cream/80 text-cocoa backdrop-blur transition-colors hover:text-espresso"
              >
                <Expand size={16} />
              </button>
            </div>

            {mode === "360" && (
              <span className="absolute bottom-4 left-1/2 -translate-x-1/2 rounded-full bg-espresso/80 px-3 py-1.5 text-[0.6rem] uppercase tracking-wider text-cream">
                Drag to rotate
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Fullscreen lightbox */}
      <AnimatePresence>
        {fullscreen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[300] flex items-center justify-center bg-espresso/90 p-6"
            onClick={() => setFullscreen(false)}
            role="dialog"
            aria-modal="true"
            aria-label="Fullscreen image"
          >
            <button
              type="button"
              onClick={() => setFullscreen(false)}
              className="absolute right-6 top-6 text-cream"
              aria-label="Close fullscreen"
            >
              <X size={28} />
            </button>
            <div className="aspect-[4/5] h-[85vh] max-w-full overflow-hidden rounded-lg">
              <EditorialMedia seed={seeds[active]} motif={motifForCategory(product.category)} accent={accent} className="h-full w-full" rounded={false} />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
