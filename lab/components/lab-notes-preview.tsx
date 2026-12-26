import Link from "next/link";
import { labNotes } from "@/content/notes";
import { ArticleCard } from "./article-card";
import styles from "./lab-ui.module.css";

export function LabNotesPreview() {
  return (
    <section className="lab-section" aria-labelledby="notes-title">
      <div className="lab-wrap">
        <p className="lab-kicker">Lab Notes</p>
        <h2 id="notes-title">What we are preparing to share.</h2>
        <p className="lead" style={{ marginTop: 16, maxWidth: 620 }}>
          These entries are unpublished drafts. They are not published research
          or announcements.
        </p>
        <div className={styles.articleList}>
          {labNotes.map((note) => (
            <ArticleCard key={note.slug} note={note} />
          ))}
        </div>
        <p style={{ marginTop: 20 }}>
          <Link className="text-link" href="/notes/">
            Open Lab Notes
          </Link>
        </p>
      </div>
    </section>
  );
}
