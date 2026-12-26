import type { Metadata } from "next";
import { PageShell } from "@/components/page-shell";
import { PermissionsExplorer } from "@/components/permissions-explorer";
import { TrustOverview } from "@/components/trust-overview";

export const metadata: Metadata = {
  title: "Trust — Seedee",
  description:
    "The intended approach to privacy and permissions, with unknown details left unpublished.",
};

export default function TrustPage() {
  return (
    <PageShell>
      <TrustOverview />
      <section className="lab-section">
        <div className="lab-wrap">
          <PermissionsExplorer />
        </div>
      </section>
    </PageShell>
  );
}
