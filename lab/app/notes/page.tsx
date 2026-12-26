import type { Metadata } from "next";
import { ArticleCard } from "@/components/article-card";
import { PageShell } from "@/components/page-shell";
import { labNotes } from "@/content/notes";

export const metadata: Metadata = {
  title: "Lab Notes — Seedee",
  description:
    "Draft notes from the Seedee lab. These entries are unpublished.",
};

export default function NotesPage() {
  return (
    <PageShell>
      <section className="lab-section">
        <div className="lab-wrap">
          <p className="lab-kicker">Lab Notes</p>
          <h1 className="heading">Notes from the lab.</h1>
          <p className="lead" style={{ marginTop: 16, maxWidth: 620 }}>
            Lab Notes will hold product updates, engineering notes, experiments,
            research, design stories, and company announcements. The entries
            below are unpublished drafts.
          </p>
          <div style={{ display: "grid", gap: 16, marginTop: 32 }}>
            {labNotes.map((note) => (
              <ArticleCard key={note.slug} note={note} />
            ))}
          </div>
        </div>
      </section>
    </PageShell>
  );
}
