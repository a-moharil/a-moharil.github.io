// Reports with a downloadable PDF and supplementary files, described in
// src/content/reports.json. The PDF opens in an in-page dialog that draws
// its pages with PDF.js (vendored under /vendor/pdfjs/, loaded on first use),
// so it also works on phones, which rarely show PDFs inside an iframe.
import { useEffect, useRef, useState } from "react";
import reports from "../../content/reports.json";

type Supplement = {
  title: string;
  file: string;
  summary: string;
  meta: string;
  pdfPages: number;
  pdfSize: string;
  ipynbSize: string;
};
export type Report = {
  pdf: string;
  pages: number;
  size: string;
  label: string;
  facts: [string, string][];
  note: string;
  supplementsIntro: string;
  supplements: Supplement[];
  bibtex: string;
};
type Doc = { title: string; url: string };

export function reportOf(slug: string): Report | undefined {
  return (reports as unknown as Record<string, Report>)[slug];
}
const codeDir = (slug: string) => "/code/" + slug + "/";

/* eslint-disable @typescript-eslint/no-explicit-any */
let lib: Promise<any> | undefined;
function pdfjs() {
  const src = "/vendor/pdfjs/pdf.min.mjs";
  lib ??= import(/* @vite-ignore */ src).then((m) => {
    m.GlobalWorkerOptions.workerSrc = "/vendor/pdfjs/pdf.worker.min.mjs";
    return m;
  });
  return lib;
}

function Page({ pdf, n, width, ratio, root }: { pdf: any; n: number; width: number; ratio: number; root: HTMLElement | null }) {
  const box = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const [near, setNear] = useState(false);
  const [r, setR] = useState(ratio);
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setNear(e.isIntersecting), {
      root,
      rootMargin: "120% 0px",
    });
    io.observe(box.current!);
    return () => io.disconnect();
  }, [root]);
  useEffect(() => {
    const c = canvas.current!;
    if (!near || width <= 0) {
      c.width = c.height = 0;
      return;
    }
    let task: any, dead = false;
    pdf.getPage(n).then((page: any) => {
      if (dead) return;
      const base = page.getViewport({ scale: 1 });
      setR(base.height / base.width);
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const vp = page.getViewport({ scale: (width / base.width) * dpr });
      c.width = Math.floor(vp.width);
      c.height = Math.floor(vp.height);
      task = page.render({ canvas: c, canvasContext: c.getContext("2d"), viewport: vp });
      task.promise.catch(() => {});
    });
    return () => {
      dead = true;
      task?.cancel();
    };
  }, [near, width, pdf, n]);
  return (
    <div ref={box} className="pdf-page" data-page={n} style={{ width, height: width * r }}>
      <canvas ref={canvas} role="img" aria-label={"Page " + n} />
    </div>
  );
}

