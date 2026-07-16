"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { SITE } from "@/lib/site";
import { cn } from "@/lib/utils";

const FOOTER_SECTIONS: { title: string; links: { label: string; href: string }[] }[] = [
  {
    title: "Shop",
    links: [
      { label: "All Products", href: "/shop" },
      { label: "Bestsellers", href: "/shop?filter=bestsellers" },
      { label: "New Arrivals", href: "/shop?filter=new" },
      { label: "Gift Sets", href: "/shop?category=sets" },
      { label: "Gift Cards", href: "/gift-cards" },
    ],
  },
  {
    title: "Discover",
    links: [
      { label: "AI Shade Finder", href: "/shade-finder" },
      { label: "Virtual Try-On", href: "/virtual-try-on" },
      { label: "Beauty Quiz", href: "/quiz" },
      { label: "Rewards", href: "/rewards" },
      { label: "Beauty Assistant", href: "/shop" },
    ],
  },
  {
    title: "Client Care",
    links: [
      { label: "My Account", href: "/account" },
      { label: "Order Tracking", href: "/account" },
      { label: "Shipping & Returns", href: "/shipping" },
      { label: "Contact Concierge", href: "/contact" },
      { label: "FAQ", href: "/faq" },
    ],
  },
];

export function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  function onSubscribe(e: React.FormEvent) {
    e.preventDefault();
    if (!email.includes("@")) return;
    setSubscribed(true);
    setEmail("");
  }

  return (
    <footer className="border-t border-line bg-cream" aria-labelledby="footer-heading">
      <h2 id="footer-heading" className="sr-only">
        Footer
      </h2>

      {/* Newsletter */}
      <div className="border-b border-line">
        <div className="container-lux grid gap-8 py-16 md:grid-cols-2 md:items-center md:py-20">
          <div>
            <span className="eyebrow">The List</span>
            <p className="mt-4 max-w-md font-display text-3xl leading-tight text-espresso md:text-4xl">
              Join for early access, rituals, and a welcome gift on your first order.
            </p>
          </div>
          <form onSubmit={onSubscribe} className="w-full md:justify-self-end md:max-w-md">
            <label htmlFor="newsletter" className="sr-only">
              Email address
            </label>
            <div className="flex items-center gap-3 border-b border-espresso/30 pb-3 focus-within:border-espresso">
              <input
                id="newsletter"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email address"
                className="w-full bg-transparent text-sm tracking-wide text-espresso placeholder:text-taupe focus:outline-none"
              />
              <button
                type="submit"
                aria-label="Subscribe"
                className="shrink-0 text-cocoa transition-colors hover:text-espresso"
              >
                <ArrowRight size={20} />
              </button>
            </div>
            <p
              className={cn(
                "mt-3 flex items-center gap-2 text-xs transition-all",
                subscribed ? "text-success opacity-100" : "text-taupe opacity-80",
              )}
              aria-live="polite"
            >
              {subscribed ? (
                <>
                  <Check size={14} /> Welcome to the house. Check your inbox.
                </>
              ) : (
                "By subscribing you agree to our Privacy Policy."
              )}
            </p>
          </form>
        </div>
      </div>

      {/* Links */}
      <div className="container-lux grid gap-10 py-16 md:grid-cols-4">
        <div>
          <Link href="/" className="font-display text-2xl tracking-[0.2em] text-espresso">
            {SITE.name}
          </Link>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-taupe">
            {SITE.tagline} A modern house of luxury beauty — radiant complexion,
            couture color, and clinically-proven skincare.
          </p>
          <div className="mt-6 flex gap-4">
            {Object.entries(SITE.social).map(([name, href]) => (
              <a
                key={name}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="link-underline text-xs uppercase tracking-[0.2em] text-cocoa"
              >
                {name}
              </a>
            ))}
          </div>
        </div>

        {FOOTER_SECTIONS.map((section) => (
          <nav key={section.title} aria-label={section.title}>
            <h3 className="text-[0.7rem] uppercase tracking-[0.25em] text-espresso">
              {section.title}
            </h3>
            <ul className="mt-5 space-y-3">
              {section.links.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="link-underline text-sm text-taupe transition-colors hover:text-espresso"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>

      {/* Bottom bar with Vertex Studio signature */}
      <div className="border-t border-line">
        <div className="container-lux flex flex-col items-center justify-between gap-4 py-8 text-center md:flex-row md:text-left">
          <p className="text-xs text-taupe">
            © {new Date().getFullYear()} {SITE.name}. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link href="/privacy" className="text-xs text-taupe hover:text-espresso">
              Privacy
            </Link>
            <Link href="/terms" className="text-xs text-taupe hover:text-espresso">
              Terms
            </Link>
            <Link href="/accessibility" className="text-xs text-taupe hover:text-espresso">
              Accessibility
            </Link>
          </div>
          <p className="text-xs tracking-wide text-taupe">
            Crafted with precision by{" "}
            <a
              href={SITE.studio.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-1 text-cocoa transition-colors hover:text-espresso"
            >
              <span className="link-underline font-medium">{SITE.studio.name}</span>
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
