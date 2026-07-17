import { Truck, RefreshCcw, Globe, ShieldCheck } from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Shipping & Returns",
  path: "/shipping",
  description:
    "Complimentary carbon-neutral shipping over $75 and free 30-day returns.",
});

const CARDS = [
  {
    icon: Truck,
    title: "Complimentary shipping",
    body: "Free on orders over $75. Standard 2–4 business days, with express and overnight at checkout.",
  },
  {
    icon: Globe,
    title: "Worldwide delivery",
    body: "We ship to over 40 countries with fully tracked, duty-transparent delivery.",
  },
  {
    icon: RefreshCcw,
    title: "Free 30-day returns",
    body: "Changed your mind? Return any product within 30 days, even if opened.",
  },
  {
    icon: ShieldCheck,
    title: "Carbon-neutral",
    body: "Every parcel is offset and shipped in recyclable, plastic-free packaging.",
  },
];

export default function ShippingPage() {
  return (
    <div className="container-lux pt-36 pb-24">
      <PageHeader
        eyebrow="Client care"
        title="Shipping & Returns"
        description="Considered delivery, and a promise: if it isn't right, we'll make it right."
      />
      <div className="mt-12 grid gap-4 sm:grid-cols-2">
        {CARDS.map((card) => {
          const Icon = card.icon;
          return (
            <div
              key={card.title}
              className="border-line bg-cream rounded-lg border p-8"
            >
              <span className="bg-champagne/60 text-cocoa flex h-12 w-12 items-center justify-center rounded-full">
                <Icon size={22} />
              </span>
              <h2 className="font-display text-espresso mt-5 text-2xl">
                {card.title}
              </h2>
              <p className="text-taupe mt-2 leading-relaxed">{card.body}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
