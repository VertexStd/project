"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";

const TIERS = [
  { name: "Bronze", accent: "#c08457" },
  { name: "Silver", accent: "#b9bcc2" },
  { name: "Gold", accent: "#c9a877" },
  { name: "Diamond", accent: "#bcd6df" },
];

export function RewardsTeaser() {
  return (
    <div className="relative overflow-hidden rounded-lg bg-espresso px-8 py-16 text-cream md:px-16 md:py-24">
      <div className="absolute inset-0 -z-0 opacity-30">
        <div className="animate-gradient absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,#b08d57_0%,transparent_45%),radial-gradient(circle_at_80%_80%,#c89a8a_0%,transparent_45%)]" />
      </div>
      <div className="relative grid gap-10 lg:grid-cols-2 lg:items-center">
        <Reveal>
          <span className="text-[0.7rem] uppercase tracking-[0.32em] text-gold-soft">
            LUMIÈRE Rewards
          </span>
          <h2 className="mt-5 font-display text-4xl leading-tight md:text-5xl">
            Every ritual, rewarded.
          </h2>
          <p className="mt-6 max-w-md text-base leading-relaxed text-cream/75">
            Earn points on every purchase, unlock birthday gifts, VIP previews,
            and exclusive rewards as you rise from Bronze to Diamond.
          </p>
          <div className="mt-10">
            <Button href="/rewards" variant="gold" size="lg">
              Explore rewards
            </Button>
          </div>
        </Reveal>

        <div className="flex flex-col gap-3">
          {TIERS.map((tier, i) => (
            <motion.div
              key={tier.name}
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="flex items-center justify-between rounded-full border border-cream/15 bg-cream/5 px-6 py-4 backdrop-blur"
            >
              <span className="flex items-center gap-3">
                <span
                  className="h-3 w-3 rounded-full"
                  style={{ background: tier.accent }}
                />
                <span className="font-display text-2xl">{tier.name}</span>
              </span>
              <span className="text-xs uppercase tracking-[0.2em] text-cream/60">
                {["Welcome gift", "Early access", "Free shipping", "Concierge"][i]}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
