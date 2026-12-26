export type ChangelogKind = "New" | "Improved" | "Fixed";

export type ChangelogEntry = {
  id: string;
  product: "MiniMii" | "Seedee site";
  date: string;
  title: string;
  kind: ChangelogKind;
  summary: string;
};

export const changelog: ChangelogEntry[] = [
  {
    id: "minimii-how-side-by-side",
    product: "MiniMii",
    date: "2026-12-26",
    title: "How it works sits beside the step cards on wide screens",
    kind: "Improved",
    summary:
      "The MiniMii How it works diagram and the three planned setup cards now share a row on wide screens.",
  },
  {
    id: "minimii-beam-head",
    product: "MiniMii",
    date: "2026-12-26",
    title: "MiniMii’s head sits in the center of How it works",
    kind: "Improved",
    summary:
      "The How it works diagram keeps the original tool icons and places MiniMii in the center.",
  },
  {
    id: "minimii-beam",
    product: "MiniMii",
    date: "2026-12-26",
    title: "How it works gained an animated diagram",
    kind: "New",
    summary:
      "The MiniMii page added a diagram of planned connections around the product.",
  },
  {
    id: "minimii-arcade",
    product: "MiniMii",
    date: "2026-12-26",
    title: "MiniMii page restyled to the lab landing theme",
    kind: "Improved",
    summary:
      "The MiniMii page now uses the same illustrated landing theme as the rest of the public site.",
  },
  {
    id: "seedee-logo",
    product: "Seedee site",
    date: "2026-12-26",
    title: "Official Seedee logo on the lab site",
    kind: "Improved",
    summary: "The lab site uses the official Seedee mark in the header.",
  },
];
