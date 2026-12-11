import { useState, useEffect } from "react";
import { FlowField } from "./FlowField";

export function Opening() {
  const [paused, setPaused] = useState(
    () => matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  useEffect(() => {
    const m = matchMedia("(prefers-reduced-motion: reduce)");
    const change = () => setPaused(m.matches);
    m.addEventListener("change", change);
    return () => m.removeEventListener("change", change);
  }, []);
  return (
    <section className="opening">
      <FlowField paused={paused} />
      <div className="opening-inner">
        <div className="opening-copy">
          <p className="overline">Ir. Ambarish Moharil · PhD researcher</p>
          <h1>Characterising intrinsic structures and investigating the emergent geometry of <em>learning.</em></h1>
          <p className="opening-description">
            Two neural networks can reach the same error. Do they compute the
            same way? I use geometry to study how structure emerges during
            training, what stays invariant when weights are rescaled, and which
            paths carry a response to a particular input.
          </p>
          <a className="enter" href="/research/">
            Explore the research
          </a>
        </div>
      </div>
      <div className="field-controls">
        <span>Procedural flow field</span>
        <button onClick={() => setPaused((v) => !v)}>
          {paused ? "Play motion" : "Pause motion"}
        </button>
      </div>
    </section>
  );
}
