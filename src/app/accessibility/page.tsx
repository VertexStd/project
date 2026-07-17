import { PolicyPage } from "@/components/ui/PolicyPage";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Accessibility",
  path: "/accessibility",
});

export default function Page() {
  return <PolicyPage slug="accessibility" />;
}
