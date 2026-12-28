import { BrandRow, NamedText } from "./components/Brands";
import { ConditionalDemo } from "./components/ConditionalDemo";
import { useEffect, useState } from "react";
import occupancy from "../content/path-occupancy.json";
import works from "../content/works.json";
import { Profile, profile } from "./components/Profile";
import { Archive, WorkList } from "./components/Archive";
import { Opening } from "./components/Opening";
import { PathEquation, SourceFigures } from "./components/SourceFigures";
import pages from "../content/pages.json";
import { EssayBody, essayBody, essayContents } from "./components/Essay";
import { Domains, domainsOf } from "./components/Domains";
import { ReportActions, ReportSupplements, reportOf } from "./components/Report";

import "./atlas.css";

type Work = (typeof works)[number];
const recordUrl = (slug: string) => "/work/" + slug + "/";

function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className={location.pathname === "/" ? "home-header" : ""}>
      <div className="mast">
        <a className="identity" href="/">
          Ir. Ambarish Moharil
        </a>
        <BrandRow ids={["tue", "tilburg", "jads"]} variant="affiliations" label="Academic affiliations" />
        <button
          className="menu"
          aria-expanded={open}
          aria-controls="site-nav"
          onClick={() => setOpen((v) => !v)}
        >
          Menu
        </button>
        <nav id="site-nav" data-open={open} aria-label="Main navigation">
          {Object.keys(pages).map((id) => (
            <a
              key={id}
              aria-current={
                location.pathname === "/" + id + "/" ? "page" : undefined
              }
              href={"/" + id + "/"}
            >
              {id === "cv" ? "CV" : id[0].toUpperCase() + id.slice(1)}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
function Footer() {
  return (
    <footer id="contact">
      <span>Ambarish Moharil</span>
      <a href={profile}><NamedText text="JADS profile" /></a>
      <a href="mailto:a.moharil@tue.nl">a.moharil@tue.nl</a>
    </footer>
  );
}

function Programme() {
  const steps = [
    ["path-flow", "Which paths carry a computation?", "Two weights can change while their product stays fixed. Following complete paths gives me a way to ask what a network has learned and which routes a particular input calls upon."],
    ["temporal-geometry", "What changes during training?", "A checkpoint gives one view of a network. Following successive checkpoints in hyperbolic space lets me examine how relations between its parts evolve."],
    ["automl", "Which models belong in a pipeline?", "A table, a photograph and a sentence can describe the same example. My AutoML work asks how to choose a pretrained representation and a predictor for the task they share."],
  ];
  return (
    <section id="thread">
      <p className="rubric">Selected research</p>
      <h2>Paths, geometry and learning systems</h2>
      <div className="sequence">
        {steps.map(([id, q, s]) => {
          const w = works.find((w) => w.slug === id)!;
          return (
            <a key={id} href={recordUrl(id)}>
              <small>
                {w.year} {w.status}
              </small>
              <h3>{q}</h3>
              <p>{s}</p>
              <b>{w.label} ›</b>
            </a>
          );
        })}
      </div>
    </section>
  );
}

function OccupancyFigure() {
  return (
    <figure className="demo empirical">
      <figcaption>
        <small>Reported observation · manuscript</small>
        <h3>{occupancy.caption}</h3>
      </figcaption>
      <p>
        {occupancy.metric}. A value of 100% would mean equal effective occupancy
        under the two measures.
      </p>
      {occupancy.observations.map((o) => (
        <div className="bar-row" key={o.dataset}>
          <span>{o.dataset}</span>
          <div className="bar-track">
            <div style={{ width: o.percent + "%" }} />
          </div>
          <strong>{o.percent}%</strong>
        </div>
      ))}
      <small>{occupancy.source} Bars use the full 0–100% scale.</small>
    </figure>
  );
}

function PathDemo() {
  const [a, setA] = useState(1);
  const format = (x: number) => Number(x.toFixed(3));
  return (
    <figure className="demo">
      <figcaption>
        <small>Mathematical demonstration · constructed example</small>
        <h3>A change of coordinates</h3>
      </figcaption>
      <p>
        Take a bias-free ReLU network with one input, two hidden units and one
        output. One route has weights 2 and 3. The other has weights 1 and 2.
        Rescale the first hidden unit by a positive factor.
      </p>
      <label htmlFor="gauge">
        Rescaling factor <output>{a.toFixed(2)}</output>
      </label>
      <input
        id="gauge"
        type="range"
        min=".25"
        max="4"
        step=".25"
        value={a}
        onChange={(e) => setA(Number(e.target.value))}
      />
      <table>
        <thead>
          <tr>
            {["Route", "Incoming", "Outgoing", "Squared gain", "Path mass"].map(
              (x) => (
                <th key={x}>{x}</th>
              ),
            )}
          </tr>
        </thead>
        <tbody>
          <tr>
            <th>A</th>
            <td>{format(2 * a)}</td>
            <td>{format(3 / a)}</td>
            <td>{format(((2 * a * 3) / a) ** 2)}</td>
            <td>0.90</td>
          </tr>
          <tr>
            <th>B</th>
            <td>1</td>
            <td>2</td>
            <td>4</td>
            <td>0.10</td>
          </tr>
        </tbody>
      </table>
      <p>
        Multiplication cancels the two factors. The squared gains sum to 40, so
        the same fractions cross each layer before and after the rescaling.
        Displayed weights are rounded.
      </p>
      <small>
        Illustration of manuscript §3.2, theorem 1. The weights are chosen for
        this example.
      </small>
    </figure>
  );
}

function Record({ work: w }: { work: Work }) {
  const body = essayBody(w.slug);
  const contents: [string, string][] = body
    ? essayContents(body)
    : w.sections.map(([t], i) => ["part-" + i, t.split(" · ")[0]]);
  const report = reportOf(w.slug);
  if (report)
    contents.push(["supplementary", "Supplementary code material"], ["cite", "Cite this report"]);
  return (
    <article className="record">
      <a
        className="back"
        href={w.domain === "writing" ? "/writing/" : "/works/"}
      >
        {w.domain === "writing" ? "‹ Writing" : "‹ Collected works"}
      </a>
      <p className="rubric">
        {w.status}
        {w.year && " · " + w.year}
      </p>
      <h1>{w.essayTitle || w.title}</h1>
      {w.lead && <p className="essay-lead">{w.lead}</p>}
      <p className="byline">
        {w.authors} · {w.maturity}
      </p>
      {report && <ReportActions report={report} />}
      <div className="reader">
        <aside>
          <small>{w.domain === "writing" ? "In this essay" : "In this record"}</small>
          {contents.map(([id, t]) => (
            <a href={"#" + id} key={id}>
              {t}
            </a>
          ))}
          <a href="#sources">Evidence</a>
        </aside>
        <div>
          {!w.essayTitle && <h2 className="question">{w.question}</h2>}
          {body && <EssayBody html={body} />}
          {report && <ReportSupplements slug={w.slug} report={report} />}
          {!body && w.sections.map(([t, p], i) => (
            <div className="passage" key={t} id={"part-" + i}>
              {w.essayTitle ? <h2 className="essay-section-title">{t}</h2> : <h3>{t}</h3>}
              {p.split(/\n\s*\n/).map((paragraph, n) => <p key={n}><NamedText text={paragraph} /></p>)}
              {w.slug === "path-flow" &&
                t.startsWith("Structural disposition") && <PathEquation />}
            </div>
          ))}
          {w.slug === "path-flow" && (
            <>
              <OccupancyFigure />
              <PathDemo />
              <ConditionalDemo />
            </>
          )}
          {!body && <SourceFigures slug={w.slug} />}
          <div className="sources" id="sources">
            {w.essayTitle && <p><cite>{w.title}</cite></p>}
            <p><NamedText text={w.source} /></p>
            <h3>Evidence</h3>
            {w.links.map(([t, url]) => (
              <a key={url} href={url}>
                <NamedText text={t} /> ↗
              </a>
            ))}
            {w.slug === "path-flow" && (
              <p>
                Author manuscript, <i>{w.title}</i>, §§3–6 and Appendix C. The
                findings above are reported by the authors. A public manuscript
                URL and replication release have yet to be verified.
              </p>
            )}
          </div>
          {domainsOf(w.slug).length > 0 && (
            <div className="sources">
              <h3>Research domains</h3>
              {domainsOf(w.slug).map((d) => (
                <a key={d.id} href={"/domains/#" + d.id}>
                  {d.name}
                </a>
              ))}
            </div>
          )}
          {w.related.length > 0 && (
            <div className="sources">
              <h3>Related reading</h3>
              {w.related.map((id) => (
                <a key={id} href={recordUrl(id)}>
                  {works.find((item) => item.slug === id)?.label}
                </a>
              ))}
            </div>
          )}
        </div>
      </div>
    </article>
  );
}

export default function App() {
  const path = location.pathname.replace(/\/+$/, "");
  const w = works.find((w) => path === "/work/" + w.slug);
  const page = path.slice(1);
  useEffect(() => {
    const legacy: Record<string, string> = {
      atlas: "/works/",
      works: "/works/",
      about: "/about/",
      contact: "/contact/",
    };
    const hash = location.hash.slice(1);
    if (!path && legacy[hash]) {
      location.replace(legacy[hash]);
      return;
    }
    if (hash) document.getElementById(hash)?.scrollIntoView();
  }, [path]);
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Header />
      <main className={!path ? "home-main" : ""} id="main">
        {w ? (
          <Record work={w} />
        ) : !path ? (
          <>
            <Opening />
            <div className="home-reading">
              <Programme />
              <section>
                <p className="rubric">Research software</p>
                <h2>Working with path flow</h2>
                <WorkList items={works.filter((w) => w.slug === "pathflow-studio")} />
                <a className="cta" href="/works/">
                  Browse all works
                </a>
              </section>
              <section className="venue-section" aria-labelledby="venues-heading">
                <h2 id="venues-heading">Conferences and publishers</h2>
                <BrandRow ids={["neurips", "iclr", "ecml", "kdd", "springer", "ieee"]} variant="venues" />
              </section>
            </div>
          </>
        ) : page === "research" ? (
          <article className="landing">
            <p className="rubric">Research programme</p>
            <h1>Research</h1>
            <Programme />
            <section>
              <h2>Statistical analysis and economic modelling</h2>
              <p className="measure">Four questions about institutions call for different methods. The India study links regional Claude.ai use to worker transitions in a national labour force survey. A model of labour displacement traces an economic mechanism. The ASFBot study tests for a change in human commenting after a bot arrives. The assembly study compares competing population laws against historical and contemporary chambers.</p>
              <WorkList items={["claude-india-workforce", "automation-demand", "asfbot", "national-assemblies"].map(id => works.find(w => w.slug === id)!)} />
            </section>
            <h2>Instruments and open questions</h2>
            <WorkList
              items={works.filter((w) =>
                [
                  "scale-diagnostics",
                  "network-symmetries",
                  "optimiser-observers",
                  "pathflow-studio",
                ].includes(w.slug),
              )}
            />
            <section>
              <h2>Representations in practice</h2>
              <WorkList items={works.filter((w) => w.domain === "methods" && w.status !== "Course report" && !["automl", "asfbot"].includes(w.slug))} />
            </section>
          </article>
        ) : page === "domains" ? (
          <Domains />
        ) : page === "works" || page === "writing" ? (
          <Archive writing={page === "writing"} />
        ) : ["cv", "about", "contact"].includes(page) ? (
          <Profile page={page} />
        ) : (
          <section>
            <h1>Record unavailable</h1>
            <a href="/works/">Browse the archive</a>
          </section>
        )}
      </main>
      <Footer />
    </>
  );
}
