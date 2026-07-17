"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle2, Play, ThumbsUp } from "lucide-react";
import type { Product } from "@/types";
import { Rating } from "@/components/ui/Rating";
import { ratingBreakdown } from "@/lib/advisor";
import { formatDate } from "@/lib/utils";

export function ProductReviews({ product }: { product: Product }) {
  const [visible, setVisible] = useState(3);
  const [filter, setFilter] = useState<"all" | "video">("all");
  const breakdown = ratingBreakdown(product);
  const total = product.reviews.length;

  const reviews = product.reviews.filter((r) =>
    filter === "video" ? r.hasVideo : true,
  );

  return (
    <div className="grid gap-12 lg:grid-cols-[320px_1fr]">
      {/* Summary */}
      <div className="lg:sticky lg:top-28 lg:self-start">
        <div className="border-line bg-cream rounded-lg border p-8 text-center">
          <p className="font-display text-espresso text-6xl">
            {product.rating.toFixed(1)}
          </p>
          <div className="mt-3 flex justify-center">
            <Rating value={product.rating} showValue={false} size={18} />
          </div>
          <p className="text-taupe mt-2 text-sm">
            Based on {product.reviewCount.toLocaleString()} reviews
          </p>

          <div className="mt-6 space-y-2">
            {breakdown.map((count, i) => {
              const stars = 5 - i;
              const pct = total ? (count / total) * 100 : 0;
              return (
                <div key={stars} className="flex items-center gap-3 text-xs">
                  <span className="text-taupe w-4">{stars}★</span>
                  <div className="bg-sand h-1.5 flex-1 overflow-hidden rounded-full">
                    <motion.div
                      className="gradient-gold h-full"
                      initial={{ width: 0 }}
                      whileInView={{ width: `${pct}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                    />
                  </div>
                  <span className="text-taupe w-6 text-right">{count}</span>
                </div>
              );
            })}
          </div>
        </div>

        <div className="mt-4 flex gap-2">
          <button
            type="button"
            onClick={() => setFilter("all")}
            className={`filter-chip flex-1 ${filter === "all" ? "filter-chip-active" : ""}`}
          >
            All reviews
          </button>
          <button
            type="button"
            onClick={() => setFilter("video")}
            className={`filter-chip flex-1 ${filter === "video" ? "filter-chip-active" : ""}`}
          >
            Video
          </button>
        </div>
      </div>

      {/* List */}
      <div>
        <ul className="divide-line divide-y">
          {reviews.slice(0, visible).map((review) => (
            <li key={review.id} className="py-8 first:pt-0">
              <div className="flex items-start gap-4">
                <span
                  className="font-display text-cream flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-lg"
                  style={{ background: review.avatarColor }}
                  aria-hidden
                >
                  {review.author.charAt(0)}
                </span>
                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                    <span className="text-espresso font-medium">
                      {review.author}
                    </span>
                    {review.verified && (
                      <span className="text-success flex items-center gap-1 text-[0.65rem] tracking-wider uppercase">
                        <CheckCircle2 size={12} /> Verified
                      </span>
                    )}
                    <span className="text-taupe text-xs">
                      {formatDate(review.date)}
                    </span>
                  </div>
                  <div className="mt-2">
                    <Rating value={review.rating} showValue={false} size={13} />
                  </div>
                  <h4 className="font-display text-espresso mt-3 text-xl">
                    {review.title}
                  </h4>
                  <p className="text-cocoa mt-2 text-sm leading-relaxed">
                    {review.body}
                  </p>

                  {review.hasVideo && (
                    <div className="bg-sand mt-4 flex h-28 w-44 items-center justify-center rounded-md">
                      <span className="bg-cream/90 text-espresso shadow-soft flex h-11 w-11 items-center justify-center rounded-full">
                        <Play size={16} fill="currentColor" />
                      </span>
                    </div>
                  )}

                  <button
                    type="button"
                    className="text-taupe hover:text-espresso mt-4 inline-flex items-center gap-2 text-xs transition-colors"
                  >
                    <ThumbsUp size={13} /> Helpful ({review.helpful})
                  </button>
                </div>
              </div>
            </li>
          ))}
        </ul>

        {visible < reviews.length && (
          <button
            type="button"
            onClick={() => setVisible((v) => v + 3)}
            className="border-espresso/25 text-espresso hover:bg-espresso hover:text-cream mt-6 w-full rounded-full border py-3.5 text-xs tracking-[0.2em] uppercase transition-colors"
          >
            Load more reviews
          </button>
        )}
      </div>
    </div>
  );
}
