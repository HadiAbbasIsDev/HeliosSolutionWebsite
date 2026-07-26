/**
 * Renders a schema.org JSON-LD block. Server component — safe to use in
 * layouts and pages without shipping any client JS.
 */
export function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  )
}
