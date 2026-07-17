import { PolicyPage } from "@/components/ui/PolicyPage";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Terms of Service",
  path: "/terms",
});

export default function Page() {
  return <PolicyPage slug="terms" />;
}
