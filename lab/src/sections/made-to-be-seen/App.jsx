"use client";
import React, { useEffect, useRef, useState } from "react";
const media = [
  {
    name: "MagicPath Team Accounts",
    poster:
      "https://assets.21st.dev/42nd/studio/ceb3291158a27efead7ee36c88002b0b746d7f9e90e3e41958756a93e24175f3/assets/poster-0.png",
    video:
      "https://assets.21st.dev/42nd/studio/ceb3291158a27efead7ee36c88002b0b746d7f9e90e3e41958756a93e24175f3/assets/video-0.mp4",
  },
  {
    name: "Lovable Launch Film",
    poster:
      "https://assets.21st.dev/42nd/studio/ceb3291158a27efead7ee36c88002b0b746d7f9e90e3e41958756a93e24175f3/assets/poster-1.png",
    video:
      "https://assets.21st.dev/42nd/studio/ceb3291158a27efead7ee36c88002b0b746d7f9e90e3e41958756a93e24175f3/assets/video-1.mp4",
  },
  {
    name: "Cursor 2.0 Launch",
    poster:
      "https://assets.21st.dev/42nd/studio/ceb3291158a27efead7ee36c88002b0b746d7f9e90e3e41958756a93e24175f3/assets/poster-2.png",
    video:
      "https://assets.21st.dev/42nd/studio/ceb3291158a27efead7ee36c88002b0b746d7f9e90e3e41958756a93e24175f3/assets/video-2.mp4",
  },
  {
    name: "Kong AI Cost Management Launch",
    poster:
      "https://assets.21st.dev/42nd/studio/ceb3291158a27efead7ee36c88002b0b746d7f9e90e3e41958756a93e24175f3/assets/poster-3.png",
    video:
      "https://assets.21st.dev/42nd/studio/ceb3291158a27efead7ee36c88002b0b746d7f9e90e3e41958756a93e24175f3/assets/video-3.mp4",
  },
  {
    name: "Moonmap: Manage to Profitability",
    poster:
      "https://assets.21st.dev/42nd/studio/ceb3291158a27efead7ee36c88002b0b746d7f9e90e3e41958756a93e24175f3/assets/poster-4.png",
    video:
      "https://assets.21st.dev/42nd/studio/ceb3291158a27efead7ee36c88002b0b746d7f9e90e3e41958756a93e24175f3/assets/video-4.mp4",
  },
  {
    name: "The Self-Driving Company",
    poster:
      "https://assets.21st.dev/42nd/studio/ceb3291158a27efead7ee36c88002b0b746d7f9e90e3e41958756a93e24175f3/assets/poster-5.png",
    video:
      "https://assets.21st.dev/42nd/studio/ceb3291158a27efead7ee36c88002b0b746d7f9e90e3e41958756a93e24175f3/assets/video-5.mp4",
  },
];
const playbackSettings = { volume: 1, muted: false };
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
const format = (t) =>
  `${Math.floor((t || 0) / 60)}:${String(Math.floor((t || 0) % 60)).padStart(2, "0")}`;
