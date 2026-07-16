import Link from "next/link";
import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <div className="container-lux flex min-h-screen flex-col items-center justify-center py-36 text-center">
      <span className="eyebrow">Error 404</span>
      <h1 className="mt-6 font-display text-7xl text-espresso md:text-9xl">Lost in beauty</h1>
      <p className="mt-4 max-w-md text-taupe">
        The page you&apos;re looking for has moved or never existed. Let&apos;s
        find you something beautiful instead.
      </p>
      <div className="mt-10 flex gap-3">
        <Button href="/" variant="dark">Return home</Button>
        <Link
          href="/shop"
          className="flex items-center rounded-full border border-line px-6 text-xs uppercase tracking-[0.2em] text-cocoa hover:border-espresso"
        >
          Explore the shop
        </Link>
      </div>
    </div>
  );
}
