import type { Metadata } from "next";
import Link from "next/link";
import { PageShell } from "@/components/page-shell";

export const metadata: Metadata = {
  title: "Contact — Seedee",
  description: "Contact details for Seedee have not been published yet.",
};

export default function ContactPage() {
  return (
    <PageShell>
      <section className="lab-section">
        <div className="lab-wrap lab-prose">
          <p className="lab-kicker">Contact</p>
          <h1 className="heading">A public address is still coming.</h1>
          <p className="lead" style={{ marginTop: 16 }}>
            Seedee has not published a contact email, support desk, or office
            location. Until that exists, the FAQ is the best place for answers
            this site can give.
          </p>
          <p style={{ marginTop: 20 }}>
            <Link className="text-link" href="/faq/">
              Read the FAQ
            </Link>
          </p>
        </div>
      </section>
    </PageShell>
  );
}
