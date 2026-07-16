"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Bell,
  Heart,
  Home,
  MapPin,
  Package,
  Repeat,
  Settings,
  Sparkles,
  Star,
  UserRound,
} from "lucide-react";
import { useStore } from "@/components/providers/StoreProvider";
import { getProductById, getProductBySlug } from "@/lib/products";
import {
  ADDRESSES,
  BEAUTY_PROFILE,
  CUSTOMER,
  ORDERS,
  SAVED_ROUTINES,
  SUBSCRIPTIONS,
  nextTier,
  tierForPoints,
} from "@/lib/account";
import { EditorialMedia, motifForCategory } from "@/components/ui/EditorialMedia";
import { ProductCard } from "@/components/commerce/ProductCard";
import { Button } from "@/components/ui/Button";
import { RewardsProgram } from "@/components/rewards/RewardsProgram";
import { cn, formatDate, formatPrice } from "@/lib/utils";

type Tab =
  | "dashboard"
  | "orders"
  | "wishlist"
  | "addresses"
  | "rewards"
  | "profile"
  | "routines"
  | "recent"
  | "subscriptions"
  | "settings";

const TABS: { key: Tab; label: string; icon: typeof Home }[] = [
  { key: "dashboard", label: "Dashboard", icon: Home },
  { key: "orders", label: "Orders", icon: Package },
  { key: "wishlist", label: "Wishlist", icon: Heart },
  { key: "addresses", label: "Addresses", icon: MapPin },
  { key: "rewards", label: "Rewards", icon: Star },
  { key: "profile", label: "Beauty Profile", icon: Sparkles },
  { key: "routines", label: "Saved Routines", icon: Repeat },
  { key: "recent", label: "Recently Viewed", icon: UserRound },
  { key: "subscriptions", label: "Subscriptions", icon: Bell },
  { key: "settings", label: "Settings", icon: Settings },
];

