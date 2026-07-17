"use client";

import { motion } from "framer-motion";
import { Gift, PartyPopper, Sparkles, Users } from "lucide-react";
import { TIERS, nextTier, tierForPoints } from "@/lib/account";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";

const WAYS_TO_EARN = [
  { icon: Sparkles, label: "Make a purchase", detail: "1 point per $1 spent" },
  {
    icon: PartyPopper,
    label: "Celebrate a birthday",
    detail: "250 bonus points",
  },
  { icon: Users, label: "Refer a friend", detail: "500 points each" },
  { icon: Gift, label: "Write a review", detail: "50 points per review" },
];

const REDEEM = [
  { points: 250, reward: "$10 off your next order" },
  { points: 500, reward: "Deluxe mini of your choice" },
  { points: 1000, reward: "$50 reward + free shipping" },
  { points: 2000, reward: "Exclusive limited product" },
];

export function RewardsProgram({
  points,
  compact,
}: {
  points: number;
  compact?: boolean;
}) {
  const tier = tierForPoints(points);
  const upcoming = nextTier(points);
  const progressToNext = upcoming
    ? ((points - tier.minPoints) / (upcoming.minPoints - tier.minPoints)) * 100
    : 100;

  return (
    <div className={compact ? "" : "space-y-20"}>
      {/* Status card */}
      <div className="bg-espresso text-cream relative overflow-hidden rounded-lg p-8 md:p-10">
        <div className="absolute inset-0 opacity-25">
          <div className="animate-gradient absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,#b08d57_0%,transparent_45%),radial-gradient(circle_at_80%_60%,#c89a8a_0%,transparent_45%)]" />
        </div>
        <div className="relative">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <span className="text-gold-soft text-[0.7rem] tracking-[0.3em] uppercase">
                Your status
              </span>
              <p className="font-display mt-2 flex items-center gap-3 text-4xl">
                <span
                  className="h-4 w-4 rounded-full"
                  style={{ background: tier.accent }}
                />
                {tier.tier}
              </p>
            </div>
            <div className="text-right">
              <p className="font-display text-5xl">{points.toLocaleString()}</p>
              <p className="text-cream/60 text-xs tracking-wider uppercase">
                points
              </p>
            </div>
          </div>

          {upcoming ? (
            <div className="mt-8">
              <div className="text-cream/70 flex justify-between text-xs">
                <span>{tier.tier}</span>
                <span>
                  {upcoming.minPoints - points} points to {upcoming.tier}
                </span>
              </div>
              <div className="bg-cream/15 mt-2 h-2 overflow-hidden rounded-full">
                <motion.div
                  className="gradient-gold h-full"
                  initial={{ width: 0 }}
                  whileInView={{ width: `${progressToNext}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
                />
              </div>
            </div>
          ) : (
            <p className="text-cream/70 mt-8 text-sm">
              You&apos;ve reached our highest tier. Thank you.
            </p>
          )}
        </div>
      </div>

      {/* Tiers */}
      <div className={compact ? "mt-12" : ""}>
        {!compact && (
          <div className="mb-10 text-center">
            <span className="eyebrow">The tiers</span>
            <h2 className="font-display text-espresso mt-3 text-4xl">
              Rise through the house
            </h2>
          </div>
        )}
        <div className="grid gap-4 md:grid-cols-4">
          {TIERS.map((t) => (
            <Reveal as="div" key={t.tier}>
              <div
                className={cn(
                  "bg-cream flex h-full flex-col rounded-lg border p-6",
                  t.tier === tier.tier
                    ? "border-gold shadow-soft"
                    : "border-line",
                )}
              >
                <span
                  className="h-3 w-3 rounded-full"
                  style={{ background: t.accent }}
                />
                <p className="font-display text-espresso mt-4 text-2xl">
                  {t.tier}
                </p>
                <p className="text-taupe text-xs tracking-wider uppercase">
                  {t.minPoints === 0
                    ? "From day one"
                    : `${t.minPoints.toLocaleString()}+ points`}
                </p>
                <ul className="text-cocoa mt-4 space-y-2 text-sm">
                  {t.perks.map((perk) => (
                    <li key={perk} className="flex items-start gap-2">
                      <span className="bg-gold mt-1.5 h-1 w-1 shrink-0 rounded-full" />{" "}
                      {perk}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Earn + redeem */}
      <div className={cn("grid gap-10 lg:grid-cols-2", compact && "mt-12")}>
        <div>
          <h3 className="font-display text-espresso text-2xl">Ways to earn</h3>
          <ul className="mt-6 space-y-4">
            {WAYS_TO_EARN.map((way) => {
              const Icon = way.icon;
              return (
                <li
                  key={way.label}
                  className="border-line bg-cream flex items-center gap-4 rounded-lg border p-4"
                >
                  <span className="bg-champagne/60 text-cocoa flex h-11 w-11 items-center justify-center rounded-full">
                    <Icon size={18} />
                  </span>
                  <div>
                    <p className="text-espresso">{way.label}</p>
                    <p className="text-taupe text-xs">{way.detail}</p>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
        <div>
          <h3 className="font-display text-espresso text-2xl">
            Ways to redeem
          </h3>
          <ul className="mt-6 space-y-4">
            {REDEEM.map((r) => (
              <li
                key={r.points}
                className="border-line bg-cream flex items-center justify-between rounded-lg border p-4"
              >
                <span className="text-cocoa">{r.reward}</span>
                <span
                  className={cn(
                    "rounded-full px-3 py-1 text-xs",
                    points >= r.points
                      ? "gradient-gold text-espresso"
                      : "bg-sand text-taupe",
                  )}
                >
                  {r.points} pts
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
