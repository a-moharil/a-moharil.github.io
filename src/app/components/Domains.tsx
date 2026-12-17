import { useEffect, useState } from "react";
import works from "../../content/works.json";
import domains from "../../content/domains.json";
import { WorkList } from "./Archive";

type Domain = (typeof domains)[number];
const work = (slug: string) => works.find((w) => w.slug === slug)!;
const shared = (a: Domain, b: Domain) => a.works.filter((s) => b.works.includes(s));
export const domainsOf = (slug: string) => domains.filter((d) => d.works.includes(slug));

// Domains sit on a circle; a chord joins two domains that share works, and
// its width grows with the number of works they share.
const SIZE = 440,
  C = SIZE / 2,
  R = 148,
  PAD = 96;
const place = (i: number) => {
  const a = -Math.PI / 2 + (i * 2 * Math.PI) / domains.length;
  return { x: C + R * Math.cos(a), y: C + R * Math.sin(a), cos: Math.cos(a), sin: Math.sin(a) };
};
const radius = (d: Domain) => 11 + 4.2 * Math.sqrt(d.works.length);
const chords = domains.flatMap((a, i) =>
  domains.slice(i + 1).map((b, k) => ({ a: a.id, b: b.id, i, j: i + 1 + k, n: shared(a, b).length })),
).filter((c) => c.n > 0);

function DomainMap({
  focus,
  active,
  onPick,
  onHover,
}: {
  focus: string;
  active: string;
  onPick: (id: string) => void;
  onHover: (id: string | null) => void;
}) {
  const near = new Set(chords.flatMap((c) => (c.a === focus ? [c.b] : c.b === focus ? [c.a] : [])));
  return (
    <svg className="domain-map" viewBox={`${-PAD} -24 ${SIZE + 2 * PAD} ${SIZE + 48}`} aria-hidden="true">
      <circle className="domain-orbit" cx={C} cy={C} r={R} />
      {chords.map((c) => {
        const p = place(c.i),
          q = place(c.j);
        const lit = c.a === focus || c.b === focus;
        return (
          <path
            key={c.a + c.b}
            className={"domain-chord" + (lit ? " is-lit" : "")}
            d={`M${p.x},${p.y} Q${C + (p.x + q.x - 2 * C) * 0.18},${C + (p.y + q.y - 2 * C) * 0.18} ${q.x},${q.y}`}
            strokeWidth={1 + 1.7 * c.n}
          />
        );
      })}
      {domains.map((d, i) => {
        const p = place(i),
          r = radius(d);
        const lx = C + (R + r + 12) * p.cos,
          ly = C + (R + r + 12) * p.sin;
        const anchor = Math.abs(p.cos) < 0.2 ? "middle" : p.cos > 0 ? "start" : "end";
        const state =
          d.id === active ? " is-active" : d.id === focus ? " is-focus" : near.has(d.id) ? " is-near" : "";
        return (
          <g
            key={d.id}
            className={"domain-node" + state}
            onClick={() => onPick(d.id)}
            onMouseEnter={() => onHover(d.id)}
            onMouseLeave={() => onHover(null)}
          >
            <circle cx={p.x} cy={p.y} r={r + 10} className="domain-hit" />
            <circle cx={p.x} cy={p.y} r={r} />
            <text x={p.x} y={p.y} dy="0.35em" textAnchor="middle" className="domain-count">
              {d.works.length}
            </text>
            <text x={lx} y={ly} dy={p.sin > 0.9 ? "0.9em" : p.sin < -0.9 ? "-0.2em" : "0.35em"} textAnchor={anchor} className="domain-label">
              {d.short}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

export function Domains() {
  const fromHash = () => {
    const h = location.hash.slice(1);
    return domains.some((d) => d.id === h) ? h : domains[0].id;
  };
  const [active, setActive] = useState(fromHash);
  const [hover, setHover] = useState<string | null>(null);
  useEffect(() => {
    const sync = () => setActive(fromHash());
    addEventListener("hashchange", sync);
    return () => removeEventListener("hashchange", sync);
  }, []);
  const pick = (id: string) => {
    setActive(id);
    history.replaceState(null, "", "#" + id);
  };
  const index = domains.findIndex((d) => d.id === active);
  const d = domains[index];
  const links = domains
    .filter((o) => o.id !== d.id)
    .map((o) => ({ o, via: shared(d, o) }))
    .filter((l) => l.via.length)
    .sort((x, y) => y.via.length - x.via.length);
  const multi = works.filter((w) => domainsOf(w.slug).length > 1).length;
  return (
    <article className="landing domains-page">
      <p className="rubric">Research domains</p>
      <h1>Domains</h1>
      <p className="lead">
        The fields Ambarish has worked in, from the geometry of neural networks to the statistics of a clinical trial.
        Each domain is a circle on the map; a line joins two domains that share work, and thickens with every work
        they share. Of {works.length} works, {multi} belong to more than one domain.
      </p>
      <div className="domain-index" role="group" aria-label="Choose a domain">
        {domains.map((o) => (
          <button
            key={o.id}
            aria-pressed={o.id === active}
            onClick={() => pick(o.id)}
            onMouseEnter={() => setHover(o.id)}
            onMouseLeave={() => setHover(null)}
            onFocus={() => setHover(o.id)}
            onBlur={() => setHover(null)}
          >
            {o.name}
            <small>{o.works.length}</small>
          </button>
        ))}
      </div>
      <div className="domain-atlas">
        <figure className="domain-figure">
          <DomainMap focus={hover ?? active} active={active} onPick={pick} onHover={setHover} />
          <figcaption>
            Select a domain on the map or in the list; the lines to the domains it shares work with light up.
          </figcaption>
        </figure>
        <section className="domain-panel" aria-live="polite" key={d.id}>
          <p className="domain-kicker">
            Domain {String(index + 1).padStart(2, "0")} · {d.works.length} {d.works.length === 1 ? "work" : "works"}
          </p>
          <h2>{d.name}</h2>
          <p className="domain-question">{d.question}</p>
          <p>{d.body}</p>
          <ul className="domain-methods" aria-label="Methods">
            {d.methods.map((m) => (
              <li key={m}>{m}</li>
            ))}
          </ul>
          <h3>Works in this domain</h3>
          <WorkList items={d.works.map(work)} />
          {links.length > 0 && (
            <>
              <h3>Connected domains</h3>
              <ul className="domain-links">
                {links.map(({ o, via }) => (
                  <li key={o.id}>
                    <button onClick={() => pick(o.id)} onMouseEnter={() => setHover(o.id)} onMouseLeave={() => setHover(null)}>
                      {o.name}
                    </button>
                    <small>through {via.map((s) => work(s).label).join(", ")}</small>
                  </li>
                ))}
              </ul>
            </>
          )}
        </section>
      </div>
    </article>
  );
}