export function AccountDashboard() {
  const [tab, setTab] = useState<Tab>("dashboard");
  const { points, wishlist, recentlyViewed, hydrated } = useStore();
  const tier = tierForPoints(points);
  const upcoming = nextTier(points);

  return (
    <div className="container-lux pb-24 pt-36">
      <div className="border-b border-line pb-8">
        <span className="eyebrow">Bonjour, {CUSTOMER.firstName}</span>
        <h1 className="mt-4 font-display text-5xl text-espresso md:text-6xl">Your Account</h1>
        <p className="mt-3 flex items-center gap-2 text-taupe">
          <span className="h-2 w-2 rounded-full" style={{ background: tier.accent }} />
          {tier.tier} member · {points.toLocaleString()} points
        </p>
      </div>

      <div className="mt-10 grid gap-10 lg:grid-cols-[240px_1fr]">
        {/* Sidebar */}
        <aside>
          <nav aria-label="Account sections" className="no-scrollbar flex gap-2 overflow-x-auto lg:sticky lg:top-28 lg:flex-col lg:gap-1">
            {TABS.map((t) => {
              const Icon = t.icon;
              return (
                <button
                  key={t.key}
                  type="button"
                  onClick={() => setTab(t.key)}
                  className={cn(
                    "flex shrink-0 items-center gap-3 rounded-full px-4 py-2.5 text-left text-sm transition-colors lg:rounded-md",
                    tab === t.key ? "bg-espresso text-cream" : "text-cocoa hover:bg-sand/60",
                  )}
                >
                  <Icon size={16} /> {t.label}
                </button>
              );
            })}
          </nav>
        </aside>

        {/* Panel */}
        <motion.div key={tab} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
          {tab === "dashboard" && (
            <div className="space-y-8">
              <div className="grid gap-4 sm:grid-cols-3">
                <StatCard label="Reward points" value={points.toLocaleString()} sub={upcoming ? `${upcoming.minPoints - points} to ${upcoming.tier}` : "Top tier"} />
                <StatCard label="Total orders" value={String(ORDERS.length)} sub="Lifetime" />
                <StatCard label="Membership" value={tier.tier} sub={`Since ${CUSTOMER.memberSince}`} />
              </div>

              <Panel title="Latest order">
                <OrderRow order={ORDERS[0]} />
              </Panel>

              <Panel title="Your beauty profile">
                <BeautyProfile />
              </Panel>
            </div>
          )}

          {tab === "orders" && (
            <div className="space-y-6">
              {ORDERS.map((order) => (
                <Panel key={order.id} title={`Order ${order.id}`} subtitle={`${formatDate(order.date)} · ${formatPrice(order.total)}`}>
                  <OrderRow order={order} />
                </Panel>
              ))}
            </div>
          )}

          {tab === "wishlist" && (
            <div>
              {!hydrated ? null : wishlist.length === 0 ? (
                <Empty title="Your wishlist is empty" cta />
              ) : (
                <ul className="grid grid-cols-2 gap-x-5 gap-y-10 md:grid-cols-3">
                  {wishlist.map((id) => {
                    const product = getProductById(id);
                    return product ? (
                      <li key={id}><ProductCard product={product} /></li>
                    ) : null;
                  })}
                </ul>
              )}
            </div>
          )}

          {tab === "addresses" && (
            <div className="grid gap-4 sm:grid-cols-2">
              {ADDRESSES.map((addr) => (
                <div key={addr.id} className="rounded-lg border border-line bg-cream p-6">
                  <div className="flex items-center justify-between">
                    <p className="font-display text-xl text-espresso">{addr.label}</p>
                    {addr.default && <span className="rounded-full bg-champagne/60 px-3 py-1 text-[0.6rem] uppercase tracking-wider text-cocoa">Default</span>}
                  </div>
                  <address className="mt-3 text-sm not-italic leading-relaxed text-taupe">
                    {addr.name}<br />{addr.line}<br />{addr.city}, {addr.region} {addr.zip}<br />{addr.country}
                  </address>
                  <div className="mt-4 flex gap-4 text-xs uppercase tracking-wider">
                    <button type="button" className="text-cocoa hover:text-espresso">Edit</button>
                    <button type="button" className="text-taupe hover:text-error">Remove</button>
                  </div>
                </div>
              ))}
              <button type="button" className="flex min-h-[180px] items-center justify-center rounded-lg border border-dashed border-line text-sm text-taupe transition-colors hover:border-espresso hover:text-espresso">
                + Add new address
              </button>
            </div>
          )}

          {tab === "rewards" && <RewardsProgram points={points} compact />}

          {tab === "profile" && (
            <Panel title="Beauty profile">
              <BeautyProfile />
              <div className="mt-6 flex gap-3">
                <Button href="/quiz" variant="dark" size="sm">Retake quiz</Button>
                <Button href="/shade-finder" variant="secondary" size="sm">Update shade match</Button>
              </div>
            </Panel>
          )}

          {tab === "routines" && (
            <div className="grid gap-4 sm:grid-cols-2">
              {SAVED_ROUTINES.map((routine) => (
                <div key={routine.id} className="rounded-lg border border-line bg-cream p-6">
                  <p className="font-display text-2xl text-espresso">{routine.name}</p>
                  <ol className="mt-4 space-y-2">
                    {routine.steps.map((step, i) => (
                      <li key={step} className="flex items-center gap-3 text-sm text-cocoa">
                        <span className="flex h-6 w-6 items-center justify-center rounded-full bg-champagne/60 text-xs text-espresso">{i + 1}</span>
                        {step}
                      </li>
                    ))}
                  </ol>
                </div>
              ))}
            </div>
          )}

          {tab === "recent" && (
            <div>
              {!hydrated ? null : recentlyViewed.length === 0 ? (
                <Empty title="Nothing viewed yet" cta />
              ) : (
                <ul className="grid grid-cols-2 gap-x-5 gap-y-10 md:grid-cols-3">
                  {recentlyViewed.map((id) => {
                    const product = getProductById(id);
                    return product ? <li key={id}><ProductCard product={product} /></li> : null;
                  })}
                </ul>
              )}
            </div>
          )}

          {tab === "subscriptions" && (
            <div className="space-y-4">
              {SUBSCRIPTIONS.map((sub) => {
                const product = getProductBySlug(
                  sub.product.toLowerCase().includes("serum") ? "midnight-serum" : "rose-hydra-cream",
                );
                return (
                  <div key={sub.id} className="flex flex-wrap items-center gap-4 rounded-lg border border-line bg-cream p-5">
                    {product && (
                      <div className="h-16 w-14 overflow-hidden rounded-md">
                        <EditorialMedia seed={product.slug} motif={motifForCategory(product.category)} className="h-full w-full" rounded={false} />
                      </div>
                    )}
                    <div className="flex-1">
                      <p className="font-display text-xl text-espresso">{sub.product}</p>
                      <p className="text-sm text-taupe">{sub.cadence} · Next: {formatDate(sub.next)}</p>
                    </div>
                    <span className="text-sm font-medium text-espresso">{formatPrice(sub.price)}</span>
                    <div className="flex gap-3 text-xs uppercase tracking-wider">
                      <button type="button" className="text-cocoa hover:text-espresso">Manage</button>
                      <button type="button" className="text-taupe hover:text-error">Pause</button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {tab === "settings" && (
            <div className="max-w-lg space-y-6">
              <Panel title="Profile">
                <div className="space-y-4">
                  <SettingRow label="Name" value={CUSTOMER.name} />
                  <SettingRow label="Email" value={CUSTOMER.email} />
                  <SettingRow label="Password" value="••••••••" />
                </div>
              </Panel>
              <Panel title="Preferences">
                <Toggle label="Email me new launches & offers" defaultChecked />
                <Toggle label="SMS order updates" />
                <Toggle label="Personalized recommendations" defaultChecked />
              </Panel>
              <Link href="/" className="block text-sm text-error hover:underline">Sign out</Link>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
}

function StatCard({ label, value, sub }: { label: string; value: string; sub: string }) {
  return (
    <div className="rounded-lg border border-line bg-cream p-6">
      <p className="text-xs uppercase tracking-[0.2em] text-taupe">{label}</p>
      <p className="mt-3 font-display text-4xl text-espresso">{value}</p>
      <p className="mt-1 text-xs text-taupe">{sub}</p>
    </div>
  );
}

function Panel({ title, subtitle, children }: { title: string; subtitle?: string; children: React.ReactNode }) {
  return (
    <section className="rounded-lg border border-line bg-cream p-6">
      <div className="mb-5 flex items-baseline justify-between">
        <h2 className="font-display text-2xl text-espresso">{title}</h2>
        {subtitle && <span className="text-xs text-taupe">{subtitle}</span>}
      </div>
      {children}
    </section>
  );
}

function OrderRow({ order }: { order: (typeof ORDERS)[number] }) {
  return (
    <div>
      <div className="flex flex-wrap items-center gap-3">
        {order.items.map((item) => (
          <div key={item.name} className="flex items-center gap-3">
            <div className="h-14 w-12 overflow-hidden rounded-md">
              <EditorialMedia seed={item.image} motif="jar" className="h-full w-full" rounded={false} />
            </div>
            <span className="text-sm text-cocoa">{item.name}</span>
          </div>
        ))}
      </div>
      {/* Tracking */}
      <div className="mt-6 flex items-center">
        {order.tracking.map((step, i) => (
          <div key={step.label} className="flex flex-1 items-center last:flex-none">
            <div className="flex flex-col items-center gap-1.5">
              <span className={cn("h-3 w-3 rounded-full", step.complete ? "bg-gold" : "border border-line bg-cream")} />
              <span className="hidden text-[0.55rem] uppercase tracking-wider text-taupe sm:block">{step.label}</span>
            </div>
            {i < order.tracking.length - 1 && (
              <div className="mx-1 h-px flex-1" style={{ background: step.complete ? "var(--color-gold)" : "var(--color-line)" }} />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

function BeautyProfile() {
  const entries = [
    ["Skin type", BEAUTY_PROFILE.skinType],
    ["Undertone", BEAUTY_PROFILE.undertone],
    ["Depth", BEAUTY_PROFILE.tone],
    ["Shade match", BEAUTY_PROFILE.shadeMatch],
    ["Favorite finish", BEAUTY_PROFILE.favoriteFinish],
    ["Concerns", BEAUTY_PROFILE.concerns.join(", ")],
  ];
  return (
    <dl className="grid gap-4 sm:grid-cols-2">
      {entries.map(([label, value]) => (
        <div key={label as string}>
          <dt className="text-xs uppercase tracking-wider text-taupe">{label}</dt>
          <dd className="mt-1 text-espresso">{value}</dd>
        </div>
      ))}
    </dl>
  );
}

function SettingRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between border-b border-line pb-3">
      <div>
        <p className="text-xs uppercase tracking-wider text-taupe">{label}</p>
        <p className="text-espresso">{value}</p>
      </div>
      <button type="button" className="text-xs uppercase tracking-wider text-cocoa hover:text-espresso">Edit</button>
    </div>
  );
}

function Toggle({ label, defaultChecked }: { label: string; defaultChecked?: boolean }) {
  const [on, setOn] = useState(Boolean(defaultChecked));
  return (
    <label className="flex items-center justify-between py-2">
      <span className="text-sm text-cocoa">{label}</span>
      <button
        type="button"
        role="switch"
        aria-checked={on}
        onClick={() => setOn((v) => !v)}
        className={cn("relative h-6 w-11 rounded-full transition-colors", on ? "bg-espresso" : "bg-nude")}
      >
        <span className={cn("absolute top-0.5 h-5 w-5 rounded-full bg-cream transition-all", on ? "left-[22px]" : "left-0.5")} />
      </button>
    </label>
  );
}

function Empty({ title, cta }: { title: string; cta?: boolean }) {
  return (
    <div className="flex min-h-[30vh] flex-col items-center justify-center gap-4 text-center">
      <p className="font-display text-2xl text-espresso">{title}</p>
      {cta && <Button href="/shop" variant="dark" size="sm">Browse products</Button>}
    </div>
  );
}
