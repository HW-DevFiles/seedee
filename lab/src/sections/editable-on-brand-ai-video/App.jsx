"use client";
import React, { useEffect, useRef } from "react";
import { animate } from "motion";

const spring = (duration, bounce) => ({
  type: "spring",
  visualDuration: duration,
  bounce,
});
const tiltSpring = spring(0.3, 0.15),
  flipSpring = spring(0.8, 0.25);
const mark =
  "M26.8401 9.95801L39.6001 35.0693L35.1838 38.0224C32.5865 35.4611 28.4333 33.4587 24.8416 33.3402C24.8416 30.5876 27.1089 27.791 30.2899 26.6951V26.1767C27.6678 25.3335 25.2595 22.9083 24.3316 20.2755H23.6687C22.7407 22.9083 20.3325 25.3335 17.7103 26.1767V26.6951C20.8914 27.791 23.1587 30.5876 23.1587 33.3402C19.567 33.4587 15.4138 35.4611 12.8165 38.0224L8.40015 35.0693L21.1602 9.95801H26.8401Z";
const gradientMark =
  "M27.0744 10.1328L39.1587 34.5944L34.7412 37.4768C31.7674 35.2006 28.237 33.1602 24.4932 32.989C24.4932 29.9862 27.6286 26.6461 30.9927 26.1973C27.4647 25.561 24.3667 22.418 23.9191 19.1265C23.3131 22.4098 20.126 25.6674 16.8529 26.1918C20.4513 26.9792 23.1316 29.9862 23.1316 32.941C19.6303 33.0565 15.5818 35.0084 13.0499 37.5051L8.74487 34.6266L21.1834 10.148L27.0744 10.1328ZM21.1487 18.0918H26.5942V20.2016H21.1487V18.0918ZM32.3423 23.8418V29.2872H29.9221V23.8418H32.3423ZM17.8208 23.541V28.9865H15.4006V23.541H17.8208Z";
