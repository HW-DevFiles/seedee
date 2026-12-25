import { Arrow } from "./icons";
import styles from "./questions.module.css";

const questions = [
  {
    question: "What is Seedee?",
    answer:
      "Seedee is a tiny, independent software lab. We make personal software, starting with MiniMii, an illustrated companion for your desktop.",
  },
  {
    question: "Can I download MiniMii yet?",
    answer:
      "MiniMii is coming soon. We’re still working on it and haven’t set a release date.",
  },
  {
    question: "Which devices are you building MiniMii for?",
    answer:
      "We’re building for Mac and iPhone. The planned setup starts with a download on your Mac.",
  },
  {
    question: "Do I have to connect my tools?",
    answer:
      "Our plan is to let you start with just a character. You’ll choose which plugins to add and which tools to connect.",
  },
  {
    question: "Is the Seedee app part of MiniMii?",
    answer:
      "They’re separate projects. The Seedee app is for building and managing your own creative agency. It’s still in the lab.",
  },
];

export function Questions() {
  return (
    <section
      id="faq"
      className={`container section ${styles.questions}`}
      aria-labelledby="faq-title"
    >
      <p className="eyebrow">FAQ</p>
      <h2 id="faq-title" className="heading">
        Frequently asked questions.
      </h2>
      {questions.map(({ question, answer }, index) => (
        <details key={question} open={index === 0}>
          <summary>
            {question}
            <span aria-hidden="true" />
          </summary>
          <p className="body">{answer}</p>
        </details>
      ))}
    </section>
  );
}

export function Contact() {
  return (
    <section
      id="contact"
      className={`container ${styles.contact}`}
      aria-labelledby="contact-title"
    >
      <div className={styles.letter}>
        <svg viewBox="0 0 148 120" fill="none" aria-hidden="true">
          <g
            stroke="#355e3b"
            strokeWidth="2.5"
            strokeLinejoin="round"
            strokeLinecap="round"
          >
            <path d="M13 46 68 8q6-4 12 0l55 38v58H13Z" fill="#b6cda8" />
            <rect x="27" y="22" width="94" height="72" rx="4" fill="#fff" />
            <path d="M74 60q-2-13-11-16m11 16q0-15 11-20" />
            <path
              fill="#568450"
              d="M73 53q-15 2-15-12 15 0 15 12ZM76 49q-1-15 14-14 0 14-14 14Z"
            />
            <path
              d="M13 46 74 84l61-38v58q0 6-6 6H19q-6 0-6-6Z"
              fill="#d8e6ca"
            />
            <path d="m15 107 54-36q5-4 11 0l53 36" fill="#e8eedc" />
          </g>
        </svg>
      </div>
      <div>
        <p className="eyebrow">Contact</p>
        <h2 className="heading" id="contact-title">
          A note from the lab.
        </h2>
        <p className="body">
          Contact details are coming soon. For now, you’ll find answers about
          our projects in the FAQ.
        </p>
        <a className="text-link" href="#faq">
          Read the FAQ <Arrow direction="up" />
        </a>
      </div>
    </section>
  );
}
