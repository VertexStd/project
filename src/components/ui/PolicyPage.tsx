import { PageHeader } from "@/components/ui/PageHeader";
import { POLICIES } from "@/lib/content";

export function PolicyPage({ slug }: { slug: keyof typeof POLICIES }) {
  const policy = POLICIES[slug];
  return (
    <div className="container-lux pb-24 pt-36">
      <PageHeader eyebrow={policy.eyebrow} title={policy.title} />
      <div className="mx-auto mt-12 max-w-3xl space-y-10">
        {policy.sections.map((section) => (
          <section key={section.heading}>
            <h2 className="font-display text-2xl text-espresso">{section.heading}</h2>
            <p className="mt-3 leading-relaxed text-cocoa">{section.body}</p>
          </section>
        ))}
        <p className="border-t border-line pt-8 text-xs text-taupe">
          Last updated {new Date().getFullYear()}. Questions? Contact our concierge.
        </p>
      </div>
    </div>
  );
}
