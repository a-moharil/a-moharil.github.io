import { NamedText } from "./Brands";
const figures: Record<string, [string, string, string, string][]> = {};
export function SourceFigures({ slug }: { slug: string }) {
  return (
    <>
      {figures[slug]?.map(([file, title, caption, url]) => (
        <figure key={file} className="source-figure">
          <h3>{title}</h3>
          <a href={"/figures/" + file + ".webp"}>
            <img
              src={"/figures/" + file + ".webp"}
              loading="lazy"
              alt={title + ". Open at full resolution."}
            />
          </a>
          <figcaption>
            <NamedText text={caption} /> <a href={url}>Read source</a>
          </figcaption>
        </figure>
      ))}
    </>
  );
}
export function PathEquation() {
  return (
    <figure className="equation">
      <figcaption>Structural measure · manuscript equations 1–2</figcaption>
      <math
        display="block"
        aria-label="Mu of a path equals its product of squared edge weights divided by the sum of these products over all complete paths"
      >
        <mrow>
          <mi>μ</mi>
          <mo>(</mo>
          <mi>π</mi>
          <mo>)</mo>
          <mo>=</mo>
          <mfrac>
            <mrow>
              <munder>
                <mo>∏</mo>
                <mrow>
                  <mi>e</mi>
                  <mo>∈</mo>
                  <mi>π</mi>
                </mrow>
              </munder>
              <msubsup>
                <mi>w</mi>
                <mi>e</mi>
                <mn>2</mn>
              </msubsup>
            </mrow>
            <mrow>
              <munder>
                <mo>∑</mo>
                <mrow>
                  <mi>ρ</mi>
                  <mo>∈</mo>
                  <mi>Π</mi>
                </mrow>
              </munder>
              <munder>
                <mo>∏</mo>
                <mrow>
                  <mi>e</mi>
                  <mo>∈</mo>
                  <mi>ρ</mi>
                </mrow>
              </munder>
              <msubsup>
                <mi>w</mi>
                <mi>e</mi>
                <mn>2</mn>
              </msubsup>
            </mrow>
          </mfrac>
        </mrow>
      </math>
      <p>
        Π is the complete carrier set at the declared architecture. This
        normalisation requires a positive denominator.
      </p>
    </figure>
  );
}
