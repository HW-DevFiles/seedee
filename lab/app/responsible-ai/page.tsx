import type { Metadata } from "next";
import Link from "next/link";
import { PageShell } from "@/components/page-shell";

export const metadata: Metadata = {
  title: "Responsible AI — Seedee",
  description:
    "Seedee’s intended approach to responsible AI, without unpublished guarantees.",
};

export default function ResponsibleAiPage() {
  return (
    <PageShell>
      <section className="lab-section">
        <div className="lab-wrap lab-prose">
          <p className="lab-kicker">Responsible AI</p>
          <h1 className="heading">Say what is real.</h1>
          <p className="lead" style={{ marginTop: 16 }}>
            Seedee wants products that are understandable. Planned features are
            labeled as planned. Ask Seedee is a guided introduction, not a live
            model. Unknown data practices stay unpublished.
          </p>
          <p style={{ marginTop: 20 }}>
            <Link className="text-link" href="/trust/">
              Read Trust
            </Link>
          </p>
        </div>
      </section>
    </PageShell>
  );
}
