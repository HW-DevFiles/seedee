"use client";

import { useMemo, useState } from "react";
import { changelog } from "@/content/changelog";
import styles from "./lab-ui.module.css";

const filters = ["All", "MiniMii", "Seedee site"] as const;

export function Changelog() {
  const [filter, setFilter] = useState<(typeof filters)[number]>("All");
  const entries = useMemo(
    () =>
      changelog.filter((entry) => filter === "All" || entry.product === filter),
    [filter],
  );

  return (
    <div className={styles.changelog}>
      <div
        className={styles.filters}
        role="group"
        aria-label="Filter by product"
      >
        {filters.map((item) => (
          <button
            key={item}
            type="button"
            aria-pressed={filter === item}
            onClick={() => setFilter(item)}
          >
            {item}
          </button>
        ))}
      </div>
      <div className={styles.articleList}>
        {entries.map((entry) => (
          <article key={entry.id} className={styles.articleCard}>
            <small>
              {entry.date} · {entry.product} · {entry.kind}
            </small>
            <h3 style={{ marginTop: 8 }}>{entry.title}</h3>
            <p style={{ marginTop: 8 }}>{entry.summary}</p>
          </article>
        ))}
      </div>
    </div>
  );
}
