import { ShadeFinder } from "@/components/shade/ShadeFinder";
import { buildMetadata, breadcrumbSchema } from "@/lib/seo";
import { JsonLd } from "@/components/ui/JsonLd";

export const metadata = buildMetadata({
  title: "AI Shade Finder",
  path: "/shade-finder",
  description:
    "Find your perfect foundation shade in seconds with the LUMIÈRE AI Shade Finder. Upload a selfie or use your camera — your photo never leaves your device.",
});

export default function ShadeFinderPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", url: "/" },
          { name: "AI Shade Finder", url: "/shade-finder" },
        ])}
      />
      <ShadeFinder />
    </>
  );
}
