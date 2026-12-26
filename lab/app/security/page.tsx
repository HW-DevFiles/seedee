import type { Metadata } from "next";
import Link from "next/link";
import { PageShell } from "@/components/page-shell";

export const metadata: Metadata = {
  title: "Security — Seedee",
  description: "Seedee security practices have not been published yet.",
};

export default function SecurityPage() {
  return (
    <PageShell>
      <section className="lab-section">
        <div className="lab-wrap lab-prose">
          <p className="lab-kicker">Security</p>
          <h1 className="heading">Security details are not published yet.</h1>
          <p className="lead" style={{ marginTop: 16 }}>
            This page does not claim certifications, encryption guarantees, or
            local processing. Those details need founder review before they can
            appear here.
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
