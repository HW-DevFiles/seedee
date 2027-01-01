"use client";
import React, { useEffect, useRef } from "react";

const cards = [
  {
    name: "Cyrus",
    kind: "character",
    src: "/cyrus.png",
    alt: "MiniMii Cyrus in a striped knit sweater",
  },
  {
    name: "The desk",
    kind: "photo",
    src: "/desk.webp",
    alt: "A desk with a monitor showing a meadow",
  },
  {
    name: "MiniMii",
    kind: "icon",
    src: "/minimii-icon.png",
    alt: "MiniMii icon",
  },
  {
    name: "Mags",
    kind: "character",
    src: "/mags.png",
    alt: "MiniMii Mags waving, with glasses and a varsity cardigan",
  },
  {
    name: "The meadow",
    kind: "meadow",
    src: "/meadow.webp",
    alt: "A green meadow with hills and flowers",
  },
  {
    name: "Coming soon",
    kind: "note",
    text: "Coming soon on macOS and iPhone",
  },
];

const angles = [-4, 3, -3, 4, 3, -4],
  pile = [
    [-38, -28],
    [34, -34],
    [-46, 25],
    [42, 23],
    [-12, 6],
    [18, 10],
  ],
  turns = [-12, 8, -7, 13, 5, -10];
const reduced = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
const springCurve = (bounce = 0.2) =>
  "linear(" +
  Array.from({ length: 61 }, (_, i) => {
    let t = i / 60;
    let v = 1 - Math.exp(-8 * t) * Math.cos((bounce ? 10 : 0) * t);
    return `${i === 60 ? 1 : v} ${t * 100}%`;
  }).join(",") +
  ")";

