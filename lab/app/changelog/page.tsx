import type { Metadata } from "next";
import { Changelog } from "@/components/changelog";
import { PageShell } from "@/components/page-shell";

export const metadata: Metadata = {
  title: "Changelog — Seedee",
  description: "Genuine updates to the Seedee lab site and MiniMii page.",
};

export default function ChangelogPage() {
  return (
    <PageShell>
      <section className="lab-section">
        <div className="lab-wrap">
          <p className="lab-kicker">Changelog</p>
          <h1 className="heading">What changed.</h1>
          <p className="lead" style={{ marginTop: 16, maxWidth: 620 }}>
            This list only includes updates that already landed on the public
            lab site. MiniMii itself is not released, so there are no product
            version numbers yet.
          </p>
          <Changelog />
        </div>
      </section>
    </PageShell>
  );
}
