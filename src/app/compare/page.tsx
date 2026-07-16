import { CompareView } from "@/components/commerce/CompareView";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Compare",
  path: "/compare",
  description: "Compare LUMIÈRE products side by side.",
});

export default function ComparePage() {
  return <CompareView />;
}