function Icon({ kind }) {
  const ref = useRef();
  useEffect(() => {
    if (kind === "logo" || kind === "cursor")
      animate(ref.current, { transformPerspective: 500 }, { duration: 0 });
  }, [kind]);
  const state = useRef({
    turn: 0,
    x: 0,
    y: 0,
    over: false,
    slots: [0, 1, 2],
    busy: false,
  });
  const rest = (opt = tiltSpring) => {
    const el = ref.current,
      s = state.current;
    if (kind === "ring")
      return animate(
        el,
        { rotate: s.turn * 360 + (s.over ? -8 : 0), scale: s.over ? 1.1 : 1 },
        opt,
      );
    if (kind === "swatches") {
      [...el.children].forEach((c, i) =>
        animate(
          c,
          { y: s.over ? -0.12 * c.offsetHeight : 0 },
          { ...spring(0.35, 0.4), delay: s.slots[i] * 0.04 },
        ),
      );
      return;
    }
    return animate(
      el,
      { rotateX: s.x, rotateY: s.turn * (kind === "logo" ? 180 : 360) + s.y },
      opt,
    );
  };
  const click = async () => {
    const el = ref.current,
      s = state.current;
    if (kind === "swatches") {
      if (s.busy) return;
      s.busy = true;
      const cards = [...el.children],
        front = s.slots.indexOf(2),
        left = cards.map((c) => c.offsetLeft);
      s.slots = s.slots.map((n) => (n + 1) % 3);
      const pos = (i) => ({
        x: left[s.slots[i]] - left[i],
        y: s.over ? -0.12 * cards[i].offsetHeight : 0,
      });
      cards.forEach((c, i) => {
        c.style.zIndex = i === front ? 4 : s.slots[i] + 1;
        if (i !== front) animate(c, pos(i), spring(0.5, 0.25));
      });
      await animate(
        cards[front],
        { opacity: 0, scale: 0.6 },
        { duration: 0.15, ease: [0.22, 1, 0.36, 1] },
      );
      cards[front].style.zIndex = s.slots[front] + 1;
      animate(cards[front], pos(front), { duration: 0 });
      animate(
        cards[front],
        { opacity: 1, scale: 1 },
        { ...spring(0.5, 0.25), opacity: { duration: 0.2 } },
      );
      s.busy = false;
      return;
    }
    s.turn++;
    if (kind === "logo") {
      const target = s.turn;
      let raf;
      const watch = () => {
        const angle = Number(
          /rotateY\((-?[\d.]+)deg\)/.exec(el.style.transform)?.[1] || 0,
        );
        const face = ((Math.round(angle / 180) % 3) + 3) % 3;
        el.dataset.face = face;
        raf = requestAnimationFrame(watch);
      };
      watch();
      rest(flipSpring).then(() => {
        cancelAnimationFrame(raf);
        el.dataset.face = target % 3;
      });
    } else rest(kind === "ring" ? spring(0.7, 0.2) : flipSpring);
  };
  const enter = () => {
    state.current.over = true;
    state.current.box = ref.current.getBoundingClientRect();
    rest(kind === "ring" ? spring(0.35, 0.4) : tiltSpring);
  };
  const move = (e) => {
    if (kind !== "logo" && kind !== "cursor") return;
    const s = state.current,
      b = s.box;
    if (!b) return;
    s.x = -((e.clientY - b.top) / b.height - 0.5) * 44;
    s.y = ((e.clientX - b.left) / b.width - 0.5) * 44;
    rest();
  };
  const leave = () => {
    Object.assign(state.current, { over: false, x: 0, y: 0, box: null });
    rest(kind === "ring" ? spring(0.35, 0.4) : tiltSpring);
  };
  const props = {
    ref,
    className: `arc-icon arc-${kind}`,
    role: "button",
    tabIndex: 0,
    "aria-label": {
      logo: "Change Seedee logo",
      ring: "Spin the ring",
      cursor: "Flip the cursor",
      swatches: "Shuffle brand colors",
    }[kind],
    onPointerEnter: enter,
    onPointerMove: move,
    onPointerLeave: leave,
    onClick: click,
    onKeyDown: (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        click();
      }
    },
    draggable: false,
  };
  if (kind === "ring")
    return (
      <img
        {...props}
        src="https://assets.21st.dev/42nd/studio/c51c1568647ae116e591fe73706c927cfe0d7f567e6af5f936c708f8b9384fcd/assets/ring.svg"
        alt=""
      />
    );
  if (kind === "cursor")
    return (
      <img
        {...props}
        src="https://assets.21st.dev/42nd/studio/c51c1568647ae116e591fe73706c927cfe0d7f567e6af5f936c708f8b9384fcd/assets/cursor.svg"
        alt=""
      />
    );
  if (kind === "swatches")
    return (
      <span {...props}>
        {[0, 1, 2].map((i) => (
          <span className="arc-swatch" key={i} style={{ zIndex: i + 1 }} />
        ))}
      </span>
    );
  return (
    <span {...props} data-face="0">
      <img
        src="https://assets.21st.dev/42nd/studio/c51c1568647ae116e591fe73706c927cfe0d7f567e6af5f936c708f8b9384fcd/assets/logo.svg"
        alt=""
      />
      <span className="face face-gradient">
        <svg viewBox="0 0 48 48">
          <path d={gradientMark} />
        </svg>
      </span>
      <span className="face face-white">
        <svg viewBox="0 0 48 48">
          <path d={mark} />
        </svg>
      </span>
    </span>
  );
}
function Words({ children }) {
  return (
    <>
      {children.split(/(\s+)/).map((w, i) =>
        w.trim() ? (
          <span className="word" key={i}>
            {w}
          </span>
        ) : (
          w
        ),
      )}
    </>
  );
}
export default function App() {
  const section = useRef();
  useEffect(() => {
    const el = section.current,
      parts = [...el.querySelectorAll(".word,.arc-icon")],
      armed = parts.map(() => true);
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const scroll = () => {
      const r = el.getBoundingClientRect(),
        h = innerHeight,
        progress = Math.min(
          1,
          Math.max(0, (h * 0.75 - r.top) / (r.height * 0.5 + h * 0.2)),
        );
      parts.forEach((p, i) => {
        const lit =
          Math.round(
            Math.min(1, Math.max(0, (progress * (parts.length + 2) - i) / 3)) *
              100,
          ) / 100;
        p.style.opacity = 0.16 + 0.84 * lit;
        if (p.classList.contains("word") && !reduced)
          p.style.transform =
            lit === 1 ? "" : `translateY(${(1 - lit) * 0.12}em)`;
        if (p.classList.contains("arc-icon") && !reduced) {
          if (lit === 1 && armed[i]) {
            armed[i] = false;
            animate(p, { scale: [0.82, 1] }, spring(0.45, 0.5));
          } else if (lit < 0.3) armed[i] = true;
        }
      });
    };
    scroll();
    window.addEventListener("scroll", scroll, { passive: true });
    window.addEventListener("resize", scroll);
    return () => {
      window.removeEventListener("scroll", scroll);
      window.removeEventListener("resize", scroll);
    };
  }, []);
  return (
    <main>
      <section
        ref={section}
        className="statement-section"
        aria-label="What Seedee is"
      >
        <div className="arc-statement">
          <h2 className="arc-block arc-block-a">
            <span className="arc-line">
              <Words>Seedee </Words>
              <Icon kind="logo" />
              <Words> combines the craft</Words>
            </span>
            <span className="arc-line arc-indent">
              <Words>and care of a studio </Words>
              <Icon kind="ring" />
              <Words> with</Words>
            </span>
            <span className="arc-line">
              <Words>the speed of modern software.</Words>
            </span>
          </h2>
          <h2 className="arc-block arc-block-b">
            <span className="arc-line">
              <Words>Unlike big black-box tools,</Words>
            </span>
            <span className="arc-line arc-indent">
              <Words>the work stays yours </Words>
              <Icon kind="cursor" />
              <Words> and</Words>
            </span>
            <span className="arc-line">
              <Words>on-brand </Words>
              <Icon kind="swatches" />
              <Words>, while still using</Words>
            </span>
            <span className="arc-line arc-half-indent">
              <Words>AI where it actually adds value.</Words>
            </span>
          </h2>
        </div>
      </section>
    </main>
  );
}
