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

  const reviews = product.reviews.filter((r) => (filter === "video" ? r.hasVideo : true));

  return (
    <div className="grid gap-12 lg:grid-cols-[320px_1fr]">
      {/* Summary */}
      <div className="lg:sticky lg:top-28 lg:self-start">
        <div className="rounded-lg border border-line bg-cream p-8 text-center">
          <p className="font-display text-6xl text-espresso">{product.rating.toFixed(1)}</p>
          <div className="mt-3 flex justify-center">
            <Rating value={product.rating} showValue={false} size={18} />
          </div>
          <p className="mt-2 text-sm text-taupe">
            Based on {product.reviewCount.toLocaleString()} reviews
          </p>

          <div className="mt-6 space-y-2">
            {breakdown.map((count, i) => {
              const stars = 5 - i;
              const pct = total ? (count / total) * 100 : 0;
              return (
                <div key={stars} className="flex items-center gap-3 text-xs">
                  <span className="w-4 text-taupe">{stars}★</span>
                  <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-sand">
                    <motion.div
                      className="h-full gradient-gold"
                      initial={{ width: 0 }}
                      whileInView={{ width: `${pct}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                    />
                  </div>
                  <span className="w-6 text-right text-taupe">{count}</span>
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
        <ul className="divide-y divide-line">
          {reviews.slice(0, visible).map((review) => (
            <li key={review.id} className="py-8 first:pt-0">
              <div className="flex items-start gap-4">
                <span
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full font-display text-lg text-cream"
                  style={{ background: review.avatarColor }}
                  aria-hidden
                >
                  {review.author.charAt(0)}
                </span>
                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                    <span className="font-medium text-espresso">{review.author}</span>
                    {review.verified && (
                      <span className="flex items-center gap-1 text-[0.65rem] uppercase tracking-wider text-success">
                        <CheckCircle2 size={12} /> Verified
                      </span>
                    )}
                    <span className="text-xs text-taupe">{formatDate(review.date)}</span>
                  </div>
                  <div className="mt-2">
                    <Rating value={review.rating} showValue={false} size={13} />
                  </div>
                  <h4 className="mt-3 font-display text-xl text-espresso">{review.title}</h4>
                  <p className="mt-2 text-sm leading-relaxed text-cocoa">{review.body}</p>

                  {review.hasVideo && (
                    <div className="mt-4 flex h-28 w-44 items-center justify-center rounded-md bg-sand">
                      <span className="flex h-11 w-11 items-center justify-center rounded-full bg-cream/90 text-espresso shadow-soft">
                        <Play size={16} fill="currentColor" />
                      </span>
                    </div>
                  )}

                  <button
                    type="button"
                    className="mt-4 inline-flex items-center gap-2 text-xs text-taupe transition-colors hover:text-espresso"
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
            className="mt-6 w-full rounded-full border border-espresso/25 py-3.5 text-xs uppercase tracking-[0.2em] text-espresso transition-colors hover:bg-espresso hover:text-cream"
          >
            Load more reviews
          </button>
        )}
      </div>
    </div>
  );
}
