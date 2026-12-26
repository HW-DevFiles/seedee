import type { Metadata } from "next";
import { PageShell } from "@/components/page-shell";
import { ProductCard } from "@/components/product-card";
import { getProduct } from "@/content/products";

export const metadata: Metadata = {
  title: "Experiments — Seedee",
  description: "Work that is still in the Seedee lab.",
};

export default function ExperimentsPage() {
  const seedeeApp = getProduct("seedee-app");
  return (
    <PageShell>
      <section className="lab-section">
        <div className="lab-wrap">
          <p className="lab-kicker">Experiments</p>
          <h1 className="heading">Still in the lab.</h1>
          <p className="lead" style={{ marginTop: 16, maxWidth: 620 }}>
            This page only lists work the repository already describes. The
            Seedee app is the current experiment.
          </p>
          {seedeeApp ? (
            <div style={{ marginTop: 28, maxWidth: 520 }}>
              <ProductCard product={seedeeApp} />
            </div>
          ) : null}
        </div>
      </section>
    </PageShell>
  );
}
