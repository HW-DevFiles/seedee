import Link from "next/link";
import type { LabNote } from "@/content/notes";
import styles from "./lab-ui.module.css";

export function ArticleCard({ note }: { note: LabNote }) {
  return (
    <Link href={`/notes/${note.slug}/`} className={styles.articleCard}>
      <small>
        {note.category} · {note.date} · {note.readingTime}
      </small>
      <h3 style={{ marginTop: 8 }}>{note.title}</h3>
      <p style={{ marginTop: 8 }}>{note.summary}</p>
      <span className="lab-note">Draft</span>
    </Link>
  );
}
