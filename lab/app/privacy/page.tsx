import type { Metadata } from "next";
import Link from "next/link";
import { PageShell } from "@/components/page-shell";

export const metadata: Metadata = {
  title: "Privacy — Seedee",
  description: "A Seedee privacy policy has not been published yet.",
};

export default function PrivacyPage() {
  return (
    <PageShell>
      <section className="lab-section">
        <div className="lab-wrap lab-prose">
          <p className="lab-kicker">Privacy</p>
          <h1 className="heading">A privacy policy is not published yet.</h1>
          <p className="lead" style={{ marginTop: 16 }}>
            This page does not invent retention rules, encryption claims, or
            training practices. The Trust page lists what is still unknown.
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
