"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Heart, Menu, Search, ShoppingBag, Sparkles, User, X } from "lucide-react";
import { NAV_LINKS, SITE } from "@/lib/site";
import { useUI } from "@/components/providers/UIProvider";
import { useStore } from "@/components/providers/StoreProvider";
import { cn } from "@/lib/utils";

const ANNOUNCEMENTS = [
  "Complimentary shipping on orders over $75",
  "Earn points on every purchase — join LUMIÈRE Rewards",
  "New: AI Shade Finder — discover your perfect match",
];

export function Header() {
  const pathname = usePathname();
  const { openCart, openSearch, openMenu, close, overlay, openAssistant } = useUI();
  const { cartCount, wishlist, hydrated } = useStore();
  const [scrolled, setScrolled] = useState(false);
  const [announceIndex, setAnnounceIndex] = useState(0);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const timer = setInterval(
      () => setAnnounceIndex((i) => (i + 1) % ANNOUNCEMENTS.length),
      4000,
    );
    return () => clearInterval(timer);
  }, []);

  const menuOpen = overlay === "menu";

  return (
    <header className="fixed inset-x-0 top-0 z-[100]">
      {/* Announcement bar */}
      <div className="bg-espresso text-cream">
        <div className="container-lux flex h-9 items-center justify-center overflow-hidden text-center">
          <AnimatePresence mode="wait">
            <motion.p
              key={announceIndex}
              initial={{ y: 12, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -12, opacity: 0 }}
              transition={{ duration: 0.5 }}
              className="text-[0.65rem] uppercase tracking-[0.25em] text-cream/90"
            >
              {ANNOUNCEMENTS[announceIndex]}
            </motion.p>
          </AnimatePresence>
        </div>
      </div>

      {/* Main bar */}
      <div
        className={cn(
          "border-b transition-all duration-500",
          scrolled
            ? "border-line/80 bg-cream/85 backdrop-blur-xl"
            : "border-transparent bg-canvas/40 backdrop-blur-sm",
        )}
      >
        <nav
          className="container-lux flex h-16 items-center justify-between gap-4"
          aria-label="Primary"
        >
          {/* Left: menu (mobile) + nav (desktop) */}
          <div className="flex flex-1 items-center gap-6">
            <button
              type="button"
              onClick={menuOpen ? close : openMenu}
              className="lg:hidden"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
            >
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
            <ul className="hidden items-center gap-7 lg:flex">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className={cn(
                      "link-underline text-[0.7rem] uppercase tracking-[0.2em] text-cocoa transition-colors hover:text-espresso",
                      pathname === link.href && "text-espresso",
                    )}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Center: wordmark */}
          <Link
            href="/"
            className="shrink-0 text-center"
            aria-label={`${SITE.name} home`}
          >
            <span className="font-display text-2xl tracking-[0.2em] text-espresso md:text-[1.75rem]">
              {SITE.name}
            </span>
          </Link>

          {/* Right: actions */}
          <div className="flex flex-1 items-center justify-end gap-4 md:gap-5">
            <button
              type="button"
              onClick={() => openAssistant()}
              className="hidden items-center gap-1.5 text-cocoa transition-colors hover:text-espresso sm:inline-flex"
              aria-label="Open AI beauty assistant"
            >
              <Sparkles size={18} />
            </button>
            <button
              type="button"
              onClick={openSearch}
              aria-label="Search"
              className="text-cocoa transition-colors hover:text-espresso"
            >
              <Search size={18} />
            </button>
            <Link
              href="/account"
              aria-label="Account"
              className="hidden text-cocoa transition-colors hover:text-espresso sm:block"
            >
              <User size={18} />
            </Link>
            <Link
              href="/wishlist"
              aria-label={`Wishlist, ${wishlist.length} items`}
              className="relative text-cocoa transition-colors hover:text-espresso"
            >
              <Heart size={18} />
              {hydrated && wishlist.length > 0 && (
                <span className="absolute -right-2 -top-2 flex h-4 min-w-4 items-center justify-center rounded-full bg-rose px-1 text-[0.55rem] text-cream">
                  {wishlist.length}
                </span>
              )}
            </Link>
            <button
              type="button"
              onClick={openCart}
              aria-label={`Shopping bag, ${cartCount} items`}
              className="relative text-cocoa transition-colors hover:text-espresso"
            >
              <ShoppingBag size={18} />
              {hydrated && cartCount > 0 && (
                <span className="absolute -right-2 -top-2 flex h-4 min-w-4 items-center justify-center rounded-full bg-espresso px-1 text-[0.55rem] text-cream">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </nav>
      </div>

      <MobileMenu open={menuOpen} onClose={close} />
    </header>
  );
}

function MobileMenu({ open, onClose }: { open: boolean; onClose: () => void }) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.3 }}
          className="border-b border-line bg-cream lg:hidden"
        >
          <ul className="container-lux flex flex-col py-4">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={onClose}
                  className="block py-3 font-display text-2xl text-espresso"
                >
                  {link.label}
                </Link>
              </li>
            ))}
            <li>
              <Link
                href="/account"
                onClick={onClose}
                className="block py-3 font-display text-2xl text-espresso"
              >
                Account
              </Link>
            </li>
          </ul>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
