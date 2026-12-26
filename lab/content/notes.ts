export type NoteCategory =
  | "Product update"
  | "Engineering note"
  | "Experiment"
  | "Research"
  | "Design story"
  | "Company announcement";

export type LabNote = {
  slug: string;
  title: string;
  date: string;
  category: NoteCategory;
  author: string;
  readingTime: string;
  product?: string;
  status: "draft";
  summary: string;
  body: string[];
};

export const labNotes: LabNote[] = [
  {
    slug: "minimii-still-in-development",
    title: "MiniMii is still in development",
    date: "2026-12-26",
    category: "Product update",
    author: "Seedee lab",
    readingTime: "2 min",
    product: "MiniMii",
    status: "draft",
    summary:
      "A draft note on how this site talks about MiniMii while the product is not available.",
    body: [
      "This is an unpublished draft. It is here so Lab Notes has a real structure before public writing begins.",
      "MiniMii is coming soon for macOS and iPhone. There is no download, no release date, and no public changelog of shipped MiniMii features.",
      "When MiniMii is ready to share more, this note can be replaced with a published update. Until then, the MiniMii page remains the source for what is planned.",
    ],
  },
  {
    slug: "guided-introduction",
    title: "Why Ask Seedee uses prepared answers",
    date: "2026-12-26",
    category: "Engineering note",
    author: "Seedee lab",
    readingTime: "2 min",
    status: "draft",
    summary:
      "A draft note on the homepage guide, which uses stored answers until a live assistant exists.",
    body: [
      "This is an unpublished draft.",
      "Ask Seedee currently answers from a content file. It does not call a model, and it should not be described as a live AI chat.",
      "A later version can connect a real assistant. Until that exists, the guide stays labeled as a prepared introduction.",
    ],
  },
  {
    slug: "trust-details-still-open",
    title: "Trust details that still need review",
    date: "2026-12-26",
    category: "Company announcement",
    author: "Seedee lab",
    readingTime: "3 min",
    product: "MiniMii",
    status: "draft",
    summary:
      "A draft note listing privacy and security details this site will not invent.",
    body: [
      "This is an unpublished draft.",
      "Seedee has not published a privacy policy, terms, security practices, AI providers, or data retention rules.",
      "The Trust page describes the intended approach in plain language and marks unknown details for founder review.",
    ],
  },
];

export function getNote(slug: string) {
  return labNotes.find((note) => note.slug === slug);
}
