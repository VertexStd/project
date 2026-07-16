/**
 * Renders a JSON-LD structured-data script. Server-safe; injects schema.org
 * data for rich search results.
 */
export function JsonLd({ data }: { data: object | object[] }) {
  return (
    <script
      type="application/ld+json"
      // Structured data is trusted, static, and generated on the server.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
