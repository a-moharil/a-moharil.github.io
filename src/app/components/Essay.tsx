// Long-form essays live as HTML in src/content/essays/<slug>.html.
// Each top-level part is a <section id="…"> whose first child is an <h2>;
// those headings build the "In this essay" contents. Equations are stored
// as native MathML, so no math library is loaded in the browser.
const bodies = import.meta.glob("../../content/essays/*.html", {
  query: "?raw",
  import: "default",
  eager: true,
}) as Record<string, string>;

export function essayBody(slug: string): string | undefined {
  return bodies["../../content/essays/" + slug + ".html"];
}

export function essayContents(html: string): [string, string][] {
  const parts = html.matchAll(
    /<section id="([^"]+)">\s*<h2>([\s\S]*?)<\/h2>/g,
  );
  return [...parts].map(([, id, title]) => [
    id,
    title.replace(/<[^>]+>/g, "").trim(),
  ]);
}

export function EssayBody({ html }: { html: string }) {
  return (
    <div className="essay-body" dangerouslySetInnerHTML={{ __html: html }} />
  );
}
