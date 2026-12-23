import Link from "next/link";
import type { ReactNode } from "react";

export function Wordmark() {
  return (
    <Link href="/" className="wordmark" aria-label="Seedee home">
      seedee
    </Link>
  );
}

export function SiteHeader({ children }: { children: ReactNode }) {
  return (
    <header className="site-header">
      <div className="container">
        <Wordmark />
        <nav className="site-nav ui" aria-label="Primary">
          {children}
        </nav>
      </div>
    </header>
  );
}

export function SiteFooter({ heading, children }: { heading: string; children?: ReactNode }) {
  return (
    <footer className="site-footer">
      <div className="container">
        <p className="heading">{heading}</p>
        {children}
        <div className="footer-row">
          <Wordmark />
          <div className="footer-meta ui">
            <span>Contact details coming soon</span>
            <span>seedee.dev · placeholder domain</span>
            <span>© 2026 Seedee</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
