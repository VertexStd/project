import { VirtualTryOn } from "@/components/tryon/VirtualTryOn";
import { buildMetadata, breadcrumbSchema } from "@/lib/seo";
import { JsonLd } from "@/components/ui/JsonLd";

export const metadata = buildMetadata({
  title: "Virtual Try-On",
  path: "/virtual-try-on",
  description:
    "Preview lipstick, foundation, blush, eyeshadow, and eyeliner live with the LUMIÈRE Virtual Try-On. AR-ready and beautifully interactive.",
});

export default function VirtualTryOnPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", url: "/" },
          { name: "Virtual Try-On", url: "/virtual-try-on" },
        ])}
      />
      <VirtualTryOn />
    </>
  );
}
