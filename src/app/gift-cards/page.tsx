import { GiftCards } from "@/components/commerce/GiftCards";
import { PageHeader } from "@/components/ui/PageHeader";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Gift Cards",
  path: "/gift-cards",
  description:
    "The perfect gift — a LUMIÈRE digital gift card, delivered by email and never expiring.",
});

export default function GiftCardsPage() {
  return (
    <div className="container-lux pt-36 pb-24">
      <PageHeader
        eyebrow="Gifting"
        title="Gift cards"
        description="For the beauty lover who knows exactly what they want — and the one still discovering."
      />
      <div className="mt-14">
        <GiftCards />
      </div>
    </div>
  );
}
