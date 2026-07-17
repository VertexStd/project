"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Check, RefreshCcw } from "lucide-react";
import { recommendFromQuiz } from "@/lib/advisor";
import { PRODUCTS } from "@/lib/products";
import { ProductCard } from "@/components/commerce/ProductCard";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";
import type { QuizAnswers } from "@/types";

interface Question {
  id: keyof QuizAnswers;
  title: string;
  subtitle: string;
  type: "single" | "multi" | "tone";
  options?: { value: string; label: string; hint?: string; hex?: string }[];
}

const QUESTIONS: Question[] = [
  {
    id: "skinType",
    title: "What's your skin type?",
    subtitle: "This shapes texture and finish recommendations.",
    type: "single",
    options: [
      { value: "dry", label: "Dry", hint: "Tight, flaky" },
      { value: "oily", label: "Oily", hint: "Shine, larger pores" },
      { value: "combination", label: "Combination", hint: "Oily T-zone" },
      { value: "normal", label: "Normal", hint: "Balanced" },
      {
        value: "sensitive",
        label: "Sensitive",
        hint: "Reactive, easily irritated",
      },
    ],
  },
  {
    id: "skinTone",
    title: "Where's your skin tone?",
    subtitle: "Slide to your closest depth.",
    type: "tone",
  },
  {
    id: "undertone",
    title: "What's your undertone?",
    subtitle: "Check the veins on your wrist for a clue.",
    type: "single",
    options: [
      {
        value: "cool",
        label: "Cool",
        hint: "Pink / blue, silver suits you",
        hex: "#d9b8b8",
      },
      {
        value: "neutral",
        label: "Neutral",
        hint: "A balance of both",
        hex: "#d8c3a5",
      },
      {
        value: "warm",
        label: "Warm",
        hint: "Golden / peach, gold suits you",
        hex: "#d8b483",
      },
    ],
  },
  {
    id: "ageRange",
    title: "Which age range fits you?",
    subtitle: "So we can tailor skincare actives.",
    type: "single",
    options: [
      { value: "under-25", label: "Under 25" },
      { value: "25-34", label: "25–34" },
      { value: "35-44", label: "35–44" },
      { value: "45-plus", label: "45+" },
    ],
  },
  {
    id: "goals",
    title: "What are your beauty goals?",
    subtitle: "Choose all that apply.",
    type: "multi",
    options: [
      { value: "glow", label: "Radiant glow" },
      { value: "anti-aging", label: "Smooth fine lines" },
      { value: "even-tone", label: "Even skin tone" },
      { value: "hydration", label: "Deep hydration" },
      { value: "long-wear", label: "All-day wear" },
      { value: "natural", label: "Natural everyday look" },
    ],
  },
  {
    id: "coverage",
    title: "Preferred coverage?",
    subtitle: "For complexion products.",
    type: "single",
    options: [
      { value: "sheer", label: "Sheer", hint: "A hint of perfecting" },
      { value: "medium", label: "Medium", hint: "Balanced, buildable" },
      { value: "full", label: "Full", hint: "Complete, flawless" },
    ],
  },
  {
    id: "finish",
    title: "Preferred finish?",
    subtitle: "How you like your skin to look.",
    type: "single",
    options: [
      { value: "matte", label: "Matte" },
      { value: "natural", label: "Natural" },
      { value: "satin", label: "Satin" },
      { value: "dewy", label: "Dewy" },
      { value: "radiant", label: "Radiant" },
    ],
  },
  {
    id: "budget",
    title: "What's your budget?",
    subtitle: "We'll prioritize accordingly.",
    type: "single",
    options: [
      { value: "under-40", label: "Under $40" },
      { value: "40-80", label: "$40 – $80" },
      { value: "luxury", label: "$80+" },
    ],
  },
  {
    id: "favorites",
    title: "Any categories you love most?",
    subtitle: "Choose all that apply.",
    type: "multi",
    options: PRODUCTS.slice(0, 6).map((p) => ({
      value: p.slug,
      label: p.name,
    })),
  },
  {
    id: "concerns",
    title: "Any concerns to address?",
    subtitle: "Choose all that apply.",
    type: "multi",
    options: [
      { value: "dryness", label: "Dryness" },
      { value: "fine-lines", label: "Fine lines" },
      { value: "uneven-tone", label: "Uneven tone" },
      { value: "dullness", label: "Dullness" },
      { value: "pores", label: "Visible pores" },
      { value: "longevity", label: "Longevity" },
    ],
  },
];

const TONE_HEXES = [
  "#f3ddc9",
  "#eccdaf",
  "#e3bb96",
  "#d3a074",
  "#bd8452",
  "#a2652f",
  "#8f5626",
  "#6b3d1b",
  "#5a3216",
  "#472712",
];

