import type { Metadata } from "next";
import { Faq } from "@/components/faq";
import { PageShell } from "@/components/page-shell";

export const metadata: Metadata = {
  title: "FAQ — Seedee",
  description:
    "Short answers about Seedee, MiniMii, availability, and privacy.",
};

export default function FaqPage() {
  return (
    <PageShell>
      <section className="lab-section">
        <div className="lab-wrap">
          <p className="lab-kicker">FAQ</p>
          <h1 className="heading">Questions, answered plainly.</h1>
          <Faq />
        </div>
      </section>
    </PageShell>
  );
}
