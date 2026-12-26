import Link from "next/link";
import { Arrow, LogoMark } from "./icons";
import { MobileMenu } from "./mobile-menu";
import { ThemeToggle } from "./theme-toggle";

const navigation = [
  { label: "Our work", href: "/#work" },
  { label: "MiniMii", href: "/minimii/" },
  { label: "The lab", href: "/#lab" },
  { label: "FAQ", href: "/#faq" },
];

export function Wordmark() {
  return (
    <Link href="/" className="wordmark" aria-label="Seedee home">
      <LogoMark />
      seedee
    </Link>
  );
}

export function SiteHeader() {
  const links = navigation.map(({ href, label }) => (
    <Link key={href} href={href}>
      {label}
    </Link>
  ));

  return (
    <header className="site-header">
      <Wordmark />
      <nav className="site-nav" aria-label="Primary">
        {links}
      </nav>
      <div className="header-actions">
        <ThemeToggle />
        <Link className="button contact-link" href="/#contact">
          Contact <Arrow direction="down" />
        </Link>
      </div>
      <MobileMenu>{links}</MobileMenu>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-main">
          <div className="footer-brand">
            <Wordmark />
            <p>Small software. Full of character.</p>
          </div>
          <nav aria-label="Products">
            <h2>Our work</h2>
            <Link href="/minimii/">MiniMii</Link>
            <Link href="/#seedee-app">Seedee app</Link>
            <Link href="/#features">Features</Link>
          </nav>
          <nav aria-label="About Seedee">
            <h2>Seedee</h2>
            <Link href="/#lab">The lab</Link>
            <Link href="/#faq">FAQ</Link>
            <Link href="/#contact">Contact</Link>
          </nav>
        </div>
        <div className="footer-base">
          <span>© 2026 Seedee</span>
          <a href="#top">
            Back to top <Arrow direction="up" />
          </a>
        </div>
      </div>
    </footer>
  );
}
