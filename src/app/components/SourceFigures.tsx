import { NamedText } from "./Brands";
const figures: Record<string, [string, string, string, string][]> = {
  "weight-spaces": [
    [
      "weight-scales",
      "Finite-scale estimates for weight arrays",
      "The fully connected comparison (left) and ResNet-18 convolutional layers (right) vary the integer dilation. Read the estimates at the sampled scales. Moharil et al., 2025, Figure 1, p. 8. Cropped from the authors’ figure, CC BY 4.0.",
      "https://arxiv.org/abs/2503.14298",
    ],
  ],
  "temporal-geometry": [
    [
      "temporal-architecture",
      "Architecture of the temporal graph meta-network",
      "Parameter snapshots enter a hyperbolic attention model whose kernels evolve across the trace. Original architecture diagram, Moharil, ICLR 2026, Figure 1, p. 4.",
      "https://proceedings.iclr.cc/paper_files/paper/2026/file/86d70cc74581ba2d110f57526ebf2473-Paper-Conference.pdf#page=4",
    ],
    [
      "temporal-embedding",
      "The same MLP at checkpoints 11 and 97",
      "Empirical figure from a 13-layer CIFAR-10 implicit neural representation. Layer colours identify neurons in a two-dimensional projection of learnt ten-dimensional embeddings. Moharil, ICLR 2026, Figure 2, p. 10.",
      "https://proceedings.iclr.cc/paper_files/paper/2026/file/86d70cc74581ba2d110f57526ebf2473-Paper-Conference.pdf#page=10",
    ],
  ],
  "automation-demand": [
    [
      "coverage-wedge",
      "Coverage under competitive and cooperative choice",
      "Parameter-space solutions for the difference in mean coverage. The panels vary cost savings, demand loss and income replacement against firm count. These are model solutions. Moharil, June 2026, Figure 2, p. 23.",
      "/papers/automation-demand.pdf#page=23",
    ],
  ],
};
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
