import { ContactForm } from "@/components/contact/ContactForm";
import { PageHeader } from "@/components/ui/PageHeader";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Contact",
  path: "/contact",
  description: "Reach the LUMIÈRE concierge — instant chat, email, or phone.",
});

export default function ContactPage() {
  return (
    <div className="container-lux pt-36 pb-24">
      <PageHeader
        eyebrow="We're here"
        title="Contact the house"
        description="However you prefer to reach us, a considered response is never far away."
      />
      <div className="mt-12">
        <ContactForm />
      </div>
    </div>
  );
}
