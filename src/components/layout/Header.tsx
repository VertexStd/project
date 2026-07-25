"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  Heart,
  Menu,
  Moon,
  Search,
  ShoppingBag,
  Sparkles,
  Sun,
  User,
  X,
} from "lucide-react";
import { NAV_LINKS, SITE } from "@/lib/site";
import { useUI } from "@/components/providers/UIProvider";
import { useStore } from "@/components/providers/StoreProvider";
import { useTheme } from "@/components/providers/ThemeProvider";
import { cn } from "@/lib/utils";

const ANNOUNCEMENTS = [
  "Complimentary shipping on orders over $75",
  "Earn points on every purchase — join LUMIÈRE Rewards",
  "New: AI Shade Finder — discover your perfect match",
];

export function Header() {
  const pathname = usePathname();
  const { openCart, openSearch, openMenu, close, overlay, openAssistant } =
    useUI();
  const { cartCount, wishlist, hydrated } = useStore();
  const { theme, toggleTheme } = useTheme();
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
    <header className="fixed inset-x-0 top-0 z-[100] w-full max-w-full overflow-x-clip">
      {/* Announcement bar */}
      <div className="bg-espresso text-cream w-full">
        <div className="container-lux flex h-9 items-center justify-center overflow-hidden text-center">
          <AnimatePresence mode="wait">
            <motion.p
              key={announceIndex}
              initial={{ y: 12, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -12, opacity: 0 }}
              transition={{ duration: 0.5 }}
              className="text-cream/90 truncate px-1 text-[0.6rem] tracking-[0.18em] uppercase min-[400px]:text-[0.65rem] min-[400px]:tracking-[0.25em]"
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
            : "bg-canvas/40 border-transparent backdrop-blur-sm",
        )}
      >
        <nav
          className="container-lux flex h-14 items-center justify-between gap-2 sm:h-16 sm:gap-4"
          aria-label="Primary"
        >
          {/* Left: menu (mobile) + nav (desktop) */}
          <div className="flex min-w-0 flex-1 items-center gap-6">
            <button
              type="button"
              onClick={menuOpen ? close : openMenu}
              className="text-foreground shrink-0 lg:hidden"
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
                      "link-underline text-muted-foreground hover:text-foreground text-[0.7rem] tracking-[0.2em] uppercase transition-colors",
                      pathname === link.href && "text-foreground",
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
            <span className="font-display text-foreground text-xl tracking-[0.16em] sm:text-2xl sm:tracking-[0.2em] md:text-[1.75rem]">
              {SITE.name}
            </span>
          </Link>

          {/* Right: actions */}
          <div className="flex min-w-0 flex-1 items-center justify-end gap-3 sm:gap-4 md:gap-5">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
            </button>
            <button
              type="button"
              onClick={() => openAssistant()}
              className="text-muted-foreground hover:text-foreground hidden items-center gap-1.5 transition-colors sm:inline-flex"
              aria-label="Open AI beauty assistant"
            >
              <Sparkles size={18} />
            </button>
            <button
              type="button"
              onClick={openSearch}
              aria-label="Search"
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              <Search size={18} />
            </button>
            <Link
              href="/account"
              aria-label="Account"
              className="text-muted-foreground hover:text-foreground hidden transition-colors sm:block"
            >
              <User size={18} />
            </Link>
            <Link
              href="/wishlist"
              aria-label={`Wishlist, ${wishlist.length} items`}
              className="text-muted-foreground hover:text-foreground relative transition-colors"
            >
              <Heart size={18} />
              {hydrated && wishlist.length > 0 && (
                <span className="bg-rose text-cream absolute -top-2 -right-2 flex h-4 min-w-4 items-center justify-center rounded-full px-1 text-[0.55rem]">
                  {wishlist.length}
                </span>
              )}
            </Link>
            <button
              type="button"
              onClick={openCart}
              aria-label={`Shopping bag, ${cartCount} items`}
              className="text-muted-foreground hover:text-foreground relative transition-colors"
            >
              <ShoppingBag size={18} />
              {hydrated && cartCount > 0 && (
                <span className="bg-espresso text-cream absolute -top-2 -right-2 flex h-4 min-w-4 items-center justify-center rounded-full px-1 text-[0.55rem]">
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
          className="border-line bg-surface border-b lg:hidden"
        >
          <ul className="container-lux flex flex-col py-4">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={onClose}
                  className="font-display text-foreground block py-3 text-2xl"
                >
                  {link.label}
                </Link>
              </li>
            ))}
            <li>
              <Link
                href="/account"
                onClick={onClose}
                className="font-display text-foreground block py-3 text-2xl"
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
