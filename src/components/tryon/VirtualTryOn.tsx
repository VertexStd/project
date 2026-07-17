"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Camera, Download, Share2, Sparkles, Upload } from "lucide-react";
import { FaceCanvas } from "@/components/tryon/FaceCanvas";
import { Button } from "@/components/ui/Button";
import { PRODUCTS } from "@/lib/products";
import { cn } from "@/lib/utils";

type Feature = "lips" | "foundation" | "blush" | "eyeshadow" | "eyeliner";

const FEATURES: { key: Feature; label: string }[] = [
  { key: "lips", label: "Lipstick" },
  { key: "foundation", label: "Foundation" },
  { key: "blush", label: "Blush" },
  { key: "eyeshadow", label: "Eyeshadow" },
  { key: "eyeliner", label: "Eyeliner" },
];

const PALETTES: Record<Feature, { name: string; hex: string }[]> = {
  lips: [
    { name: "Bare Silk", hex: "#c98d7f" },
    { name: "Rosewood", hex: "#a85c54" },
    { name: "Terracotta", hex: "#b5573a" },
    { name: "Crimson", hex: "#9c1f2b" },
    { name: "Merlot", hex: "#6e1f2c" },
    { name: "Mauve", hex: "#8a5a63" },
  ],
  foundation: [
    { name: "Ivory", hex: "#eccdaf" },
    { name: "Vanilla", hex: "#e3bb96" },
    { name: "Sand", hex: "#d3a074" },
    { name: "Honey", hex: "#bd8452" },
    { name: "Amber", hex: "#b0743f" },
  ],
  blush: [
    { name: "Peony", hex: "#e0a0a0" },
    { name: "Apricot", hex: "#e8a071" },
    { name: "Rosewater", hex: "#d98a8f" },
    { name: "Terra", hex: "#c06a4f" },
  ],
  eyeshadow: [
    { name: "Champagne", hex: "#d9b88f" },
    { name: "Rose Gold", hex: "#c98f78" },
    { name: "Bronze", hex: "#9c6b3f" },
    { name: "Espresso", hex: "#5a3d2b" },
    { name: "Plum", hex: "#6e4a5e" },
  ],
  eyeliner: [
    { name: "Ink Black", hex: "#1c1712" },
    { name: "Espresso", hex: "#3a2418" },
    { name: "Bronze", hex: "#7d5327" },
  ],
};

const FEATURE_TO_PRODUCT: Record<Feature, string> = {
  lips: "velvet-matte-lip",
  foundation: "luminous-silk-foundation",
  blush: "cloud-blush-liquid",
  eyeshadow: "atelier-eyeshadow-palette",
  eyeliner: "precision-liquid-liner",
};

