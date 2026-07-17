"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Camera, Check, RefreshCcw, Sliders, Upload } from "lucide-react";
import { analyzeRgb, sampleAverageColor } from "@/lib/tone";
import { analyzeTone, describeUndertone, matchShade } from "@/lib/advisor";
import { getProductById } from "@/lib/products";
import { ProductImage } from "@/components/ui/ProductImage";
import { imageForProduct } from "@/lib/product-images";
import { Button } from "@/components/ui/Button";
import { useStore } from "@/components/providers/StoreProvider";
import type { ShadeMatchResult, Undertone } from "@/types";
import { cn } from "@/lib/utils";

type Step = "method" | "capture" | "analyzing" | "undertone" | "result";
type Method = "upload" | "camera" | "manual";

const STEPS: { key: Step; label: string }[] = [
  { key: "method", label: "Method" },
  { key: "capture", label: "Capture" },
  { key: "analyzing", label: "Analyze" },
  { key: "undertone", label: "Undertone" },
  { key: "result", label: "Match" },
];

export function ShadeFinder() {
  const { addToCart } = useStore();
  const [step, setStep] = useState<Step>("method");
  const [method, setMethod] = useState<Method>("upload");
  const [preview, setPreview] = useState<string | null>(null);
  const [detected, setDetected] = useState<{
    depth: number;
    undertone: Undertone;
    hex: string;
  } | null>(null);
  const [manualDepth, setManualDepth] = useState(5);
  const [manualUndertone, setManualUndertone] = useState<Undertone>("neutral");
  const [result, setResult] = useState<ShadeMatchResult | null>(null);

  const fileRef = useRef<HTMLInputElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);

  const stepIndex = STEPS.findIndex((s) => s.key === step);

  useEffect(() => {
    return () => stopCamera();
  }, []);

  function stopCamera() {
    streamRef.current?.getTracks().forEach((t) => t.stop());
    streamRef.current = null;
  }

  async function startCamera() {
    setMethod("camera");
    setStep("capture");
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "user" },
        audio: false,
      });
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        await videoRef.current.play();
      }
    } catch {
      // Camera denied/unavailable — fall back to manual.
      setMethod("manual");
      setStep("capture");
    }
  }

  function onFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    setPreview(url);
    setMethod("upload");
    setStep("capture");
    const img = new Image();
    img.onload = () => {
      const avg = sampleAverageColor(img, img.width, img.height);
      if (avg) setDetected(analyzeRgb(avg.r, avg.g, avg.b));
      else setDetected(null);
    };
    img.src = url;
  }

  function captureFromCamera() {
    const video = videoRef.current;
    if (!video) return;
    const avg = sampleAverageColor(
      video,
      video.videoWidth || 640,
      video.videoHeight || 480,
    );
    if (avg) setDetected(analyzeRgb(avg.r, avg.g, avg.b));
    stopCamera();
  }

  function runAnalysis() {
    if (method === "camera") captureFromCamera();
    setStep("analyzing");
    setTimeout(() => {
      const base =
        method === "manual" || !detected
          ? { depth: manualDepth, undertone: manualUndertone }
          : detected;
      setManualUndertone(base.undertone);
      setManualDepth(base.depth);
      setStep("undertone");
    }, 2200);
  }

  function confirmUndertone() {
    const analysis = analyzeTone(manualDepth, manualUndertone);
    setResult(analysis);
    setStep("result");
  }

  function reset() {
    setStep("method");
    setPreview(null);
    setDetected(null);
    setResult(null);
    setManualDepth(5);
    setManualUndertone("neutral");
  }

  const match = result ? matchShade(result) : null;
  const matchedProduct = match ? getProductById(match.product.id) : null;

  return (
    <div className="container-lux pt-36 pb-24">
      <div className="mx-auto max-w-3xl text-center">
        <span className="eyebrow">AI Shade Finder</span>
        <h1 className="font-display text-espresso mt-4 text-5xl md:text-6xl">
          Find your perfect shade
        </h1>
        <p className="text-taupe mt-4">
          Our on-device AI analyzes your skin tone and undertone to match you in
          seconds. Your photo never leaves your device.
        </p>
      </div>

      {/* Step indicator */}
      <div className="mx-auto mt-12 flex max-w-xl items-center justify-between">
        {STEPS.map((s, i) => (
          <div key={s.key} className="flex flex-1 items-center last:flex-none">
            <div className="flex flex-col items-center gap-2">
              <span
                className={cn(
                  "flex h-9 w-9 items-center justify-center rounded-full border text-xs transition-all",
                  i <= stepIndex
                    ? "border-espresso bg-espresso text-cream"
                    : "border-line text-taupe",
                )}
              >
                {i < stepIndex ? <Check size={14} /> : i + 1}
              </span>
              <span className="text-taupe hidden text-[0.6rem] tracking-wider uppercase sm:block">
                {s.label}
              </span>
            </div>
            {i < STEPS.length - 1 && (
              <div className="bg-line mx-2 h-px flex-1">
                <div
                  className="bg-espresso h-full transition-all duration-500"
                  style={{ width: i < stepIndex ? "100%" : "0%" }}
                />
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="mx-auto mt-14 max-w-2xl">
        <AnimatePresence mode="wait">
          {/* Step: method */}
          {step === "method" && (
            <StepCard key="method">
              <h2 className="font-display text-espresso text-center text-3xl">
                How would you like to begin?
              </h2>
              <div className="mt-8 grid gap-4 sm:grid-cols-3">
                <MethodButton
                  icon={<Upload size={22} />}
                  label="Upload a selfie"
                  onClick={() => fileRef.current?.click()}
                />
                <MethodButton
                  icon={<Camera size={22} />}
                  label="Use camera"
                  onClick={startCamera}
                />
                <MethodButton
                  icon={<Sliders size={22} />}
                  label="Choose manually"
                  onClick={() => {
                    setMethod("manual");
                    setStep("capture");
                  }}
                />
              </div>
              <input
                ref={fileRef}
                type="file"
                accept="image/*"
                onChange={onFile}
                className="hidden"
                aria-label="Upload a selfie"
              />
              <p className="text-taupe mt-6 text-center text-xs">
                For the most accurate result, use natural light and a bare face.
              </p>
            </StepCard>
          )}

          {/* Step: capture */}
          {step === "capture" && (
            <StepCard key="capture">
              <h2 className="font-display text-espresso text-center text-3xl">
                {method === "manual"
                  ? "Select your closest tone"
                  : "Confirm your capture"}
              </h2>

              {method === "upload" && preview && (
                <div className="mx-auto mt-8 h-64 w-52 overflow-hidden rounded-lg">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={preview}
                    alt="Your uploaded selfie"
                    className="h-full w-full object-cover"
                  />
                </div>
              )}

              {method === "camera" && (
                <div className="bg-espresso mx-auto mt-8 aspect-[3/4] w-64 overflow-hidden rounded-lg">
                  <video
                    ref={videoRef}
                    playsInline
                    muted
                    className="h-full w-full object-cover"
                  />
                </div>
              )}

              {method === "manual" && (
                <div className="mt-8">
                  <ToneSlider value={manualDepth} onChange={setManualDepth} />
                  <div className="mt-8">
                    <p className="text-cocoa text-center text-[0.7rem] tracking-[0.2em] uppercase">
                      Undertone
                    </p>
                    <UndertonePicker
                      value={manualUndertone}
                      onChange={setManualUndertone}
                    />
                  </div>
                </div>
              )}

              <div className="mt-10 flex justify-center gap-3">
                <Button variant="secondary" onClick={reset}>
                  Back
                </Button>
                <Button variant="dark" onClick={runAnalysis}>
                  Analyze my skin
                </Button>
              </div>
            </StepCard>
          )}

          {/* Step: analyzing */}
          {step === "analyzing" && (
            <StepCard key="analyzing">
              <div className="flex flex-col items-center py-10">
                <div className="relative h-32 w-32">
                  <motion.span
                    className="border-gold/30 border-t-gold absolute inset-0 rounded-full border-2"
                    animate={{ rotate: 360 }}
                    transition={{
                      duration: 1.2,
                      repeat: Infinity,
                      ease: "linear",
                    }}
                  />
                  <div className="gradient-gold absolute inset-4 rounded-full opacity-40 blur-md" />
                  <div
                    className="absolute inset-6 rounded-full"
                    style={{ background: detected?.hex ?? "#d3a074" }}
                  />
                </div>
                <p className="font-display text-espresso mt-8 text-2xl">
                  Analyzing your complexion…
                </p>
                <div className="text-taupe mt-4 space-y-1 text-center text-sm">
                  <AnalyzingLine delay={0}>Detecting skin tone</AnalyzingLine>
                  <AnalyzingLine delay={700}>Measuring undertone</AnalyzingLine>
                  <AnalyzingLine delay={1400}>Matching 24 shades</AnalyzingLine>
                </div>
              </div>
            </StepCard>
          )}

          {/* Step: undertone */}
          {step === "undertone" && (
            <StepCard key="undertone">
              <h2 className="font-display text-espresso text-center text-3xl">
                We detected a {manualUndertone} undertone
              </h2>
              <p className="text-taupe mt-3 text-center text-sm">
                {describeUndertone(manualUndertone)} Adjust if this doesn&apos;t
                look right.
              </p>
              <div className="mt-8">
                <UndertonePicker
                  value={manualUndertone}
                  onChange={setManualUndertone}
                />
              </div>
              <div className="mt-6">
                <ToneSlider value={manualDepth} onChange={setManualDepth} />
              </div>
              <div className="mt-10 flex justify-center gap-3">
                <Button variant="secondary" onClick={() => setStep("capture")}>
                  Back
                </Button>
                <Button variant="dark" onClick={confirmUndertone}>
                  See my match
                </Button>
              </div>
            </StepCard>
          )}

          {/* Step: result */}
          {step === "result" && result && match && matchedProduct && (
            <StepCard key="result" wide>
              <div className="text-center">
                <span className="eyebrow">Your match</span>
                <h2 className="font-display text-espresso mt-3 text-4xl">
                  {match.shadeName}
                </h2>
                <p className="text-taupe mt-2">
                  {result.toneLabel} · {result.undertone} undertone
                </p>
              </div>

              {/* Confidence */}
              <div className="mx-auto mt-8 max-w-sm">
                <div className="text-taupe flex items-center justify-between text-xs">
                  <span>Match confidence</span>
                  <span className="text-espresso font-medium">
                    {result.confidence}%
                  </span>
                </div>
                <div className="bg-sand mt-2 h-2 overflow-hidden rounded-full">
                  <motion.div
                    className="gradient-gold h-full"
                    initial={{ width: 0 }}
                    animate={{ width: `${result.confidence}%` }}
                    transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
                  />
                </div>
              </div>

              {/* Before / after preview — uses your selfie when available */}
              <div className="mt-10 grid gap-6 sm:grid-cols-2">
                <div>
                  <div className="relative aspect-square overflow-hidden rounded-lg">
                    {preview ? (
                      <>
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={preview}
                          alt="Bare skin"
                          className="h-full w-full object-cover saturate-[0.9]"
                        />
                      </>
                    ) : (
                      <ProductImage
                        seed="luminous-silk-foundation"
                        src={imageForProduct("luminous-silk-foundation")}
                        alt="Bare skin reference"
                        className="h-full w-full saturate-[0.85]"
                        rounded={false}
                      />
                    )}
                  </div>
                  <p className="text-muted-foreground mt-2 text-center text-xs tracking-wider uppercase">
                    Bare skin
                  </p>
                </div>
                <div>
                  <div className="ring-gold relative aspect-square overflow-hidden rounded-lg ring-2">
                    {preview ? (
                      <>
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={preview}
                          alt={`With ${match.shadeName}`}
                          className="h-full w-full object-cover"
                        />
                        <div
                          className="pointer-events-none absolute inset-0 mix-blend-soft-light"
                          style={{
                            backgroundColor:
                              match.product.shades?.find(
                                (s) => s.id === match.shadeId,
                              )?.hex ?? "#d3a074",
                            opacity: 0.35,
                          }}
                        />
                      </>
                    ) : (
                      <ProductImage
                        seed={matchedProduct.slug}
                        alt={`With ${match.shadeName}`}
                        className="h-full w-full"
                        rounded={false}
                      />
                    )}
                  </div>
                  <p className="text-gold mt-2 text-center text-xs tracking-wider uppercase">
                    With {match.shadeName}
                  </p>
                </div>
              </div>

              {/* Recommended product */}
              <div className="border-line bg-surface mt-10 flex items-center gap-4 rounded-lg border p-4">
                <Link
                  href={`/product/${matchedProduct.slug}`}
                  className="h-20 w-16 shrink-0 overflow-hidden rounded-md"
                >
                  <ProductImage
                    seed={matchedProduct.slug}
                    alt={matchedProduct.name}
                    className="h-full w-full"
                    rounded={false}
                  />
                </Link>
                <div className="flex-1">
                  <p className="font-display text-espresso text-xl">
                    {matchedProduct.name}
                  </p>
                  <p className="text-taupe text-sm">Shade: {match.shadeName}</p>
                </div>
                <Button
                  variant="dark"
                  onClick={() =>
                    addToCart({
                      productId: matchedProduct.id,
                      shadeId: match.shadeId,
                      quantity: 1,
                    })
                  }
                >
                  Add to bag
                </Button>
              </div>

              <div className="mt-8 flex justify-center">
                <button
                  type="button"
                  onClick={reset}
                  className="text-taupe hover:text-espresso flex items-center gap-2 text-xs tracking-[0.2em] uppercase"
                >
                  <RefreshCcw size={14} /> Start over
                </button>
              </div>
            </StepCard>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

function StepCard({
  children,
  wide,
}: {
  children: React.ReactNode;
  wide?: boolean;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -24 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        "border-line bg-cream shadow-soft mx-auto rounded-lg border p-8 md:p-10",
        wide ? "max-w-2xl" : "max-w-xl",
      )}
    >
      {children}
    </motion.div>
  );
}

function MethodButton({
  icon,
  label,
  onClick,
}: {
  icon: React.ReactNode;
  label: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="group border-line bg-canvas hover:border-gold hover:shadow-soft flex flex-col items-center gap-3 rounded-lg border p-6 transition-all"
    >
      <span className="bg-champagne/60 text-cocoa group-hover:gradient-gold group-hover:text-espresso flex h-14 w-14 items-center justify-center rounded-full transition-colors">
        {icon}
      </span>
      <span className="text-espresso text-sm">{label}</span>
    </button>
  );
}

function ToneSlider({
  value,
  onChange,
}: {
  value: number;
  onChange: (v: number) => void;
}) {
  return (
    <div>
      <p className="text-cocoa mb-3 text-center text-[0.7rem] tracking-[0.2em] uppercase">
        Skin depth
      </p>
      <div
        className="h-6 rounded-full"
        style={{
          background:
            "linear-gradient(90deg,#f3ddc9,#e3bb96,#c8925f,#8f5626,#472712)",
        }}
      />
      <input
        type="range"
        min={1}
        max={10}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="accent-espresso mt-3 w-full"
        aria-label="Skin depth"
      />
      <div className="text-taupe mt-1 flex justify-between text-[0.6rem] tracking-wider uppercase">
        <span>Fair</span>
        <span>Medium</span>
        <span>Deep</span>
      </div>
    </div>
  );
}

function UndertonePicker({
  value,
  onChange,
}: {
  value: Undertone;
  onChange: (u: Undertone) => void;
}) {
  const options: { key: Undertone; label: string; hex: string }[] = [
    { key: "cool", label: "Cool", hex: "#d9b8b8" },
    { key: "neutral", label: "Neutral", hex: "#d8c3a5" },
    { key: "warm", label: "Warm", hex: "#d8b483" },
  ];
  return (
    <div className="mt-3 grid grid-cols-3 gap-3">
      {options.map((o) => (
        <button
          key={o.key}
          type="button"
          onClick={() => onChange(o.key)}
          className={cn(
            "flex flex-col items-center gap-2 rounded-lg border p-4 transition-all",
            value === o.key
              ? "border-espresso bg-espresso/[0.03]"
              : "border-line hover:border-cocoa",
          )}
        >
          <span
            className="h-8 w-8 rounded-full"
            style={{ background: o.hex }}
          />
          <span className="text-espresso text-sm">{o.label}</span>
        </button>
      ))}
    </div>
  );
}

function AnalyzingLine({
  children,
  delay,
}: {
  children: React.ReactNode;
  delay: number;
}) {
  const [done, setDone] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setDone(true), delay + 500);
    return () => clearTimeout(t);
  }, [delay]);
  return (
    <motion.p
      initial={{ opacity: 0.3 }}
      animate={{ opacity: 1 }}
      transition={{ delay: delay / 1000 }}
      className="flex items-center justify-center gap-2"
    >
      {done ? (
        <Check size={14} className="text-success" />
      ) : (
        <span className="h-3.5 w-3.5" />
      )}
      {children}
    </motion.p>
  );
}
