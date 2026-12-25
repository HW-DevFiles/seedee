"use client";
import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
const features = [
  {
    title: "Small by design",
    body: "Seedee is a tiny lab, not a platform. Every piece starts from a real use and a person we can picture, so each product feels like it was made for somebody.",
    image:
      "https://assets.21st.dev/42nd/studio/250da0f34b933494eae93bf46a3e8ab7f7bedc3824aa4264663fa44889743a3f/assets/brand.jpg",
  },
  {
    title: "Fits your day",
    body: "MiniMii hangs out on your desktop, follows your rhythm and stays out of the way until you need a hand. Company, not clutter.",
    image:
      "https://assets.21st.dev/42nd/studio/250da0f34b933494eae93bf46a3e8ab7f7bedc3824aa4264663fa44889743a3f/assets/learn.jpg",
  },
  {
    title: "Yours to change",
    body: "Nothing is locked down. Swap outfits, write a plugin, or shape the Seedee app around your practice. The characters and the code are yours.",
    image:
      "https://assets.21st.dev/42nd/studio/250da0f34b933494eae93bf46a3e8ab7f7bedc3824aa4264663fa44889743a3f/assets/edit.jpg",
  },
];
function Entry({ feature, index, selected, onSelect }) {
  const body = useRef(null);
  const [height, setHeight] = useState(0);
  useLayoutEffect(() => {
    const measure = () => setHeight(body.current.scrollHeight);
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(body.current.firstChild);
    return () => ro.disconnect();
  }, []);
  return (
    <div
      className={"entry" + (selected ? " selected" : "")}
      role="button"
      tabIndex={0}
      aria-expanded={selected}
      aria-controls={"feature-body-" + index}
      onClick={onSelect}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onSelect();
        }
      }}
    >
      <h3>{feature.title}</h3>
      <div
        ref={body}
        id={"feature-body-" + index}
        aria-hidden={!selected}
        className="body"
        style={{ height: selected ? height : 0, opacity: selected ? 1 : 0 }}
      >
        <div>{feature.body}</div>
      </div>
    </div>
  );
}
export default function App() {
  const [current, setCurrent] = useState(0);
  const root = useRef(null),
    ring = useRef(null);
  const playback = useRef({
    elapsed: 0,
    last: 0,
    inView: false,
    keyboard: false,
    reduced: false,
  });
  const select = (i) => {
    setCurrent(i);
    playback.current.elapsed = 0;
    playback.current.last = 0;
    if (ring.current)
      ring.current.style.strokeDashoffset = String(2 * Math.PI * 12);
  };
  useEffect(() => {
    const p = playback.current;
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => {
      p.reduced = media.matches;
    };
    update();
    media.addEventListener("change", update);
    const obs = new IntersectionObserver(
      ([e]) => {
        p.inView = e.isIntersecting;
        p.last = 0;
      },
      { threshold: 0.35 },
    );
    obs.observe(root.current);
    let frame;
    const tick = (now) => {
      if (p.inView && !document.hidden && !p.keyboard && !p.reduced) {
        if (p.last) p.elapsed += Math.min(now - p.last, 100);
        p.last = now;
        if (p.elapsed >= 4000) {
          p.elapsed = 0;
          setCurrent((v) => (v + 1) % 3);
        }
        if (ring.current)
          ring.current.style.strokeDashoffset = String(
            2 * Math.PI * 12 * (1 - p.elapsed / 4000),
          );
      } else p.last = 0;
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(frame);
      obs.disconnect();
      media.removeEventListener("change", update);
    };
  }, []);
  return (
    <main className="section">
      <div className="surface">
        <div className="content">
          <div
            ref={root}
            className="feature-grid"
            onKeyDown={() => {
              playback.current.keyboard = true;
            }}
            onPointerDown={() => {
              playback.current.keyboard = false;
            }}
            onBlur={(e) => {
              if (!e.currentTarget.contains(e.relatedTarget))
                playback.current.keyboard = false;
            }}
          >
            <div className="media-wrapper">
              {features.map((f, i) => (
                <img
                  key={f.image}
                  src={f.image}
                  alt={f.title + " illustration"}
                  aria-hidden={i !== current}
                  className={"art" + (i === current ? " active" : "")}
                />
              ))}
              <div className="progress" aria-hidden="true">
                <svg viewBox="0 0 28 28">
                  <circle className="track" cx="14" cy="14" r="12" />
                  <circle
                    ref={ring}
                    className="fill"
                    cx="14"
                    cy="14"
                    r="12"
                    strokeDasharray={2 * Math.PI * 12}
                    strokeDashoffset={2 * Math.PI * 12}
                  />
                </svg>
              </div>
            </div>
            <div className="right">
              <div className="copy">
                <h2>
                  <span>You bring the idea. Seedee </span>
                  <span>builds it. You shape it.</span>
                </h2>
                <div className="entries">
                  {features.map((f, i) => (
                    <Entry
                      key={f.title}
                      feature={f}
                      index={i}
                      selected={current === i}
                      onSelect={() => select(i)}
                    />
                  ))}
                </div>
                <a className="cta" href="/minimii/">
                  Meet MiniMii
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