export function VirtualTryOn() {
  const [feature, setFeature] = useState<Feature>("lips");
  const [intensity, setIntensity] = useState(0.85);
  const [selected, setSelected] = useState<Record<Feature, string | undefined>>(
    {
      lips: "#a85c54",
      foundation: undefined,
      blush: undefined,
      eyeshadow: undefined,
      eyeliner: undefined,
    },
  );
  const [userPhoto, setUserPhoto] = useState<string | null>(null);
  const [cameraMode, setCameraMode] = useState(false);

  const fileRef = useRef<HTMLInputElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);

  const activeProduct = PRODUCTS.find(
    (p) => p.slug === FEATURE_TO_PRODUCT[feature],
  );

  useEffect(() => {
    return () => stopCamera();
  }, []);

  function stopCamera() {
    streamRef.current?.getTracks().forEach((t) => t.stop());
    streamRef.current = null;
    setCameraMode(false);
  }

  async function startCamera() {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "user" },
        audio: false,
      });
      streamRef.current = stream;
      setCameraMode(true);
      setTimeout(async () => {
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          await videoRef.current.play();
        }
      }, 50);
    } catch {
      alert(
        "Camera access was denied. Please allow camera permission or upload a photo instead.",
      );
    }
  }

  function onFileUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    stopCamera();
    setUserPhoto(URL.createObjectURL(file));
    e.target.value = "";
  }

  function captureFromCamera() {
    const video = videoRef.current;
    if (!video) return;
    const canvas = document.createElement("canvas");
    canvas.width = video.videoWidth || 640;
    canvas.height = video.videoHeight || 480;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.drawImage(video, 0, 0);
    setUserPhoto(canvas.toDataURL("image/jpeg", 0.92));
    stopCamera();
  }

  function downloadLook() {
    if (!userPhoto) return;
    const a = document.createElement("a");
    a.href = userPhoto;
    a.download = "lumiere-look.jpg";
    a.click();
  }

  return (
    <div className="container-lux pt-36 pb-24">
      <div className="mx-auto max-w-3xl text-center">
        <span className="eyebrow">Virtual Atelier</span>
        <h1 className="font-display text-foreground mt-4 text-5xl md:text-6xl">
          Virtual Try-On
        </h1>
        <p className="text-muted-foreground mt-4">
          Preview lip, cheek, and eye color live. Upload a selfie or use your
          camera to see every look on you — AR-ready.
        </p>
      </div>

      <div className="mt-14 grid gap-8 lg:grid-cols-[1fr_360px]">
        {/* Stage */}
        <div className="border-line bg-surface relative overflow-hidden rounded-lg border">
          <div className="aspect-[4/5] w-full sm:aspect-[16/11]">
            {cameraMode ? (
              <video
                ref={videoRef}
                playsInline
                muted
                className="h-full w-full object-cover"
              />
            ) : (
              <FaceCanvas
                foundation={selected.foundation}
                lips={selected.lips}
                blush={selected.blush}
                eyeshadow={selected.eyeshadow}
                eyeliner={selected.eyeliner}
                intensity={intensity}
                photoSrc={userPhoto}
              />
            )}
          </div>

          <span className="bg-espresso/85 text-cream absolute top-4 left-4 flex items-center gap-2 rounded-full px-3 py-1.5 text-[0.6rem] tracking-wider uppercase backdrop-blur">
            <span className="bg-success h-1.5 w-1.5 animate-pulse rounded-full" />
            Live preview
          </span>

          {/* Upload / camera controls */}
          <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 gap-2">
            <button
              type="button"
              onClick={() => fileRef.current?.click()}
              className="bg-surface/90 text-foreground shadow-soft hover:bg-surface flex items-center gap-2 rounded-full px-4 py-2 text-xs backdrop-blur transition-colors"
            >
              <Upload size={14} /> Upload
            </button>
            {cameraMode ? (
              <button
                type="button"
                onClick={captureFromCamera}
                className="bg-espresso text-cream shadow-soft flex items-center gap-2 rounded-full px-4 py-2 text-xs transition-colors"
              >
                <Camera size={14} /> Capture
              </button>
            ) : (
              <button
                type="button"
                onClick={startCamera}
                className="bg-surface/90 text-foreground shadow-soft hover:bg-surface flex items-center gap-2 rounded-full px-4 py-2 text-xs backdrop-blur transition-colors"
              >
                <Camera size={14} /> Camera
              </button>
            )}
            {userPhoto && !cameraMode && (
              <button
                type="button"
                onClick={() => setUserPhoto(null)}
                className="bg-surface/90 text-muted-foreground shadow-soft hover:text-foreground rounded-full px-4 py-2 text-xs backdrop-blur transition-colors"
              >
                Reset
              </button>
            )}
          </div>

          <input
            ref={fileRef}
            type="file"
            accept="image/*"
            onChange={onFileUpload}
            className="hidden"
            aria-label="Upload a selfie for virtual try-on"
          />

          <div className="absolute top-4 right-4 flex gap-2">
            <button
              type="button"
              onClick={downloadLook}
              disabled={!userPhoto}
              aria-label="Download look"
              className="bg-surface/90 text-muted-foreground hover:text-foreground disabled:opacity-40 flex h-9 w-9 items-center justify-center rounded-full backdrop-blur transition-colors"
            >
              <Download size={16} />
            </button>
            <button
              type="button"
              aria-label="Share look"
              className="bg-surface/90 text-muted-foreground hover:text-foreground flex h-9 w-9 items-center justify-center rounded-full backdrop-blur transition-colors"
            >
              <Share2 size={16} />
            </button>
          </div>
        </div>

        {/* Controls */}
        <div className="border-line bg-surface rounded-lg border p-6">
          <div className="no-scrollbar flex gap-2 overflow-x-auto">
            {FEATURES.map((f) => (
              <button
                key={f.key}
                type="button"
                onClick={() => setFeature(f.key)}
                className={cn(
                  "filter-chip whitespace-nowrap",
                  feature === f.key && "filter-chip-active",
                )}
              >
                {f.label}
              </button>
            ))}
          </div>

          <div className="mt-8">
            <div className="flex items-center justify-between">
              <p className="text-muted-foreground text-[0.7rem] tracking-[0.2em] uppercase">
                Shade
              </p>
              <button
                type="button"
                onClick={() =>
                  setSelected((prev) => ({ ...prev, [feature]: undefined }))
                }
                className="text-muted-foreground hover:text-foreground text-[0.65rem] tracking-wider uppercase"
              >
                Clear
              </button>
            </div>
            <div className="mt-4 grid grid-cols-3 gap-3">
              {PALETTES[feature].map((shade) => {
                const active = selected[feature] === shade.hex;
                return (
                  <button
                    key={shade.hex}
                    type="button"
                    onClick={() =>
                      setSelected((prev) => ({ ...prev, [feature]: shade.hex }))
                    }
                    className={cn(
                      "flex flex-col items-center gap-2 rounded-lg border p-3 transition-all",
                      active
                        ? "border-espresso dark:border-gold"
                        : "border-line hover:border-cocoa",
                    )}
                  >
                    <span
                      className="h-8 w-8 rounded-full ring-1 ring-black/5"
                      style={{ background: shade.hex }}
                    />
                    <span className="text-muted-foreground text-[0.65rem]">
                      {shade.name}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-8">
            <div className="text-muted-foreground flex items-center justify-between text-[0.7rem] tracking-[0.2em] uppercase">
              <span>Intensity</span>
              <span>{Math.round(intensity * 100)}%</span>
            </div>
            <input
              type="range"
              min={0.2}
              max={1}
              step={0.05}
              value={intensity}
              onChange={(e) => setIntensity(Number(e.target.value))}
              className="accent-espresso mt-3 w-full"
              aria-label="Intensity"
            />
          </div>

          {activeProduct && (
            <div className="bg-canvas mt-8 rounded-lg p-4">
              <p className="text-muted-foreground text-xs tracking-wider uppercase">
                Shop this
              </p>
              <div className="mt-2 flex items-center justify-between gap-3">
                <Link
                  href={`/product/${activeProduct.slug}`}
                  className="font-display text-foreground link-underline text-lg"
                >
                  {activeProduct.name}
                </Link>
                <Button
                  href={`/product/${activeProduct.slug}`}
                  variant="dark"
                  size="sm"
                >
                  View
                </Button>
              </div>
            </div>
          )}

          <div className="border-gold/30 bg-gold/5 text-muted-foreground mt-6 flex items-start gap-2 rounded-lg border p-3 text-xs">
            <Sparkles size={14} className="text-gold mt-0.5 shrink-0" />
            <p>
              Upload a selfie or use your camera, then pick shades to preview
              makeup on your photo in real time.
            </p>
          </div>
        </div>
      </div>

      {/* Preset looks */}
      <div className="mt-16">
        <p className="eyebrow">Curated looks</p>
        <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {[
            {
              name: "Soft Glam",
              lips: "#a85c54",
              blush: "#d98a8f",
              eyeshadow: "#c98f78",
              eyeliner: "#3a2418",
              foundation: "#e3bb96",
            },
            {
              name: "Bold Classic",
              lips: "#9c1f2b",
              blush: "#c06a4f",
              eyeshadow: "#9c6b3f",
              eyeliner: "#1c1712",
              foundation: "#d3a074",
            },
            {
              name: "Fresh Nude",
              lips: "#c98d7f",
              blush: "#e0a0a0",
              eyeshadow: "#d9b88f",
              foundation: "#eccdaf",
            },
            {
              name: "Sultry Plum",
              lips: "#6e1f2c",
              blush: "#c06a4f",
              eyeshadow: "#6e4a5e",
              eyeliner: "#1c1712",
              foundation: "#bd8452",
            },
          ].map((look) => (
            <motion.button
              key={look.name}
              whileHover={{ y: -4 }}
              type="button"
              onClick={() =>
                setSelected({
                  lips: look.lips,
                  blush: look.blush,
                  eyeshadow: look.eyeshadow,
                  eyeliner: look.eyeliner,
                  foundation: look.foundation,
                })
              }
              className="border-line bg-surface overflow-hidden rounded-lg border text-left"
            >
              <div className="aspect-square">
                <FaceCanvas {...look} intensity={0.9} photoSrc={userPhoto} />
              </div>
              <p className="font-display text-foreground px-4 py-3 text-lg">
                {look.name}
              </p>
            </motion.button>
          ))}
        </div>
      </div>
    </div>
  );
}