function Icon({ name }) {
  const paths = {
    play: "M6 4l10 6-10 6Z",
    pause: "M7 4v12M13 4v12",
    close: "m5 5 10 10M15 5 5 15",
    sound: "M9 6 13 3v14l-4-3H5V6Zm7 1q3 3 0 6",
    muted: "M9 6 13 3v14l-4-3H5V6Zm7 2 3 4m0-4-3 4",
    expand: "M3 8V4h5m4 0h5v4m0 4v4h-5m-4 0H3v-4",
  };
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 20 20"
      fill={name === "play" ? "currentColor" : "none"}
      aria-hidden="true"
    >
      <path
        d={paths[name]}
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
function Player({ item, onClose }) {
  const dialog = useRef(),
    frame = useRef(),
    video = useRef(),
    timer = useRef(),
    closing = useRef(false);
  const [fullscreen, setFullscreen] = useState(false);
  const [idle, setIdle] = useState(false),
    [paused, setPaused] = useState(false),
    [muted, setMuted] = useState(false),
    [volume, setVolume] = useState(1),
    [time, setTime] = useState(0),
    [duration, setDuration] = useState(0),
    [ready, setReady] = useState(false),
    [hoverTime, setHoverTime] = useState(0),
    [hoverX, setHoverX] = useState(0);
  const wake = () => {
    setIdle(false);
    clearTimeout(timer.current);
    if (!video.current?.paused)
      timer.current = setTimeout(() => setIdle(true), 2600);
  };
  const toggle = () => {
    let v = video.current;
    v.paused ? v.play().catch(() => {}) : v.pause();
    wake();
  };
  const full = () => {
    if (document.fullscreenElement) document.exitFullscreen?.();
    else frame.current.requestFullscreen?.();
    wake();
  };
  useEffect(() => {
    const changed = () => setFullscreen(!!document.fullscreenElement);
    document.addEventListener("fullscreenchange", changed);
    return () => document.removeEventListener("fullscreenchange", changed);
  }, []);
  const pose = () => {
    let b = item.card.getBoundingClientRect(),
      h = frame.current.getBoundingClientRect();
    return `translate(${b.x + b.width / 2 - h.x - h.width / 2}px,${b.y + b.height / 2 - h.y - h.height / 2}px) rotate(${angles[item.index]}deg) scale(${item.card.offsetWidth / h.width})`;
  };
  const close = async () => {
    if (closing.current) return;
    closing.current = true;
    dialog.current.classList.add("is-closing");
    clearTimeout(timer.current);
    video.current.pause();
    if (document.fullscreenElement) await document.exitFullscreen();
    setReady(false);
    frame.current.animate([{ transform: "none" }, { transform: pose() }], {
      duration: reduced() ? 0 : 340,
      easing: springCurve(0),
      fill: "forwards",
    });
    dialog.current
      .querySelector(".am-player__scrim")
      .animate([{ opacity: 1 }, { opacity: 0 }], {
        duration: 220,
        fill: "forwards",
      });
    setTimeout(() => {
      dialog.current.close();
      onClose();
      item.card.style.visibility = "";
      item.card.querySelector("a").focus({ preventScroll: true });
    }, 340);
  };
  useEffect(() => {
    dialog.current.showModal();
    document.documentElement.style.overflow = "hidden";
    video.current.volume = playbackSettings.volume;
    video.current.muted = playbackSettings.muted;
    const from = pose();
    item.card.style.visibility = "hidden";
    frame.current.animate([{ transform: from }, { transform: "none" }], {
      duration: reduced() ? 0 : 550,
      easing: springCurve(0.2),
    });
    dialog.current
      .querySelector(".am-player__scrim")
      .animate([{ opacity: 0 }, { opacity: 1 }], { duration: 250 });
    let start = setTimeout(() => {
      video.current.play().catch(() => {});
      wake();
    }, 340);
    return () => {
      clearTimeout(start);
      clearTimeout(timer.current);
      document.documentElement.style.overflow = "";
      item.card.style.visibility = "";
    };
  }, []);
  return (
    <dialog
      ref={dialog}
      className={`am-player ${idle ? "is-idle" : ""}`}
      aria-label={"Play " + item.name}
      onCancel={(e) => {
        e.preventDefault();
        close();
      }}
      onPointerMove={wake}
      onKeyDown={(e) => {
        if (e.target.tagName === "INPUT") return;
        let k = e.key.toLowerCase();
        if (k === "k" || (k === " " && e.target.tagName !== "BUTTON")) {
          e.preventDefault();
          toggle();
        }
        if (k === "m") {
          video.current.muted = !video.current.muted;
          wake();
        }
        if (k === "f") full();
        if (k === "arrowright" || k === "arrowleft") {
          video.current.currentTime = Math.max(
            0,
            Math.min(duration, time + (k === "arrowright" ? 5 : -5)),
          );
          wake();
        }
      }}
    >
      <div className="am-player__scrim" onClick={close} />
      <div ref={frame} className="am-player__frame">
        <img className="am-player__poster" src={item.poster} alt="" />
        <video
          ref={video}
          className="am-player__video"
          style={{ opacity: ready ? 1 : 0 }}
          src={item.video}
          playsInline
          preload="auto"
          onClick={toggle}
          onPlaying={() => setReady(true)}
          onTimeUpdate={(e) => setTime(e.target.currentTime)}
          onLoadedMetadata={(e) => setDuration(e.target.duration)}
          onPlay={() => {
            setPaused(false);
            wake();
          }}
          onPause={() => {
            setPaused(true);
            setIdle(false);
            clearTimeout(timer.current);
          }}
          onVolumeChange={(e) => {
            setMuted(e.target.muted);
            setVolume(e.target.volume);
            playbackSettings.volume = e.target.volume;
            playbackSettings.muted = e.target.muted;
          }}
        />
        <button
          className="am-player__close"
          aria-label="Close video"
          onClick={close}
        >
          <Icon name="close" />
        </button>
        <div className="am-player__bar">
          <button
            aria-label={paused ? "Play video" : "Pause video"}
            onClick={toggle}
          >
            <Icon name={paused ? "play" : "pause"} />
          </button>
          <span className="am-player__time">
            {format(time)} / {format(duration)}
          </span>
          <div
            className="am-player__seek"
            style={{ "--hover-x": hoverX + "%" }}
            onPointerMove={(e) => {
              let b = e.currentTarget.getBoundingClientRect(),
                p = Math.max(0, Math.min(1, (e.clientX - b.left) / b.width));
              setHoverTime(duration * p);
              setHoverX(p * 100);
            }}
          >
            <span className="am-player__preview">{format(hoverTime)}</span>
            <input
              aria-label="Seek video"
              type="range"
              min="0"
              max="1000"
              value={duration ? (time / duration) * 1000 : 0}
              style={{
                "--played": ((time / duration) * 100 || 0) + "%",
                "--buffered": "100%",
              }}
              onInput={(e) => {
                video.current.currentTime = (e.target.value / 1000) * duration;
                setTime(video.current.currentTime);
                wake();
              }}
            />
          </div>
          <button
            aria-label={muted || volume === 0 ? "Unmute video" : "Mute video"}
            onClick={() => {
              video.current.muted = !muted;
              wake();
            }}
          >
            <Icon name={muted || volume === 0 ? "muted" : "sound"} />
          </button>
          <input
            className="am-player__volume"
            type="range"
            aria-label="Volume"
            min="0"
            max="100"
            value={muted ? 0 : volume * 100}
            style={{ "--played": (muted ? 0 : volume * 100) + "%" }}
            onInput={(e) => {
              video.current.volume = e.target.value / 100;
              video.current.muted = false;
              wake();
            }}
          />
          <button
            aria-label={fullscreen ? "Exit full screen" : "Full screen"}
            onClick={full}
          >
            <Icon name="expand" />
          </button>
        </div>
      </div>
    </dialog>
  );
}
export default function App() {
  const section = useRef(),
    stage = useRef(),
    cursor = useRef(),
    dot = useRef(),
    target = useRef({ x: -200, y: -200 }),
    position = useRef({ x: -200, y: -200, vx: 0, vy: 0 }),
    shown = useRef(false);
  const [active, setActive] = useState(null);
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
    const videos = [...section.current.querySelectorAll("video")];
    const update = () =>
      videos.forEach((v) => {
        if (!active && !document.hidden && !reduced()) v.play().catch(() => {});
        else v.pause();
      });
    update();
    document.addEventListener("visibilitychange", update);
    return () => document.removeEventListener("visibilitychange", update);
  }, [active]);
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
        aria-label="Made at Seedee"
      >
        <div className="scatter-stage" ref={stage}>
          <div className="scatter-copy">
            <h2>Made to be seen</h2>
            <p>
              Explore small things we are making,
              <br />
              shaping, and sharing.
            </p>
            <a className="btn" href="/minimii/">
              Explore MiniMii
            </a>
          </div>
          <div className="scatter-cards">
            {media.map((m, i) => (
              <div
                className="scatter-card"
                key={m.name}
                style={{ "--angle": angles[i] + "deg" }}
              >
                <a
                  className="scatter-card-trigger"
                  aria-label={"Play " + m.name}
                  href={m.video}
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
                  onClick={(e) => {
                    if (e.metaKey || e.ctrlKey) return;
                    e.preventDefault();
                    let c = e.currentTarget.parentElement;
                    show(false);
                    setActive({ ...m, index: i, card: c });
                    c.style.rotate = "0deg";
                    c.style.scale = 1;
                  }}
                >
                  <img
                    className="scatter-card-image"
                    src={m.poster}
                    alt=""
                    onLoad={() => window.dispatchEvent(new Event("resize"))}
                  />
                  <video
                    className="scatter-card-preview"
                    src={m.video}
                    muted
                    loop
                    playsInline
                    autoPlay
                    aria-hidden="true"
                    onTimeUpdate={(e) => {
                      if (e.target.currentTime >= 12) e.target.currentTime = 0;
                    }}
                    onPlaying={(e) => e.target.classList.add("is-playing")}
                  />
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>
      <div className="am-play-cursor" ref={cursor}>
        <span ref={dot}>Play</span>
      </div>
      {active && <Player item={active} onClose={() => setActive(null)} />}
    </main>
  );
}
