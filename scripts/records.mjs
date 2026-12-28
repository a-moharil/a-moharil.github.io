import fs from "node:fs";
import assert from "node:assert/strict";
const works = JSON.parse(fs.readFileSync("src/content/works.json", "utf8"));
const pages = JSON.parse(fs.readFileSync("src/content/pages.json", "utf8"));
const ids = new Set(works.map((w) => w.slug));
assert.equal(ids.size, works.length);
const template = fs.readFileSync("dist/index.html", "utf8");
const origin = process.env.SITE_ORIGIN ||
  "https://ambarish-moharil-research-portfolio.samhii.chatgpt.site";
const escape = (s) =>
  s
    .replaceAll("&", "&amp;")
    .replaceAll('"', "&quot;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
function write(path, title, description) {
  const name = escape(title + " | Ir. Ambarish Moharil"),
    desc = escape(description),
    url = origin + path;
  const html = template
    .replace(/<title>.*?<\/title>/, "<title>" + name + "</title>")
    .replace(
      /<meta name="description"[^>]*>/,
      '<meta name="description" content="' + desc + '"/>',
    )
    .replace(
      "</head>",
      `<link rel="canonical" href="${url}"/><meta property="og:type" content="website"/><meta property="og:title" content="${name}"/><meta property="og:description" content="${desc}"/><meta property="og:url" content="${url}"/><meta name="robots" content="index,follow"/></head>`,
    );
  fs.mkdirSync("dist" + path, { recursive: true });
  fs.writeFileSync("dist" + path + "index.html", html);
}
write(
  "/",
  "Research portfolio",
  "Geometry, structure and temporal evolution of neural networks, research software and independent writing.",
);
for (const [id, [name, desc]] of Object.entries(pages))
  write("/" + id + "/", name, desc);
for (const w of works) {
  assert.match(w.slug, /^[a-z0-9-]+$/);
  for (const f of [
    "title",
    "question",
    "status",
    "authors",
    "maturity",
    "source",
  ])
    assert.ok(w[f], w.slug + ": " + f);
  const essay = "src/content/essays/" + w.slug + ".html";
  if (fs.existsSync(essay)) {
    const html = fs.readFileSync(essay, "utf8");
    const ids = [...html.matchAll(/<section id="([^"]+)">\s*<h2>/g)].map((m) => m[1]);
    assert.ok(ids.length, essay + ": no <section id> with an <h2>");
    assert.equal(new Set(ids).size, ids.length, essay + ": duplicate section ids");
    for (const [, src] of html.matchAll(/(?:src|href)="(\/(?:figures|papers)\/[^"#]+)/g))
      assert.ok(fs.existsSync("dist" + src), essay + ": missing " + src);
    assert.doesNotMatch(html, /\\\(|\$\$/, essay + ": unrendered LaTeX");
  } else assert.ok(w.sections.length, w.slug + ": sections");
  for (const [, url] of w.links) {
    if (url.startsWith("/papers/")) assert.ok(fs.existsSync("dist" + url));
    else assert.equal(new URL(url).protocol, "https:");
  }
  for (const id of w.related) assert.ok(ids.has(id));
  write("/work/" + w.slug + "/", w.essayTitle || w.label, w.lead || w.question);
}
console.log(
  "Validated " +
    works.length +
    " work records and " +
    Object.keys(pages).length +
    " section routes.",
);
const domains = JSON.parse(fs.readFileSync("src/content/domains.json", "utf8"));
assert.equal(new Set(domains.map((d) => d.id)).size, domains.length, "duplicate domain ids");
for (const d of domains) {
  assert.match(d.id, /^[a-z0-9-]+$/);
  for (const f of ["name", "short", "question", "body"]) assert.ok(d[f], d.id + ": " + f);
  assert.ok(d.works.length, d.id + ": no works");
  for (const s of d.works) assert.ok(ids.has(s), d.id + ": unknown work " + s);
}
for (const w of works)
  assert.ok(domains.some((d) => d.works.includes(w.slug)), w.slug + ": in no domain");
console.log("Validated " + domains.length + " research domains.");
const reports = JSON.parse(fs.readFileSync("src/content/reports.json", "utf8"));
for (const [slug, r] of Object.entries(reports)) {
  assert.ok(ids.has(slug), "reports.json: unknown work " + slug);
  assert.ok(fs.existsSync("dist" + r.pdf), slug + ": missing " + r.pdf);
  for (const s of r.supplements)
    for (const ext of [".pdf", ".ipynb"])
      assert.ok(fs.existsSync("dist/code/" + slug + "/" + s.file + ext), slug + ": missing " + s.file + ext);
}
console.log("Validated " + Object.keys(reports).length + " report with supplementary files.");
