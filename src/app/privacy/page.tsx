import { PolicyPage } from "@/components/ui/PolicyPage";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Privacy Policy",
  path: "/privacy",
});

export default function Page() {
  return <PolicyPage slug="privacy" />;
}