export function BeautyQuiz() {
  const [index, setIndex] = useState(0);
  const [done, setDone] = useState(false);
  const [answers, setAnswers] = useState<QuizAnswers>({
    goals: [],
    favorites: [],
    concerns: [],
    skinTone: 5,
  });

  const question = QUESTIONS[index];
  const progress = ((index + (done ? 1 : 0)) / QUESTIONS.length) * 100;

  function setSingle(value: string) {
    setAnswers((prev) => ({ ...prev, [question.id]: value }) as QuizAnswers);
  }

  function toggleMulti(value: string) {
    setAnswers((prev) => {
      const current = (prev[question.id] as string[]) ?? [];
      const next = current.includes(value)
        ? current.filter((v) => v !== value)
        : [...current, value];
      return { ...prev, [question.id]: next } as QuizAnswers;
    });
  }

  function next() {
    if (index < QUESTIONS.length - 1) setIndex((i) => i + 1);
    else setDone(true);
  }

  function isAnswered(): boolean {
    const val = answers[question.id];
    if (question.type === "multi") return Array.isArray(val) && val.length > 0;
    if (question.type === "tone") return true;
    return Boolean(val);
  }

  function reset() {
    setIndex(0);
    setDone(false);
    setAnswers({ goals: [], favorites: [], concerns: [], skinTone: 5 });
  }

  const recommendations = done ? recommendFromQuiz(answers) : [];

  if (done) {
    return (
      <div className="container-lux pt-36 pb-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mx-auto max-w-2xl text-center"
        >
          <span className="eyebrow">Your edit is ready</span>
          <h1 className="font-display text-espresso mt-4 text-5xl md:text-6xl">
            Curated just for you
          </h1>
          <p className="text-taupe mt-4">
            Based on your {answers.skinType ?? "unique"} skin,{" "}
            {answers.undertone ?? "balanced"} undertone, and goals, here&apos;s
            the ritual we&apos;d recommend.
          </p>
        </motion.div>

        <ul className="mx-auto mt-14 grid max-w-6xl grid-cols-2 gap-x-5 gap-y-12 md:grid-cols-3">
          {recommendations.map((product, i) => (
            <motion.li
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08 }}
            >
              <ProductCard product={product} />
            </motion.li>
          ))}
        </ul>

        <div className="mt-12 flex justify-center gap-3">
          <Button href="/shop" variant="dark">
            Shop all products
          </Button>
          <button
            type="button"
            onClick={reset}
            className="border-line text-cocoa hover:border-espresso flex items-center gap-2 rounded-full border px-6 text-xs tracking-[0.2em] uppercase"
          >
            <RefreshCcw size={14} /> Retake quiz
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="container-lux flex min-h-screen flex-col pt-32 pb-16">
      {/* Progress */}
      <div className="mx-auto w-full max-w-2xl">
        <div className="text-taupe mb-3 flex items-center justify-between text-xs tracking-[0.2em] uppercase">
          <span>
            Question {index + 1} of {QUESTIONS.length}
          </span>
          <span>{Math.round(progress)}%</span>
        </div>
        <div className="bg-sand h-1 overflow-hidden rounded-full">
          <motion.div
            className="gradient-gold h-full"
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.5 }}
          />
        </div>
      </div>

      <div className="mx-auto flex w-full max-w-2xl flex-1 flex-col justify-center py-10">
        <AnimatePresence mode="wait">
          <motion.div
            key={question.id}
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -40 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          >
            <h2 className="font-display text-espresso text-center text-4xl md:text-5xl">
              {question.title}
            </h2>
            <p className="text-taupe mt-3 text-center">{question.subtitle}</p>

            <div className="mt-10">
              {question.type === "tone" ? (
                <div>
                  <div
                    className="h-8 rounded-full"
                    style={{
                      background: `linear-gradient(90deg, ${TONE_HEXES.join(",")})`,
                    }}
                  />
                  <input
                    type="range"
                    min={1}
                    max={10}
                    value={answers.skinTone ?? 5}
                    onChange={(e) =>
                      setAnswers((prev) => ({
                        ...prev,
                        skinTone: Number(e.target.value),
                      }))
                    }
                    className="accent-espresso mt-4 w-full"
                    aria-label="Skin tone depth"
                  />
                  <div className="text-taupe mt-2 flex justify-between text-xs tracking-wider uppercase">
                    <span>Fair</span>
                    <span>Medium</span>
                    <span>Deep</span>
                  </div>
                </div>
              ) : (
                <div
                  className={cn(
                    "grid gap-3",
                    (question.options?.length ?? 0) > 4
                      ? "sm:grid-cols-3"
                      : "sm:grid-cols-2",
                  )}
                >
                  {question.options?.map((opt) => {
                    const current = answers[question.id];
                    const active =
                      question.type === "multi"
                        ? (current as string[])?.includes(opt.value)
                        : current === opt.value;
                    return (
                      <button
                        key={opt.value}
                        type="button"
                        onClick={() =>
                          question.type === "multi"
                            ? toggleMulti(opt.value)
                            : setSingle(opt.value)
                        }
                        className={cn(
                          "group flex items-center gap-3 rounded-lg border p-4 text-left transition-all",
                          active
                            ? "border-espresso bg-espresso/[0.03]"
                            : "border-line hover:border-cocoa",
                        )}
                      >
                        {opt.hex && (
                          <span
                            className="h-8 w-8 shrink-0 rounded-full ring-1 ring-black/5"
                            style={{ background: opt.hex }}
                          />
                        )}
                        <span className="flex-1">
                          <span className="text-espresso block">
                            {opt.label}
                          </span>
                          {opt.hint && (
                            <span className="text-taupe block text-xs">
                              {opt.hint}
                            </span>
                          )}
                        </span>
                        <span
                          className={cn(
                            "flex h-5 w-5 items-center justify-center rounded-full border transition-all",
                            active
                              ? "border-espresso bg-espresso text-cream"
                              : "border-line",
                          )}
                        >
                          {active && <Check size={12} />}
                        </span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Nav */}
      <div className="mx-auto flex w-full max-w-2xl items-center justify-between">
        <button
          type="button"
          onClick={() => setIndex((i) => Math.max(0, i - 1))}
          disabled={index === 0}
          className="text-cocoa flex items-center gap-2 text-xs tracking-[0.2em] uppercase disabled:opacity-30"
        >
          <ArrowLeft size={16} /> Back
        </button>
        <Button onClick={next} variant="dark" disabled={!isAnswered()}>
          {index === QUESTIONS.length - 1 ? "See my results" : "Continue"}
          <ArrowRight size={16} />
        </Button>
      </div>
    </div>
  );
}
