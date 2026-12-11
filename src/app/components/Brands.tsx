import { Fragment } from "react";

const brands = {
  tue: ["TU/e", "tue.svg", "https://www.tue.nl/en/"],
  tilburg: ["Tilburg University", "tilburg.svg", "https://www.tilburguniversity.edu/"],
  jads: ["JADS", "jads.svg", "https://www.jads.nl/"],
  vit: ["Vishwakarma Institute of Technology", "vit.png", "https://www.vit.edu/"],
  iiser: ["IISER Bhopal", "iiserb.jpg", "https://www.iiserb.ac.in/"],
  neurips: ["NeurIPS", "neurips.svg", "https://neurips.cc/"],
  iclr: ["ICLR", "iclr.svg", "https://iclr.cc/"],
  ecml: ["ECML PKDD", "ecml-pkdd.svg", "https://ecmlpkdd.org/"],
  kdd: ["KDD", "kdd.png", "https://www.kdd.org/"],
  springer: ["Springer", "springer.svg", "https://link.springer.com/"],
  ieee: ["IEEE", "ieee.svg", "https://www.ieee.org/"],
  msr: ["MSR", "msr.png", "https://conf.researchr.org/series/msr"],
  nlbse: ["NLBSE", "nlbse.jpg", "https://nlbse2022.github.io/"],
} as const;

type Brand = keyof typeof brands;
const aliases: Record<string, Brand> = Object.fromEntries(
  Object.entries(brands).map(([id, [label]]) => [label, id as Brand])
);
aliases["Eindhoven University of Technology"] = "tue";
aliases["Jheronimus Academy of Data Science"] = "jads";
const names = new RegExp("\\b(" + Object.keys(aliases).join("|") + ")\\b", "g");

function Logo({ id, decorative = false }: { id: Brand; decorative?: boolean }) {
  const [name, file] = brands[id];
  return <img className={'brand-logo logo-' + id} src={'/brands/' + file} alt={decorative ? "" : name} />;
}

export function NamedText({ text }: { text: string }) {
  return <>{text.split(names).map((part, i) => aliases[part]
    ? <Fragment key={i}><Logo id={aliases[part]} decorative />{part}</Fragment>
    : part)}</>;
}

export function BrandRow({ ids, variant, label }: {
  ids: Brand[]; variant: "affiliations" | "venues"; label?: string
}) {
  return <ul className={'brand-row ' + variant} aria-label={label}>{ids.map(id =>
    <li key={id}><a href={brands[id][2]}><Logo id={id} /></a></li>
  )}</ul>;
}
