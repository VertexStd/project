"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Expand, Play, RotateCw, X, ZoomIn } from "lucide-react";
import { ProductImage } from "@/components/ui/ProductImage";
import { galleryImages } from "@/lib/product-images";
import type { Product } from "@/types";
import { cn } from "@/lib/utils";

type ViewMode = "gallery" | "360" | "video";

interface ProductGalleryProps {
  product: Product;
}

/** Premium gallery with zoom, fullscreen, a 360° viewer, and video mode. */
export function ProductGallery({ product }: ProductGalleryProps) {
  const [active, setActive] = useState(0);
  const [mode, setMode] = useState<ViewMode>("gallery");
  const [fullscreen, setFullscreen] = useState(false);
  const [zoom, setZoom] = useState(false);
  const [origin, setOrigin] = useState("50% 50%");
  const [angle, setAngle] = useState(0);
  const dragging = useRef(false);
  const lastX = useRef(0);

  const images = galleryImages(product.slug, product.images.length);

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
          {images.map((src, i) => (
            <button
              key={`thumb-${i}`}
              type="button"
              onClick={() => {
                setActive(i);
                setMode("gallery");
              }}
              aria-label={`View image ${i + 1}`}
              aria-current={mode === "gallery" && active === i}
              className={cn(
                "ring-offset-canvas h-16 w-16 shrink-0 overflow-hidden rounded-md ring-offset-2 transition-all",
                mode === "gallery" && active === i
                  ? "ring-espresso ring-2"
                  : "ring-line ring-1",
              )}
            >
              <ProductImage
                seed={product.slug}
                src={src}
                alt={`${product.name} view ${i + 1}`}
                category={product.category}
                className="h-full w-full"
                rounded={false}
                sizes="64px"
              />
            </button>
          ))}
          <button
            type="button"
            onClick={() => setMode("360")}
            aria-label="360 degree view"
            className={cn(
              "ring-line flex h-16 w-16 shrink-0 flex-col items-center justify-center gap-1 rounded-md ring-1 transition-all",
              mode === "360" && "ring-espresso ring-2",
            )}
          >
            <RotateCw size={18} className="text-cocoa" />
            <span className="text-taupe text-[0.5rem] tracking-wider uppercase">
              360°
            </span>
          </button>
          <button
            type="button"
            onClick={() => setMode("video")}
            aria-label="Play product video"
            className={cn(
              "ring-line flex h-16 w-16 shrink-0 flex-col items-center justify-center gap-1 rounded-md ring-1 transition-all",
              mode === "video" && "ring-espresso ring-2",
            )}
          >
            <Play size={18} className="text-cocoa" />
            <span className="text-taupe text-[0.5rem] tracking-wider uppercase">
              Video
            </span>
          </button>
        </div>

        {/* Main stage */}
        <div className="relative flex-1">
          <div
            className="bg-sand relative aspect-[4/5] overflow-hidden rounded-lg"
            onMouseMove={
              mode === "gallery"
                ? onMove
                : mode === "360"
                  ? on360Move
                  : undefined
            }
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
                  <ProductImage
                    seed={product.slug}
                    src={images[active]}
                    alt={product.name}
                    category={product.category}
                    className="h-full w-full"
                    rounded={false}
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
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
                  <ProductImage
                    seed={product.slug}
                    src={images[0]}
                    alt={`${product.name} 360 view`}
                    category={product.category}
                    className="h-full w-full"
                    rounded={false}
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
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
                  <ProductImage
                    seed={product.slug}
                    src={images[0]}
                    alt={`${product.name} video`}
                    category={product.category}
                    className="h-full w-full"
                    rounded={false}
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                  <button
                    type="button"
                    className="bg-cream/90 text-espresso shadow-lift absolute flex h-16 w-16 items-center justify-center rounded-full"
                    aria-label="Play video"
                  >
                    <Play size={24} fill="currentColor" />
                  </button>
                  <span className="bg-espresso/80 text-cream absolute bottom-4 left-4 rounded-full px-3 py-1 text-xs">
                    The Ritual · 0:45
                  </span>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Controls */}
            <div className="absolute top-3 right-3 flex gap-2">
              {mode === "gallery" && (
                <span className="bg-cream/80 text-cocoa flex items-center gap-1 rounded-full px-3 py-1.5 text-[0.6rem] tracking-wider uppercase backdrop-blur">
                  <ZoomIn size={12} /> Hover to zoom
                </span>
              )}
              <button
                type="button"
                onClick={() => setFullscreen(true)}
                aria-label="View fullscreen"
                className="bg-cream/80 text-cocoa hover:text-espresso flex h-9 w-9 items-center justify-center rounded-full backdrop-blur transition-colors"
              >
                <Expand size={16} />
              </button>
            </div>

            {mode === "360" && (
              <span className="bg-espresso/80 text-cream absolute bottom-4 left-1/2 -translate-x-1/2 rounded-full px-3 py-1.5 text-[0.6rem] tracking-wider uppercase">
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
            className="bg-espresso/90 fixed inset-0 z-[300] flex items-center justify-center p-6"
            onClick={() => setFullscreen(false)}
            role="dialog"
            aria-modal="true"
            aria-label="Fullscreen image"
          >
            <button
              type="button"
              onClick={() => setFullscreen(false)}
              className="text-cream absolute top-6 right-6"
              aria-label="Close fullscreen"
            >
              <X size={28} />
            </button>
            <div className="aspect-[4/5] h-[85vh] max-w-full overflow-hidden rounded-lg">
              <ProductImage
                seed={product.slug}
                src={images[active]}
                alt={product.name}
                category={product.category}
                className="h-full w-full"
                rounded={false}
                sizes="85vh"
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
