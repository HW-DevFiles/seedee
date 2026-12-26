"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { LogoMark } from "@/components/icons";
import { ThemeToggle } from "@/components/theme-toggle";

const products = [
  ["MiniMii", "A little company for your desktop", "/minimii/"],
  ["Seedee app", "Your creative practice, taking shape", "/minimii/"],
  ["The lab", "Small software, made here", "/minimii/"],
] as const;

const resources = [
  [
    "How MiniMii works",
    "Setup, characters and outfits",
    "/minimii/#how-it-works",
  ],
  ["FAQ", "Questions from the lab", "/minimii/"],
  ["Changelog", "What is new", "/minimii/"],
  ["Notes", "Stories from the desk", "/minimii/"],
] as const;

function Menu({
  name,
  items,
  open,
  setOpen,
}: {
  name: string;
  items: readonly (readonly [string, string, string])[];
  open: string;
  setOpen: (name: string) => void;
}) {
  return (
    <div
      className={"nav-shell " + (open === name ? "opened" : "")}
      onMouseEnter={() => setOpen(name)}
      onMouseLeave={() => setOpen("")}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
          setOpen("");
        }
      }}
    >
      <button
        type="button"
        aria-expanded={open === name}
        onClick={(event) => {
          if (event.detail === 0 || innerWidth < 992) {
            setOpen(open === name ? "" : name);
          }
        }}
        onKeyDown={(event) => {
          if (event.key === "Escape") {
            setOpen("");
            event.currentTarget.focus();
          }
        }}
      >
        {name}
      </button>
      <div
        className={
          "dropdown " + (name === "Our work" ? "product" : "resources")
        }
        inert={open !== name ? true : undefined}
      >
        {items.map(([title, desc, url]) => (
          <a key={title} href={url}>
            <span>{title}</span>
            <small>{desc}</small>
          </a>
        ))}
      </div>
    </div>
  );
}

export function ArcadeHeader() {
  const [open, setOpen] = useState("");
  const [mobile, setMobile] = useState(false);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen("");
        setMobile(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <div className="navigation-ai-video-root">
      {mobile && (
        <div
          className="mobile-scrim"
          onClick={() => {
            setMobile(false);
            setOpen("");
          }}
        />
      )}
      <header className={mobile ? "mobile-expanded" : ""}>
        <Link className="logo" href="/" aria-label="Seedee home">
          <span className="logo-art seedee-mark">
            <LogoMark />
            <span>seedee</span>
          </span>
        </Link>
        <button
          type="button"
          className="mobile-toggle"
          aria-expanded={mobile}
          onClick={() => setMobile(!mobile)}
        >
          {mobile ? "Close" : "Menu"}
        </button>
        <nav className={mobile ? "mobile-open" : ""} aria-label="Primary">
          <Menu
            name="Our work"
            items={products}
            open={open}
            setOpen={setOpen}
          />
          <a href="/minimii/">MiniMii</a>
          <Menu
            name="Resources"
            items={resources}
            open={open}
            setOpen={setOpen}
          />
          <a href="/minimii/#how-it-works">How it works</a>
          <div className="mobile-actions">
            <Link href="/">Seedee</Link>
            <a className="black" href="/minimii/">
              Get MiniMii
            </a>
          </div>
        </nav>
        <ThemeToggle />
        <div className="account">
          <Link href="/">Seedee</Link>
          <a className="black" href="/minimii/">
            Get MiniMii
          </a>
        </div>
      </header>
    </div>
  );
}
