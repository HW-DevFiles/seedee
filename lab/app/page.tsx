import type { Metadata } from "next";
import { EarlyAccessForm } from "@/components/early-access-form";
import { Faq } from "@/components/faq";
import { InteractiveDemo } from "@/components/interactive-demo";
import { LabNotesPreview } from "@/components/lab-notes-preview";
import { PageShell } from "@/components/page-shell";
import { ProductShowcase } from "@/components/product-showcase";
import { TrustOverview } from "@/components/trust-overview";
import { HomeHero } from "./home-hero";

export const metadata: Metadata = {
  title: "Seedee — Independent AI lab",
  description:
    "Seedee is an independent AI lab building thoughtful tools for everyday life.",
  openGraph: {
    title: "Seedee — Independent AI lab",
    description:
      "Seedee is an independent AI lab building thoughtful tools for everyday life.",
    type: "website",
  },
};

export default function Home() {
  return (
    <PageShell>
      <HomeHero />
      <ProductShowcase />
      <InteractiveDemo />
      <LabNotesPreview />
      <TrustOverview preview />
      <section className="lab-section" aria-labelledby="early-title">
        <div className="lab-wrap">
          <p className="lab-kicker">Early access</p>
          <div id="early-title">
            <EarlyAccessForm />
          </div>
        </div>
      </section>
      <section id="faq" className="lab-section" aria-labelledby="faq-title">
        <div className="lab-wrap">
          <p className="lab-kicker">FAQ</p>
          <h2 id="faq-title">Questions, answered plainly.</h2>
          <Faq compact />
        </div>
      </section>
    </PageShell>
  );
}
