import { useState } from "react";
import works from "../../content/works.json";
export function WorkList({ items }: { items: typeof works }) {
  return (
    <div className="work-list">
      {items.map((w) => (
        <a className="entry" key={w.slug} href={"/work/" + w.slug + "/"}>
          <span>
            <small>{[w.year, w.status].filter(Boolean).join(" · ")}</small>
            <strong>{w.title}</strong>
          </span>
          <span aria-hidden="true">↗</span>
        </a>
      ))}
    </div>
  );
}
function Essays({ items }: { items: typeof works }) {
  return <div className="essay-list">{items.map(w => {
    const url = "/work/" + w.slug + "/";
    return <article className="essay-block" key={w.slug}>
      <small>{[w.status, w.year].filter(Boolean).join(" · ")}</small>
      <h2><a href={url}>{w.essayTitle}</a></h2>
      <p>{w.lead}</p>
      <a className="cta" href={url} aria-label={"Read " + w.essayTitle}>{w.maturity === "Exploratory" ? "Read the inquiry" : "Continue reading"}</a>
    </article>;
  })}</div>;
}

export function Archive({ writing = false }: { writing?: boolean }) {
  const [q, setQ] = useState(""),
    [type, setType] = useState("");
  const highlights = ["path-flow", "temporal-geometry", "automl"];
  const base = writing ? works.filter((w) => w.domain === "writing") : [
    ...highlights.map(slug => works.find(w => w.slug === slug)!),
    ...works.filter(w => !highlights.includes(w.slug)),
  ];
  const list = base.filter(
    (w) =>
      (!type || w.status === type) &&
      [w.title, w.essayTitle, w.lead, w.label, w.authors, w.question]
        .join(" ")
        .toLowerCase()
        .includes(q.toLowerCase().trim()),
  );
  return (
    <article className="landing">
      <p className="rubric">
        {writing ? "Models and arguments" : "Research archive"}
      </p>
      <h1>{writing ? "Independent writing" : "Collected works"}</h1>
      <p className="lead">
        {writing
          ? "Essays on labour, political representation and the limits of formal reasoning, with the papers and working notes behind them."
          : "Browse the papers, manuscripts, software and open investigations. Each record identifies its source and the scope of its claims."}
      </p>
      <div className="search-controls">
        <label>
          Search the archive
          <input
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Title, author or question"
          />
        </label>
        <label>
          Type of work
          <select value={type} onChange={(e) => setType(e.target.value)}>
            <option value="">All types</option>
            {[...new Set(base.map((w) => w.status))].sort().map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
        </label>
      </div>
      <p role="status">
        {list.length} {list.length === 1 ? "record" : "records"}
      </p>
      {writing ? <Essays items={list} /> : <WorkList items={list} />}
      {!list.length && (
        <div className="inquiry">
          <p>No records match this search.</p>
          <button
            onClick={() => {
              setQ("");
              setType("");
            }}
          >
            Clear filters
          </button>
        </div>
      )}
    </article>
  );
}
