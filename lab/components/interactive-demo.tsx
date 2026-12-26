"use client";

import { useState } from "react";
import styles from "./lab-ui.module.css";

const scenarios = [
  {
    id: "morning",
    label: "Organizing a morning",
    title: "A sample morning plan",
    body: "MiniMii would gather the first few things on your day and put them in a short list. This is an illustrated example, not a working product.",
    sample: [
      "9:00 Review the draft",
      "11:30 Call with the studio",
      "3:00 Walk and notes",
    ],
  },
  {
    id: "summarize",
    label: "Summarizing information",
    title: "A sample summary",
    body: "MiniMii would turn a long note into a few lines you can scan. The text below is sample data.",
    sample: [
      "The draft is ready for a second read.",
      "Two questions are still open.",
      "The next step is a short outline.",
    ],
  },
  {
    id: "find",
    label: "Finding information",
    title: "A sample search",
    body: "MiniMii would help you find a detail you already have. This example uses made-up notes.",
    sample: [
      "Query: Where did we leave the launch checklist?",
      "Sample result: In the Friday notes, under Setup.",
    ],
  },
  {
    id: "tasks",
    label: "Managing everyday tasks",
    title: "A sample task list",
    body: "MiniMii would keep a few everyday tasks in view. These tasks are examples only.",
    sample: [
      "Send the revised sketch",
      "Book the Thursday room",
      "Water the desk plant",
    ],
  },
] as const;

export function InteractiveDemo() {
  const [active, setActive] =
    useState<(typeof scenarios)[number]["id"]>("morning");
  const scenario = scenarios.find((item) => item.id === active) ?? scenarios[0];

  return (
    <section className="lab-section" aria-labelledby="demo-title">
      <div className="lab-wrap">
        <p className="lab-kicker">Illustrative example</p>
        <h2 id="demo-title">See a sample of MiniMii.</h2>
        <p className="lead" style={{ marginTop: 16, maxWidth: 620 }}>
          Choose a scenario to watch a prepared example. MiniMii is still in
          development, and these screens are sample data.
        </p>
        <div className={styles.demo}>
          <div
            className={styles.demoTabs}
            role="tablist"
            aria-label="Demo scenarios"
          >
            {scenarios.map((item) => (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={item.id === active}
                onClick={() => setActive(item.id)}
              >
                {item.label}
              </button>
            ))}
          </div>
          <div className={styles.demoStage} role="tabpanel">
            <h3>{scenario.title}</h3>
            <p className={styles.sample}>{scenario.body}</p>
            <ul className={styles.sample}>
              {scenario.sample.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
