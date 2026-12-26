export type GuideLink = { label: string; href: string };

export type GuideAnswer = {
  id: string;
  question: string;
  answer: string;
  links?: GuideLink[];
};

export const guideIntro =
  "This is a guided introduction with prepared answers. It is not a live AI chat.";

export const suggestedQuestions: GuideAnswer[] = [
  {
    id: "what-is-seedee",
    question: "What is Seedee?",
    answer:
      "Seedee is an independent AI and software lab. It is the home for the products we build, including MiniMii.",
    links: [{ label: "About Seedee", href: "/about/" }],
  },
  {
    id: "what-are-you-building",
    question: "What are you building?",
    answer:
      "MiniMii is the first flagship product: an illustrated companion for Mac and iPhone, still in development. The Seedee app is a separate project for a personal creative agency, and it is still in the lab.",
    links: [
      { label: "Built at Seedee", href: "/#built" },
      { label: "Meet MiniMii", href: "/minimii/" },
    ],
  },
  {
    id: "meet-minimii",
    question: "Meet MiniMii",
    answer:
      "MiniMii is a small illustrated companion that lives alongside your work. Cyrus and Mags are the characters. The planned setup is to add plugins and connect the tools you choose.",
    links: [{ label: "Open the MiniMii page", href: "/minimii/" }],
  },
  {
    id: "download-minimii",
    question: "Can I download MiniMii?",
    answer:
      "Not yet. MiniMii is coming soon for macOS and iPhone. There is no public download and no release date.",
    links: [{ label: "MiniMii early access", href: "/minimii/#early-access" }],
  },
  {
    id: "data",
    question: "How do you handle my data?",
    answer:
      "Seedee has not published a privacy policy yet. MiniMii is not available, so this site does not collect product data from a MiniMii account. Early access signup is not open, because there is no place to save emails. Details that are still unknown are listed on the Trust page.",
    links: [{ label: "Read Trust", href: "/trust/" }],
  },
  {
    id: "who",
    question: "Who is behind Seedee?",
    answer:
      "Seedee has not published names, biographies, or a team page. The About page says what we can share today.",
    links: [{ label: "About Seedee", href: "/about/" }],
  },
];

export function findGuideAnswer(query: string) {
  const needle = query.trim().toLowerCase();
  if (!needle) return null;
  return (
    suggestedQuestions.find(
      (item) =>
        item.question.toLowerCase() === needle ||
        item.id === needle ||
        item.question.toLowerCase().includes(needle) ||
        needle.includes(item.question.toLowerCase()),
    ) ?? null
  );
}
