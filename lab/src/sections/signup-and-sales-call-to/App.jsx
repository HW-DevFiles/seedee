"use client";
export default function App() {
  return (
    <main>
      <section className="signup-cta" aria-labelledby="cta-title">
        <div className="cta-content">
          <h1 id="cta-title">
            A little company,
            <br />
            <span>right on your desktop.</span>
          </h1>
          <div className="cta-actions">
            <a className="button" href="/minimii/">
              Meet MiniMii
            </a>
            <a className="button secondary" href="/minimii/#how-it-works">
              How it works
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
