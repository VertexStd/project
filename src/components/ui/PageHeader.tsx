export function PageHeader({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="border-b border-line pb-10">
      <span className="eyebrow">{eyebrow}</span>
      <h1 className="mt-4 font-display text-5xl text-espresso md:text-6xl">{title}</h1>
      {description && <p className="mt-4 max-w-2xl text-taupe">{description}</p>}
    </div>
  );
}
