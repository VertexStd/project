import { PageHeader } from "@/components/ui/PageHeader";
import { POLICIES } from "@/lib/content";

export function PolicyPage({ slug }: { slug: keyof typeof POLICIES }) {
  const policy = POLICIES[slug];
  return (
    <div className="container-lux pt-36 pb-24">
      <PageHeader eyebrow={policy.eyebrow} title={policy.title} />
      <div className="mx-auto mt-12 max-w-3xl space-y-10">
        {policy.sections.map((section) => (
          <section key={section.heading}>
            <h2 className="font-display text-espresso text-2xl">
              {section.heading}
            </h2>
            <p className="text-cocoa mt-3 leading-relaxed">{section.body}</p>
          </section>
        ))}
        <p className="border-line text-taupe border-t pt-8 text-xs">
          Last updated {new Date().getFullYear()}. Questions? Contact our
          concierge.
        </p>
      </div>
    </div>
  );
}
