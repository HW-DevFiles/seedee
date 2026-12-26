"use client";
import React, { useState, useRef, useEffect } from "react";
import Gradient from "./Gradient";
import Logo from "./Logo";
import { MeshDrift } from "@/components/mesh-drift";
import { ThemeToggle } from "@/components/theme-toggle";
const auth = "/minimii/";
const products = [
  ["MiniMii", "A little company for your desktop", "/minimii/"],
  ["Seedee app", "Your creative practice, taking shape", "/minimii/"],
  ["The lab", "Small software, made here", "/minimii/"],
];
const resources = [
  [
    "How MiniMii works",
    "Setup, characters and outfits",
    "/minimii/#how-it-works",
  ],
  ["FAQ", "Questions from the lab", "/minimii/"],
  ["Changelog", "What is new", "/minimii/"],
  ["Notes", "Stories from the desk", "/minimii/"],
];
const ideas = [
  ["MiniMii", "Tell me about MiniMii, the little company for your desktop."],
  ["Characters", "Who can live on my desktop?"],
  ["Outfits", "What outfits can my character wear?"],
  ["Plugins", "What plugins does MiniMii have?"],
  ["Seedee", "What is the Seedee app?"],
];
function Words({ text, start = 0 }) {
  return (
    <span className="words">
      {text.split(" ").map((word, i) => (
        <React.Fragment key={word}>
          {i > 0 ? " " : null}
          <span
            className="word"
            style={{ animationDelay: (start + i) * 0.035 + "s" }}
          >
            {word}
          </span>
        </React.Fragment>
      ))}
    </span>
  );
}
function Menu({ name, items, open, setOpen }) {
  return (
    <div
      className={"nav-shell " + (open === name ? "opened" : "")}
      onMouseEnter={() => setOpen(name)}
      onMouseLeave={() => setOpen("")}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setOpen("");
      }}
    >
      <button
        aria-expanded={open === name}
        onClick={(e) => {
          if (e.detail === 0 || innerWidth < 992)
            setOpen(open === name ? "" : name);
        }}
        onKeyDown={(e) => {
          if (e.key === "Escape") {
            setOpen("");
            e.currentTarget.focus();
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
        {name === "Product" && (
          <a
            className="feature"
            href="https://chromewebstore.google.com/detail/arcade-ai-videos/plbpmcliejllllhnalcbmggjkchokpbg"
          >
            <img
              src="https://assets.21st.dev/42nd/studio/f48805fb9498e89855a9b273b7cc10a16aecc0f53186935f4b5271040549d3f2/assets/extension.png"
              alt="Screen recording preview"
            />
            <span>Chrome Extension</span>
            <small>
              Capture your screen and camera with smart zooms and cursor
            </small>
          </a>
        )}
      </div>
    </div>
  );
}
export default function App() {
  const [open, setOpen] = useState(""),
    [mobile, setMobile] = useState(false),
    [value, setValue] = useState(""),
    [error, setError] = useState("");
  const field = useRef(),
    hero = useRef(),
    line = useRef(),
    current = useRef(null),
    target = useRef(0),
    frame = useRef(0);
  function paint(x) {
    let w = hero.current.clientWidth;
    line.current.style.transform = `translateX(${x}px)`;
    line.current.style.setProperty(
      "--edge",
      Math.max(0, Math.min(1, x / (w * 0.08), (w - x) / (w * 0.08))),
    );
    line.current.firstChild.textContent =
      "00:" +
      String(
        Math.round(
          Math.max(0, Math.min(50, ((x + (2230 - w) / 2 - 221.1) * 5) / 179.2)),
        ),
      ).padStart(2, "0");
  }
  function move(e) {
    target.current = e.clientX - hero.current.getBoundingClientRect().left;
    if (current.current === null) {
      current.current = target.current;
      paint(current.current);
    }
    line.current.classList.toggle("visible", !e.target.closest(".prompt"));
    if (!frame.current) {
      let last = performance.now();
      function tick(t) {
        current.current +=
          (target.current - current.current) *
          (1 - Math.pow(0.82, Math.min(48, t - last) / 16.67));
        last = t;
        if (Math.abs(target.current - current.current) < 0.15)
          current.current = target.current;
        paint(current.current);
        frame.current =
          current.current === target.current ? 0 : requestAnimationFrame(tick);
      }
      frame.current = requestAnimationFrame(tick);
    }
  }
  function leave() {
    line.current.classList.remove("visible");
    cancelAnimationFrame(frame.current);
    frame.current = 0;
    current.current = null;
  }
  useEffect(() => {
    const key = (e) => {
      if (e.key === "Escape") {
        setOpen("");
        setMobile(false);
      }
    };
    window.addEventListener("keydown", key);
    return () => {
      window.removeEventListener("keydown", key);
      cancelAnimationFrame(frame.current);
    };
  }, []);
  function submit() {
    setError(
      value.trim()
        ? "Thanks! This is a design preview — say hi in the footer."
        : "Ask about Seedee to get started...",
    );
  }
  return (
    <main className="reconstruction">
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
        <a className="logo" href="/" aria-label="Seedee home">
          <Logo />
        </a>
        <button className="mobile-toggle" onClick={() => setMobile(!mobile)}>
          {mobile ? "Close" : "Menu"}
        </button>
        <nav className={mobile ? "mobile-open" : ""}>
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
            <a href="/">Seedee</a>
            <a className="black" href={auth}>
              Get MiniMii
            </a>
          </div>
        </nav>
        <ThemeToggle />
        <div className="account">
          <a href="/">Seedee</a>
          <a className="black" href={auth}>
            Get MiniMii
          </a>
        </div>
      </header>
      <section
        className="hero"
        ref={hero}
        onPointerMove={move}
        onPointerEnter={move}
        onPointerLeave={leave}
      >
        <div className="meadow-art" aria-hidden="true">
          <MeshDrift className="meadow-sky" />
          <div className="meadow-hills" />
          <img className="mii mii-left" src="/cyrus.png" alt="" />
          <img className="mii mii-right" src="/mags.png" alt="" />
        </div>
        <div ref={line} className="scrubber" aria-hidden="true">
          <span>00:00</span>
        </div>
        <h1>
          <span className="hero-line">
            <Words text="Small software" />
            <span className="hero-sub">
              <Gradient />
              <Words text="full of character" start={2} />
            </span>
          </span>
          <span className="hero-line">
            <Words text="for your Mac" start={3} />
            <span className="hero-sub">
              <img
                className="cursor"
                src="https://assets.21st.dev/42nd/studio/f48805fb9498e89855a9b273b7cc10a16aecc0f53186935f4b5271040549d3f2/assets/cursor.svg"
                alt=""
              />
              <Words text="and iPhone" start={5} />
            </span>
          </span>
        </h1>
        <p className="subline">
          Independent software lab. Personal tools, thoughtfully made.
        </p>
        <div className={"prompt " + (error ? "error" : "")}>
          <textarea
            ref={field}
            aria-label="Ask about Seedee"
            placeholder={error || "Ask about MiniMii or the Seedee app..."}
            value={value}
            maxLength={20000}
            onFocus={() => setError("")}
            onChange={(e) => {
              setValue(e.target.value);
              setError("");
            }}
            onKeyDown={(e) => {
              if (
                e.key === "Enter" &&
                !e.shiftKey &&
                !e.nativeEvent.isComposing
              ) {
                e.preventDefault();
                submit();
              }
            }}
          />
          {error && value && (
            <span className="error-text" role="status">
              {error}
            </span>
          )}
          <a href={auth} className="plus" aria-label="Open MiniMii">
            +
          </a>
          <button
            className="send"
            aria-label="Send your question"
            onClick={submit}
          >
            <svg width="18" height="18" viewBox="0 0 18 18">
              <path
                d="M9 14.25V3.75m-4.75 4.75L9 3.75l4.75 4.75"
                stroke="white"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                fill="none"
              />
            </svg>
          </button>
          <div className="suggestions" aria-label="Prompt ideas">
            {ideas.map(([name, prompt]) => (
              <button
                key={name}
                onClick={() => {
                  setValue(prompt);
                  setError("");
                  field.current.focus();
                }}
              >
                {name}
              </button>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
