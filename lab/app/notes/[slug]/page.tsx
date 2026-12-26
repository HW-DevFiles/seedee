import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageShell } from "@/components/page-shell";
import { getNote, labNotes } from "@/content/notes";

export function generateStaticParams() {
  return labNotes.map((note) => ({ slug: note.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const note = getNote(slug);
  return {
    title: note ? `${note.title} — Seedee` : "Lab Notes — Seedee",
    description: note?.summary,
  };
}

export default async function NotePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const note = getNote(slug);
  if (!note) notFound();

  return (
    <PageShell>
      <article className="lab-section">
        <div className="lab-wrap lab-prose">
          <p className="lab-kicker">{note.category}</p>
          <h1 className="heading">{note.title}</h1>
          <p className="lab-note">Draft · unpublished</p>
          <p className="body" style={{ marginTop: 16 }}>
            {note.date} · {note.author} · {note.readingTime}
            {note.product ? ` · ${note.product}` : ""}
          </p>
          {note.body.map((paragraph) => (
            <p key={paragraph} className="body" style={{ marginTop: 16 }}>
              {paragraph}
            </p>
          ))}
        </div>
      </article>
    </PageShell>
  );
}
