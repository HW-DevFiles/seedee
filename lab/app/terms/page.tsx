import type { Metadata } from "next";
import { PageShell } from "@/components/page-shell";

export const metadata: Metadata = {
  title: "Terms — Seedee",
  description: "Seedee terms of use have not been published yet.",
};

export default function TermsPage() {
  return (
    <PageShell>
      <section className="lab-section">
        <div className="lab-wrap lab-prose">
          <p className="lab-kicker">Terms</p>
          <h1 className="heading">Terms of use are not published yet.</h1>
          <p className="lead" style={{ marginTop: 16 }}>
            This site will not invent legal terms. When terms are ready, they
            will replace this notice.
          </p>
        </div>
      </section>
    </PageShell>
  );
}