export function PdfDialog({ doc, onClose }: { doc: Doc; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [scroller, setScroller] = useState<HTMLDivElement | null>(null);
  const [pdf, setPdf] = useState<any>();
  const [failed, setFailed] = useState(false);
  const [ratio, setRatio] = useState(1.414);
  const [fit, setFit] = useState(0);
  const [zoom, setZoom] = useState(1);
  const [page, setPage] = useState(1);

  useEffect(() => {
    const d = dialog.current!;
    d.showModal();
    const root = document.documentElement, overflow = root.style.overflow;
    root.style.overflow = "hidden";
    return () => {
      root.style.overflow = overflow;
      if (d.open) d.close();
    };
  }, []);

  useEffect(() => {
    let task: any, dead = false;
    pdfjs()
      .then((m) => {
        task = m.getDocument({ url: doc.url, disableAutoFetch: true });
        return task.promise;
      })
      .then(async (p: any) => {
        if (dead) return;
        const first = (await p.getPage(1)).getViewport({ scale: 1 });
        setRatio(first.height / first.width);
        setPdf(p);
      })
      .catch(() => !dead && setFailed(true));
    return () => {
      dead = true;
      task?.destroy();
    };
  }, [doc.url]);

  useEffect(() => {
    if (!scroller) return;
    const ro = new ResizeObserver(() =>
      setFit(Math.min(scroller.clientWidth - 24, 920)),
    );
    ro.observe(scroller);
    return () => ro.disconnect();
  }, [scroller]);

  const width = Math.round(fit * zoom);
  const step = width * ratio + 16;
  const onScroll = () => {
    if (!scroller || !pdf) return;
    const n = Math.floor((scroller.scrollTop + scroller.clientHeight / 3) / step) + 1;
    setPage(Math.max(1, Math.min(pdf.numPages, n)));
  };
  const rezoom = (z: number) => {
    const at = scroller ? scroller.scrollTop / step : 0;
    setZoom(z);
    requestAnimationFrame(() => {
      if (scroller) scroller.scrollTop = at * (Math.round(fit * z) * ratio + 16);
    });
  };

  return (
    <dialog
      ref={dialog}
      className="pdf-dialog"
      aria-label={doc.title}
      onClose={onClose}
      onClick={(e) => e.target === dialog.current && dialog.current.close()}
    >
      <div className="pdf-bar">
        <p className="pdf-title">{doc.title}</p>
        <span className="pdf-count" aria-live="polite">
          {pdf ? `Page ${page} of ${pdf.numPages}` : failed ? "" : "Loading…"}
        </span>
        <span className="pdf-tools">
          <button type="button" onClick={() => rezoom(Math.max(0.5, zoom - 0.25))} aria-label="Zoom out" disabled={!pdf || zoom <= 0.5}>−</button>
          <button type="button" onClick={() => rezoom(1)} aria-label="Fit to width" disabled={!pdf}>{Math.round(zoom * 100)}%</button>
          <button type="button" onClick={() => rezoom(Math.min(3, zoom + 0.25))} aria-label="Zoom in" disabled={!pdf || zoom >= 3}>+</button>
          <a href={doc.url} target="_blank" rel="noopener">New tab</a>
          <a href={doc.url} download>Download</a>
        </span>
        <button type="button" className="pdf-close" onClick={() => dialog.current?.close()} aria-label="Close">✕</button>
      </div>
      <div className="pdf-scroll" ref={setScroller} onScroll={onScroll} tabIndex={0}>
        {failed && (
          <div className="pdf-fallback">
            <iframe src={doc.url} title={doc.title} />
            <p>
              If the document does not appear, <a href={doc.url} target="_blank" rel="noopener">open it in a new tab</a>.
            </p>
          </div>
        )}
        {pdf &&
          width > 0 &&
          Array.from({ length: pdf.numPages }, (_, i) => (
            <Page key={i} pdf={pdf} n={i + 1} width={width} ratio={ratio} root={scroller} />
          ))}
      </div>
    </dialog>
  );
}

function useViewer() {
  const [doc, setDoc] = useState<Doc>();
  const viewer = doc && <PdfDialog doc={doc} onClose={() => setDoc(undefined)} />;
  return [viewer, setDoc] as const;
}

export function ReportActions({ report: r }: { report: Report }) {
  const [viewer, open] = useViewer();
  const read = () => open({ title: r.label, url: r.pdf });
  useEffect(() => {
    if (location.hash === "#read") read();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return (
    <div className="report-head">
      <div className="report-actions">
        <button type="button" className="report-button primary" onClick={read}>
          Read the report
        </button>
        <a className="report-button" href={r.pdf} download>
          Download PDF <small>{r.pages} pages, {r.size}</small>
        </a>
        <a className="report-button" href="#supplementary">
          Supplementary code
        </a>
      </div>
      <dl className="report-facts">
        {r.facts.map(([k, v]) => (
          <div key={k}>
            <dt>{k}</dt>
            <dd>{v}</dd>
          </div>
        ))}
      </dl>
      <p className="report-note">{r.note}</p>
      {viewer}
    </div>
  );
}

export function ReportSupplements({ slug, report: r }: { slug: string; report: Report }) {
  const [viewer, open] = useViewer();
  const [copied, setCopied] = useState(false);
  const dir = codeDir(slug);
  const copy = () =>
    navigator.clipboard?.writeText(r.bibtex).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  return (
    <div className="essay-body report-extra">
      <section id="supplementary">
        <h2>Supplementary code material</h2>
        <p>{r.supplementsIntro}</p>
        <ol className="supplements">
          {r.supplements.map((s, i) => (
            <li key={s.file}>
              <p className="supp-no">Notebook {i + 1} of {r.supplements.length}</p>
              <h3>{s.title}</h3>
              <p>{s.summary}</p>
              <p className="supp-meta">
                <code>{s.file}.ipynb</code> · {s.meta}
              </p>
              <div className="report-actions">
                <button
                  type="button"
                  className="report-button primary"
                  onClick={() => open({ title: s.title, url: dir + s.file + ".pdf" })}
                >
                  View PDF
                </button>
                <a className="report-button" href={dir + s.file + ".pdf"} download>
                  Download PDF <small>{s.pdfPages} pages, {s.pdfSize}</small>
                </a>
                <a className="report-button" href={dir + s.file + ".ipynb"} download>
                  Download .ipynb <small>{s.ipynbSize}</small>
                </a>
              </div>
            </li>
          ))}
        </ol>
      </section>
      <section id="cite">
        <h2>Cite this report</h2>
        <div className="bibtex">
          <button type="button" className="report-button" onClick={copy}>
            {copied ? "Copied" : "Copy BibTeX"}
          </button>
          <pre>
            <code>{r.bibtex}</code>
          </pre>
        </div>
      </section>
      {viewer}
    </div>
  );
}
