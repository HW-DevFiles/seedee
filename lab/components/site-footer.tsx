import Link from "next/link";
import { footerColumns, socialLinks } from "@/content/navigation";
import { LogoMark } from "./icons";
import styles from "./lab-ui.module.css";

export function SiteFooter() {
  return (
    <footer className={styles.footer}>
      <div className={styles.footerInner}>
        <div className={styles.footerBrand}>
          <Link href="/" className={styles.wordmark} aria-label="Seedee home">
            <LogoMark />
            seedee
          </Link>
          <p>Small software. Full of character.</p>
        </div>
        {footerColumns.map((column) => (
          <nav key={column.title} aria-label={column.title}>
            <h2>{column.title}</h2>
            {column.links.map((link) => (
              <Link key={link.label} href={link.href}>
                {link.label}
              </Link>
            ))}
          </nav>
        ))}
        <nav aria-label="Social">
          <h2>Social</h2>
          {socialLinks.map((link) => (
            <a key={link.href} href={link.href} rel="noreferrer">
              {link.label}
            </a>
          ))}
        </nav>
      </div>
      <p className={styles.copyright}>© 2026 Seedee</p>
    </footer>
  );
}
