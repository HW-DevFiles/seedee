export type FaqItem = {
  question: string;
  answer: string;
};

export type FaqGroup = {
  id: string;
  title: string;
  items: FaqItem[];
};

export const faqGroups: FaqGroup[] = [
  {
    id: "seedee",
    title: "Seedee",
    items: [
      {
        question: "What is Seedee?",
        answer:
          "Seedee is an independent AI and software lab. It is the home for the products we build and release.",
      },
      {
        question: "Is the Seedee app part of MiniMii?",
        answer:
          "No. They are separate projects. The Seedee app is for building and managing a personal creative agency, and it is still in the lab.",
      },
    ],
  },
  {
    id: "products",
    title: "Products",
    items: [
      {
        question: "What is MiniMii?",
        answer:
          "MiniMii is a small illustrated companion for your desktop. The plan is to add plugins and connect the tools you choose.",
      },
      {
        question: "Do I have to connect my tools?",
        answer:
          "The plan is to let you start with a character, then choose which plugins to add and which tools to connect. Those connections are still in development.",
      },
    ],
  },
  {
    id: "availability",
    title: "Availability",
    items: [
      {
        question: "Can I download MiniMii yet?",
        answer:
          "No. MiniMii is coming soon. There is no public download and no release date.",
      },
      {
        question: "Which devices are you building MiniMii for?",
        answer: "We are building MiniMii for Mac and iPhone.",
      },
    ],
  },
  {
    id: "pricing",
    title: "Pricing",
    items: [
      {
        question: "How much will MiniMii cost?",
        answer:
          "Pricing has not been announced. We will not guess a price on this site.",
      },
    ],
  },
  {
    id: "privacy",
    title: "Privacy",
    items: [
      {
        question: "Where can I read the privacy policy?",
        answer:
          "A privacy policy has not been published yet. The Trust page explains what is known and what still needs review.",
      },
      {
        question: "Will you save my email if I try to join early access?",
        answer:
          "Not yet. Early access signup is not open, because this site has no place to store emails. The form will say so if you submit it.",
      },
    ],
  },
  {
    id: "ai",
    title: "AI capabilities",
    items: [
      {
        question: "Is Ask Seedee a live AI?",
        answer:
          "No. Ask Seedee is a guided introduction with prepared answers until a real assistant is connected.",
      },
      {
        question: "Does MiniMii already use AI providers?",
        answer:
          "That has not been published. The Trust page does not name providers until they are confirmed.",
      },
    ],
  },
  {
    id: "support",
    title: "Support",
    items: [
      {
        question: "How can I contact Seedee?",
        answer:
          "A public contact address has not been published yet. The contact page says so, and the FAQ covers the questions we can answer today.",
      },
    ],
  },
];
