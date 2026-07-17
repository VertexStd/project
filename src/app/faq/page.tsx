import { FAQS } from "@/lib/content";
import { Accordion } from "@/components/ui/Accordion";
import { PageHeader } from "@/components/ui/PageHeader";
import { JsonLd } from "@/components/ui/JsonLd";
import { buildMetadata, faqSchema, breadcrumbSchema } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "FAQ",
  path: "/faq",
  description:
    "Answers to common questions about LUMIÈRE products, shipping, returns, and rewards.",
});

export default function FaqPage() {
  return (
    <div className="container-lux pt-36 pb-24">
      <JsonLd
        data={[
          faqSchema(FAQS),
          breadcrumbSchema([
            { name: "Home", url: "/" },
            { name: "FAQ", url: "/faq" },
          ]),
        ]}
      />
      <PageHeader
        eyebrow="Client care"
        title="Frequently asked"
        description="Everything you need to know about the house, our products, and your orders."
      />
      <div className="mx-auto mt-12 max-w-3xl">
        <Accordion
          items={FAQS.map((f) => ({
            title: f.question,
            content: <p>{f.answer}</p>,
          }))}
          defaultOpen={0}
        />
      </div>
    </div>
  );
}