export default function App() {
  const section = useRef(),
    stage = useRef(),
    cursor = useRef(),
    dot = useRef(),
    target = useRef({ x: -200, y: -200 }),
    position = useRef({ x: -200, y: -200, vx: 0, vy: 0 }),
    shown = useRef(false);
  const show = (on) => {
    shown.current = on;
    dot.current.style.opacity = on ? 1 : 0;
    dot.current.style.transform = on ? "scale(1)" : "scale(.6)";
  };
  const follow = (e) => {
    if (!shown.current)
      Object.assign(position.current, {
        x: e.clientX,
        y: e.clientY,
        vx: 0,
        vy: 0,
      });
    target.current = { x: e.clientX, y: e.clientY };
    show(true);
  };
  useEffect(() => {
    let id,
      last = performance.now();
    function step(now) {
      let dt = Math.min(0.025, (now - last) / 1000);
      last = now;
      let p = position.current,
        t = target.current;
      p.vx += (900 * (t.x - p.x) - 60 * p.vx) * dt;
      p.vy += (900 * (t.y - p.y) - 60 * p.vy) * dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      cursor.current.style.transform = `translate3d(${p.x}px,${p.y}px,0)`;
      id = requestAnimationFrame(step);
    }
    id = requestAnimationFrame(step);
    const scroll = () => show(false);
    window.addEventListener("scroll", scroll, { passive: true });
    return () => {
      cancelAnimationFrame(id);
      window.removeEventListener("scroll", scroll);
    };
  }, []);
  useEffect(() => {
    let animations = [];
    const bind = () => {
      animations.forEach((a) => a.cancel());
      animations = [];
      if (innerWidth < 992 || reduced() || typeof ViewTimeline !== "function")
        return;
      let s = stage.current;
      [...s.querySelectorAll(".scatter-card")].forEach((card, i) => {
        let dx = Math.round(
            s.clientWidth / 2 +
              pile[i][0] -
              card.offsetLeft -
              card.offsetWidth / 2,
          ),
          dy = Math.round(
            s.clientHeight / 2 +
              pile[i][1] -
              card.offsetTop -
              card.offsetHeight / 2,
          );
        let a = `translate(${dx}px,${dy}px) rotate(${turns[i]}deg) scale(.9)`,
          b = `translate(0px,0px) rotate(${angles[i]}deg) scale(1)`;
        animations.push(
          card.animate(
            [
              { transform: a, offset: 0 },
              {
                transform: a,
                offset: i * 0.025,
                easing: "cubic-bezier(.37,0,.63,1)",
              },
              { transform: b, offset: 1 },
            ],
            {
              timeline: new ViewTimeline({
                subject: section.current,
                axis: "block",
              }),
              rangeStart: "cover 45vh",
              rangeEnd: "cover 80vh",
              fill: "both",
            },
          ),
        );
      });
      animations.push(
        s.querySelector(".scatter-copy").animate(
          [
            { opacity: 0, offset: 0 },
            { opacity: 0, offset: 0.2 },
            { opacity: 1, offset: 0.65 },
            { opacity: 1, offset: 1 },
          ],
          {
            timeline: new ViewTimeline({
              subject: section.current,
              axis: "block",
            }),
            rangeStart: "cover 45vh",
            rangeEnd: "cover 80vh",
            fill: "both",
          },
        ),
      );
    };
    const ro = new ResizeObserver(bind);
    ro.observe(stage.current);
    window.addEventListener("resize", bind);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", bind);
      animations.forEach((a) => a.cancel());
    };
  }, []);
  return (
    <main>
      <section
        className="scatter-section"
        ref={section}
        aria-label="Made in the Seedee lab"
      >
        <div className="scatter-stage" ref={stage}>
          <div className="scatter-copy">
            <h2>Made in the Seedee lab</h2>
            <p>
              MiniMii is a small illustrated companion
              <br />
              for your Mac and iPhone.
            </p>
            <a className="btn" href="/minimii/">
              Explore MiniMii
            </a>
          </div>
          <div className="scatter-cards">
            {cards.map((card, i) => (
              <div
                className="scatter-card"
                key={card.name}
                style={{ "--angle": angles[i] + "deg" }}
              >
                <a
                  className="scatter-card-trigger"
                  aria-label={"Open MiniMii, " + card.name}
                  href="/minimii/"
                  onPointerEnter={(e) => {
                    if (e.pointerType !== "mouse" || reduced()) return;
                    const c = e.currentTarget.parentElement;
                    c.style.transition = `rotate 550ms ${springCurve(0.35)},scale 550ms ${springCurve(0.35)}`;
                    c.style.rotate =
                      (Math.random() < 0.5 ? -1 : 1) *
                        (1.5 + Math.random() * 2.5) +
                      "deg";
                    c.style.scale = 1.04 + Math.random() * 0.03;
                    follow(e);
                  }}
                  onPointerMove={(e) => e.pointerType === "mouse" && follow(e)}
                  onPointerLeave={(e) => {
                    let c = e.currentTarget.parentElement;
                    c.style.transition = `rotate 400ms ${springCurve(0)},scale 400ms ${springCurve(0)}`;
                    c.style.rotate = "0deg";
                    c.style.scale = 1;
                    show(false);
                  }}
                  onPointerDown={() =>
                    (dot.current.style.transform = "scale(.88)")
                  }
                  onPointerUp={() => (dot.current.style.transform = "scale(1)")}
                >
                  <span
                    className={"scatter-card-face scatter-card-" + card.kind}
                  >
                    {card.src ? (
                      <img
                        className="scatter-card-image"
                        src={card.src}
                        alt={card.alt}
                        onLoad={() => window.dispatchEvent(new Event("resize"))}
                      />
                    ) : null}
                    {card.kind === "note" ? (
                      <span className="scatter-card-note">{card.text}</span>
                    ) : (
                      <span className="scatter-card-label">{card.name}</span>
                    )}
                  </span>
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>
      <div className="am-play-cursor" ref={cursor}>
        <span ref={dot}>Open</span>
      </div>
    </main>
  );
}
