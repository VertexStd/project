import { RewardsPageView } from "@/components/rewards/RewardsPage";
import { buildMetadata, breadcrumbSchema } from "@/lib/seo";
import { JsonLd } from "@/components/ui/JsonLd";

export const metadata = buildMetadata({
  title: "Rewards",
  path: "/rewards",
  description:
    "Join LUMIÈRE Rewards — earn points, unlock birthday gifts, VIP discounts, referral bonuses, and exclusive rewards across Bronze, Silver, Gold, and Diamond tiers.",
});

export default function RewardsPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", url: "/" },
          { name: "Rewards", url: "/rewards" },
        ])}
      />
      <RewardsPageView />
    </>
  );
}
