"use client";
import { useEffect, useRef, useState } from "react";
const customers = [
  {
    label: "MiniMii",
    x: 27,
    y: 4,
    w: 17,
    quote:
      "It sits on my desktop while I work and makes the whole thing feel less lonely.",
    name: "Nora,",
    role: "Research, Seedee",
  },
  {
    label: "Seedee app",
    x: 49,
    y: 28,
    w: 17,
    quote:
      "A calm place to keep the work, the crew and the evidence in one spot.",
    name: "Parker,",
    role: "Software, Seedee",
  },
  {
    label: "The lab",
    x: 21.5,
    y: 52,
    w: 17,
    quote:
      "Small, opinionated tools that feel like somebody actually made them for me.",
    name: "Ali,",
    role: "Media, Seedee",
  },
  {
    label: "Outfits",
    x: 61,
    y: 76,
    w: 17,
    quote:
      "Changing an outfit changes the whole mood of my day. Silly, and I love it.",
    name: "Mags,",
    role: "Design, Seedee",
  },
  {
    label: "Plugins",
    x: 30,
    y: 28,
    w: 17,
    quote:
      "I wrote one little plugin in an afternoon and now my character does it every morning.",
    name: "Theo,",
    role: "Software, Seedee",
  },
  {
    label: "Desktop",
    x: 40,
    y: 52,
    w: 18,
    quote:
      "It stays out of the way until I need a hand, then it is right there.",
    name: "Hunter,",
    role: "The lab",
  },
];
const ghosts = [
  [0, 4, 9.5],
  [11, 4, 14.5],
  [45.5, 4, 11],
  [58, 4, 21],
  [80.5, 4, 11],
  [93, 4, 7],
  [0, 28, 12],
  [13.5, 28, 15],
  [67.5, 28, 15.5],
  [84.5, 28, 15.5],
  [0, 52, 6],
  [7.5, 52, 12.5],
  [59.5, 52, 10.5],
  [71.5, 52, 18.5],
  [91.5, 52, 8.5],
  [0, 76, 16],
  [17.5, 76, 13.5],
  [32.5, 76, 10.5],
  [44.5, 76, 15],
  [79.5, 76, 12.5],
  [93.5, 76, 6.5],
];
const flowClock = { value: 0 };
function Gradient({ active, live }) {
  const canvas = useRef(null),
    running = useRef(live);
  running.current = live;
  useEffect(() => {
    const c = canvas.current,
      gl = c.getContext("webgl", { alpha: true, antialias: false });
    if (!gl) return;
    let raf,
      disposed = false,
      clock = flowClock.value,
      last = 0;
    const program = gl.createProgram();
    const shaders = [
      [
        gl.VERTEX_SHADER,
        `attribute vec2 p;varying vec2 uv;void main(){uv=vec2(p.x*.5+.5,.5-p.y*.5);gl_Position=vec4(p,0.,1.);}`,
      ],
      [
        gl.FRAGMENT_SHADER,
        `precision mediump float;varying vec2 uv;uniform sampler2D image;uniform float t;uniform float flow;
  vec3 ramp(float n){vec3 a=vec3(.988,1.,.365),b=vec3(.816,1.,.424),c=vec3(.616,1.,.537),d=vec3(.569,.878,.984);if(n<.6587)return a;if(n<.7067)return mix(a,b,(n-.6587)/.048);if(n<.7933)return mix(b,c,(n-.7067)/.0866);if(n<.9231)return mix(c,d,(n-.7933)/.1298);return d;}
  void main(){vec2 v=uv+flow*.05*vec2(sin(uv.y*4.+t*.7),cos(uv.x*3.-t*.6));v.x+=flow*t*.02;v=1.-abs(1.-mod(v,2.));vec4 col=texture2D(image,v);vec3 rgb=mix(col.rgb*12.92,1.055*pow(col.rgb,vec3(1./2.4))-.055,step(.0031308,col.rgb));float n=clamp(dot(rgb,vec3(.2126,.7152,.0722))-flow*.06*sin(t*.5),0.,1.);gl_FragColor=vec4(ramp(n)*col.a,col.a);}`,
      ],
    ];
    for (const [type, code] of shaders) {
      let s = gl.createShader(type);
      gl.shaderSource(s, code);
      gl.compileShader(s);
      gl.attachShader(program, s);
    }
    gl.linkProgram(program);
    gl.useProgram(program);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]),
      gl.STATIC_DRAW,
    );
    let p = gl.getAttribLocation(program, "p");
    gl.enableVertexAttribArray(p);
    gl.vertexAttribPointer(p, 2, gl.FLOAT, false, 0, 0);
    let im = new Image();
    im.crossOrigin = "anonymous";
    im.src =
      "https://assets.21st.dev/42nd/studio/2020694c956093731b5e6ab5d70f83249f0acdea4ed2a10336814a573a4d4c36/assets/gradient.webp";
    im.onload = () => {
      if (disposed) return;
      gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
      for (const key of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T])
        gl.texParameteri(gl.TEXTURE_2D, key, gl.CLAMP_TO_EDGE);
      for (const key of [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER])
        gl.texParameteri(gl.TEXTURE_2D, key, gl.LINEAR);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, im);
      const tick = (now) => {
        let dt = last ? Math.min(now - last, 50) : 0;
        last = now;
        if (running.current) clock += dt / 1000;
        flowClock.value = clock;
        c.width = Math.round(c.clientWidth * devicePixelRatio);
        c.height = Math.round(c.clientHeight * devicePixelRatio);
        gl.viewport(0, 0, c.width, c.height);
        gl.uniform1f(gl.getUniformLocation(program, "t"), clock * 2.6);
        let f = Math.min(1, clock / 2);
        gl.uniform1f(
          gl.getUniformLocation(program, "flow"),
          f * f * (3 - 2 * f),
        );
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
        raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    };
    return () => {
      disposed = true;
      cancelAnimationFrame(raf);
      gl.getExtension("WEBGL_lose_context")?.loseContext();
    };
  }, []);
  return (
    <canvas
      ref={canvas}
      className="gradient-canvas"
      style={{ opacity: active ? 1 : 0 }}
    />
  );
}
function Arrow({ back }) {
  return (
    <svg width="20" height="20" viewBox="0 0 16 16" fill="none">
      <path
        d={back ? "M12.5 8h-9m0 0 4-4m-4 4 4 4" : "M3.5 8h9m0 0L8.5 4m4 4-4 4"}
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
export default function App() {
  const [index, setIndex] = useState(0),
    [generation, setGeneration] = useState(0),
    [size, setSize] = useState({ w: 480, h: 400 }),
    [live, setLive] = useState(true),
    [reduced] = useState(
      () => matchMedia("(prefers-reduced-motion: reduce)").matches,
    );
  const visual = useRef(null),
    section = useRef(null),
    bar = useRef(null),
    paused = useRef(false),
    focus = useRef(false),
    onScreen = useRef(true),
    state = useRef({ i: 0, elapsed: -1300, rounds: 0, auto: !reduced }),
    swipe = useRef(null),
    initial = useRef(true);
  function choose(next) {
    const s = state.current;
    s.i = (next + 6) % 6;
    s.elapsed = -650;
    s.rounds = 0;
    initial.current = false;
    setIndex(s.i);
    setGeneration((g) => g + 1);
  }
  useEffect(() => {
    let r = new ResizeObserver(() =>
      setSize({
        w: visual.current.clientWidth,
        h: visual.current.clientHeight,
      }),
    );
    r.observe(visual.current);
    let io = new IntersectionObserver(
      ([e]) => {
        onScreen.current = e.isIntersecting;
        setLive(e.isIntersecting && !document.hidden);
      },
      { threshold: 0.4 },
    );
    io.observe(section.current);
    const vis = () => setLive(onScreen.current && !document.hidden);
    document.addEventListener("visibilitychange", vis);
    return () => {
      r.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", vis);
    };
  }, []);
  useEffect(() => {
    let id,
      last = 0;
    function tick(t) {
      let dt = last ? Math.min(50, t - last) : 0;
      last = t;
      let s = state.current;
      if (
        onScreen.current &&
        !document.hidden &&
        !paused.current &&
        !focus.current &&
        s.auto
      ) {
        s.elapsed += dt;
        if (s.elapsed >= 7000) {
          s.i = (s.i + 1) % 6;
          if (!s.i && ++s.rounds >= 2) s.auto = false;
          s.elapsed = -650;
          initial.current = false;
          setIndex(s.i);
          setGeneration((g) => g + 1);
        }
      }
      if (bar.current)
        bar.current.style.transform = `translateX(${(Math.max(0, s.elapsed) / 7000) * (bar.current.parentElement.offsetWidth - 2)}px)`;
      id = requestAnimationFrame(tick);
    }
    id = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(id);
  }, []);
  let item = customers[index],
    fw = size.w * 2,
    x = Math.round((fw * item.x) / 100),
    w = Math.round((fw * item.w) / 100),
    slide = Math.round(Math.min(0, Math.max(-size.w, size.w / 2 - x - w / 2))),
    cx = Math.round(x + w * 0.8 - 14),
    cy = Math.round((size.h * item.y) / 100 + size.h * 0.18 - 12.6);
  return (
    <main className="testimonial-app">
      <section
        className={"testimonial-section " + (reduced ? "reduced" : "")}
        ref={section}
        aria-label="Notes from the lab"
      >
        <div className="spotlight-inner">
          <div className="spotlight-visual" ref={visual}>
            <div
              className="spotlight-field"
              style={{ transform: `translateX(${slide}px)` }}
            >
              {ghosts.map(([x, y, w], i) => (
                <span
                  key={i}
                  className="spotlight-ghost"
                  style={{
                    left: x + "%",
                    top: y + "%",
                    width: w + "%",
                    "--enter-delay":
                      (y / 100) * 0.3 +
                      (Math.max(0, Math.min(size.w, (fw * x) / 100 + slide)) /
                        size.w) *
                        0.25 +
                      "s",
                  }}
                />
              ))}
              {customers.map((c, i) => (
                <div
                  key={i}
                  role="button"
                  aria-label={"Read " + c.label + " note"}
                  aria-pressed={index === i}
                  onClick={() => {
                    if (i !== index) choose(i);
                  }}
                  className={
                    "spotlight-clip " + (index === i ? "selected" : "")
                  }
                  style={{ left: c.x + "%", top: c.y + "%", width: c.w + "%" }}
                >
                  <div className="spotlight-glow">
                    {index === i && <Gradient active live={live && !reduced} />}
                  </div>
                  <span className="spotlight-label">{c.label}</span>
                  {index === i && (
                    <span
                      ref={bar}
                      key={generation}
                      className="spotlight-playhead"
                    />
                  )}
                </div>
              ))}
              <span
                className="spotlight-cursor"
                style={{ transform: `translateX(${cx}px)` }}
              >
                <span
                  className="cursor-rise"
                  style={{ transform: `translateY(${cy}px)` }}
                >
                  <span className={"cursor-idle " + (!live ? "paused" : "")}>
                    <img
                      key={generation}
                      src="https://assets.21st.dev/42nd/studio/2020694c956093731b5e6ab5d70f83249f0acdea4ed2a10336814a573a4d4c36/assets/cursor.svg"
                      alt=""
                    />
                  </span>
                </span>
              </span>
            </div>
          </div>
          <div
            className="spotlight-copy"
            onFocus={(e) => {
              focus.current = e.target.matches(":focus-visible");
            }}
            onBlur={(e) => {
              if (!e.currentTarget.contains(e.relatedTarget))
                focus.current = false;
            }}
          >
            <div className="spotlight-mark">
              <svg viewBox="0 0 38 36" fill="#d4d4d4">
                <path d="M18.9 22C7.5 24.5 1 17.6 1.7 7.1 12 5.8 19.5 11.9 18.9 22Z" />
                <path d="M20.4 18.9C18.1 8.6 24.9 1.4 36.3 1.5 37.4 12.3 31.2 19.3 20.4 18.9Z" />
                <path
                  d="M9 14q11 6 11.3 18.2M28 10q-9 7.9-8 20.5"
                  fill="none"
                  stroke="#d4d4d4"
                  stroke-width="3.5"
                  stroke-linecap="round"
                />
              </svg>
            </div>
            <div
              className="spotlight-stage"
              aria-live={generation ? "polite" : "off"}
              onPointerEnter={(e) => {
                if (e.pointerType === "mouse") paused.current = true;
              }}
              onPointerLeave={() => (paused.current = false)}
              onPointerDown={(e) => {
                if (e.pointerType !== "mouse")
                  swipe.current = { x: e.clientX, y: e.clientY };
              }}
              onPointerCancel={() => (swipe.current = null)}
              onPointerUp={(e) => {
                if (!swipe.current) return;
                let dx = e.clientX - swipe.current.x,
                  dy = e.clientY - swipe.current.y;
                swipe.current = null;
                if (Math.abs(dx) >= 40 && Math.abs(dx) > Math.abs(dy) * 1.5)
                  choose(index + (dx < 0 ? 1 : -1));
              }}
            >
              {customers.map((c, i) => (
                <div
                  className={
                    "spotlight-quote " + (index === i ? "visible" : "")
                  }
                  key={i === index ? i + "-" + generation : i}
                >
                  <blockquote>
                    {c.quote.split(" ").map((word, j) => (
                      <span
                        key={j}
                        style={{
                          "--delay":
                            0.1 +
                            j *
                              Math.min(0.04, 0.5 / c.quote.split(" ").length) +
                            "s",
                        }}
                      >
                        {word}{" "}
                      </span>
                    ))}
                  </blockquote>
                  <div className="spotlight-by">
                    <span className="spotlight-name">{c.name}</span>{" "}
                    <span className="spotlight-role">{c.role}</span>
                  </div>
                </div>
              ))}
            </div>
            <div className="spotlight-controls">
              <button
                onClick={() => choose(index - 1)}
                aria-label="Previous quote"
              >
                <Arrow back />
              </button>
              <button onClick={() => choose(index + 1)} aria-label="Next quote">
                <Arrow />
              </button>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
