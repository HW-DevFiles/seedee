"use client";

import Link from "next/link";
import { useState } from "react";
import { primaryNav } from "@/content/navigation";
import { products } from "@/content/products";
import { LogoMark } from "./icons";
import { ProductDropdown } from "./product-dropdown";
import { ThemeToggle } from "./theme-toggle";
import styles from "./lab-ui.module.css";

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className={styles.header}>
      <Link href="/" className={styles.wordmark} aria-label="Seedee home">
        <LogoMark />
        seedee
      </Link>
      <nav className={styles.nav} aria-label="Primary">
        <ProductDropdown />
        {primaryNav.map((item) => (
          <Link key={item.href} href={item.href}>
            {item.label}
          </Link>
        ))}
      </nav>
      <div className={styles.headerActions}>
        <ThemeToggle />
        <Link className={styles.headerCta} href="/minimii/">
          Meet MiniMii
        </Link>
        <button
          type="button"
          className={styles.menuButton}
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>
      {open ? (
        <nav id="mobile-nav" className={styles.mobileNav} aria-label="Mobile">
          {products.map((product) => (
            <Link
              key={product.id}
              href={product.href}
              onClick={() => setOpen(false)}
            >
              {product.name}
            </Link>
          ))}
          {primaryNav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
            >
              {item.label}
            </Link>
          ))}
          <Link href="/minimii/" onClick={() => setOpen(false)}>
            Meet MiniMii
          </Link>
        </nav>
      ) : null}
    </header>
  );
}
