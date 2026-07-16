"use client";

import { useStore } from "@/components/providers/StoreProvider";
import { RewardsProgram } from "@/components/rewards/RewardsProgram";
import { Button } from "@/components/ui/Button";

export function RewardsPageView() {
  const { points } = useStore();
  return (
    <div className="container-lux pb-24 pt-36">
      <div className="mx-auto max-w-2xl text-center">
        <span className="eyebrow">LUMIÈRE Rewards</span>
        <h1 className="mt-4 font-display text-5xl text-espresso md:text-6xl">Every ritual, rewarded</h1>
        <p className="mt-4 text-taupe">
          A loyalty program as considered as our formulas. Earn points, unlock
          exclusive rewards, and enjoy the privileges of the house.
        </p>
        <div className="mt-8 flex justify-center gap-3">
          <Button href="/account" variant="dark">View your rewards</Button>
          <Button href="/shop" variant="secondary">Start earning</Button>
        </div>
      </div>
      <div className="mt-16">
        <RewardsProgram points={points} />
      </div>
    </div>
  );
}
