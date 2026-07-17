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
    <div className="border-line border-b pb-10">
      <span className="eyebrow">{eyebrow}</span>
      <h1 className="font-display text-foreground mt-4 text-5xl md:text-6xl">
        {title}
      </h1>
      {description && (
        <p className="text-muted-foreground mt-4 max-w-2xl">{description}</p>
      )}
    </div>
  );
}
