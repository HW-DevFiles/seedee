import Link from "next/link";
import { trustIntro, trustTopics } from "@/content/trust";

export function TrustOverview({ preview = false }: { preview?: boolean }) {
  const topics = preview ? trustTopics.slice(0, 4) : trustTopics;
  return (
    <section className="lab-section" aria-labelledby="trust-title">
      <div className="lab-wrap">
        <p className="lab-kicker">Trust</p>
        {preview ? (
          <h2 id="trust-title">{trustIntro.heading}</h2>
        ) : (
          <h1 id="trust-title" className="heading">
            {trustIntro.heading}
          </h1>
        )}
        <p className="lead" style={{ marginTop: 16, maxWidth: 640 }}>
          {trustIntro.lead}
        </p>
        <div className="lab-grid" style={{ marginTop: 28 }}>
          {topics.map((topic) => (
            <article key={topic.title} className="lab-card">
              <h3>{topic.title}</h3>
              <p className="body" style={{ marginTop: 8 }}>
                {topic.body}
              </p>
            </article>
          ))}
        </div>
        {preview ? (
          <p style={{ marginTop: 20 }}>
            <Link className="text-link" href="/trust/">
              Read the Trust page
            </Link>
          </p>
        ) : null}
      </div>
    </section>
  );
}
