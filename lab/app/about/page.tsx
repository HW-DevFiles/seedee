import type { Metadata } from "next";
import Image from "next/image";
import { FounderLetter } from "@/components/founder-letter";
import { PageShell } from "@/components/page-shell";
import { about } from "@/content/about";
import cyrus from "@/assets/cyrus.png";
import mags from "@/assets/mags.png";

export const metadata: Metadata = {
  title: "About — Seedee",
  description: "Why Seedee exists, and what the lab can say today.",
};

export default function AboutPage() {
  return (
    <PageShell>
      <section className="lab-section">
        <div className="lab-wrap lab-prose">
          <p className="lab-kicker">About</p>
          <h1 className="heading">A small lab with a long view.</h1>
          <div
            style={{ display: "flex", gap: 16, margin: "28px 0" }}
            aria-hidden="true"
          >
            <Image src={cyrus} alt="" width={88} height={132} />
            <Image src={mags} alt="" width={88} height={132} />
          </div>
          <FounderLetter />
        </div>
      </section>
      <section className="lab-section">
        <div className="lab-wrap lab-grid">
          <article className="lab-card">
            <h2>Our mission</h2>
            <p className="body" style={{ marginTop: 8 }}>
              {about.mission}
            </p>
          </article>
          <article className="lab-card">
            <h2>Why Seedee exists</h2>
            <p className="body" style={{ marginTop: 8 }}>
              {about.why}
            </p>
          </article>
          <article className="lab-card">
            <h2>Our approach to AI</h2>
            <p className="body" style={{ marginTop: 8 }}>
              {about.approach}
            </p>
          </article>
          <article className="lab-card">
            <h2>Product philosophy</h2>
            <p className="body" style={{ marginTop: 8 }}>
              {about.philosophy}
            </p>
          </article>
          <article className="lab-card">
            <h2>The people behind the lab</h2>
            <p className="body" style={{ marginTop: 8 }}>
              {about.people}
            </p>
          </article>
          <article className="lab-card">
            <h2>Contact</h2>
            <p className="body" style={{ marginTop: 8 }}>
              A public contact address has not been published yet.
            </p>
          </article>
        </div>
      </section>
      <section className="lab-section">
        <div className="lab-wrap">
          <h2>Our principles</h2>
          <ul className="lab-prose" style={{ marginTop: 16 }}>
            {about.principles.map((principle) => (
              <li key={principle} style={{ marginTop: 8 }}>
                {principle}
              </li>
            ))}
          </ul>
        </div>
      </section>
    </PageShell>
  );
}
