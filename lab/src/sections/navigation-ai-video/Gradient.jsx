"use client";
import { useEffect, useRef } from "react";
export default function Gradient() {
  const ref = useRef(null);
  useEffect(() => {
    const c = ref.current,
      gl = c.getContext("webgl", { alpha: true, antialias: false });
    if (!gl) return;
    let raf,
      alive = true;
    const p = gl.createProgram();
    const shaders = [
      [
        gl.VERTEX_SHADER,
        `attribute vec2 p;varying vec2 v;void main(){v=vec2(p.x*.5+.5,.5-p.y*.5);gl_Position=vec4(p,0.,1.);}`,
      ],
      [
        gl.FRAGMENT_SHADER,
        `precision mediump float;varying vec2 v;uniform sampler2D img;uniform float t;uniform float f;
vec3 palette(float x){vec3 a=vec3(.988,1.,.365),b=vec3(.816,1.,.424),c=vec3(.616,1.,.537),d=vec3(.569,.878,.984);return x<.6587?a:x<.7067?mix(a,b,(x-.6587)/.048):x<.7933?mix(b,c,(x-.7067)/.0866):x<.9231?mix(c,d,(x-.7933)/.1298):d;}
void main(){vec2 q=v+f*.05*vec2(sin(v.y*4.+t*.7),cos(v.x*3.-t*.6));q.x+=f*t*.02;q=1.-abs(1.-mod(q,2.));vec4 col=texture2D(img,q);vec3 rgb=mix(col.rgb*12.92,1.055*pow(col.rgb,vec3(1./2.4))-.055,step(.0031308,col.rgb));float l=clamp(dot(rgb,vec3(.2126,.7152,.0722))-f*.06*sin(t*.5),0.,1.);gl_FragColor=vec4(palette(l)*col.a,col.a);}`,
      ],
    ];
    for (const [type, src] of shaders) {
      const sh = gl.createShader(type);
      gl.shaderSource(sh, src);
      gl.compileShader(sh);
      gl.attachShader(p, sh);
    }
    gl.linkProgram(p);
    gl.useProgram(p);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]),
      gl.STATIC_DRAW,
    );
    let loc = gl.getAttribLocation(p, "p");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    const image = new Image();
    image.crossOrigin = "anonymous";
    image.src =
      "https://assets.21st.dev/42nd/studio/f48805fb9498e89855a9b273b7cc10a16aecc0f53186935f4b5271040549d3f2/assets/gradient.png";
    image.onload = () => {
      if (!alive) return;
      gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
      for (const key of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T])
        gl.texParameteri(gl.TEXTURE_2D, key, gl.CLAMP_TO_EDGE);
      for (const key of [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER])
        gl.texParameteri(gl.TEXTURE_2D, key, gl.LINEAR);
      gl.texImage2D(
        gl.TEXTURE_2D,
        0,
        gl.RGBA,
        gl.RGBA,
        gl.UNSIGNED_BYTE,
        image,
      );
      const start = performance.now(),
        reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
      function draw(now) {
        let seconds = (now - start) / 1000,
          flow = reduced ? 0 : Math.min(1, seconds / 2);
        gl.viewport(0, 0, 86, 48);
        gl.uniform1f(
          gl.getUniformLocation(p, "t"),
          reduced ? 0 : seconds * 2.6,
        );
        gl.uniform1f(
          gl.getUniformLocation(p, "f"),
          flow * flow * (3 - 2 * flow),
        );
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
        raf = requestAnimationFrame(draw);
      }
      raf = requestAnimationFrame(draw);
    };
    return () => {
      alive = false;
      cancelAnimationFrame(raf);
    };
  }, []);
  return (
    <span className="gradient">
      <canvas ref={ref} width="86" height="48" />
      <img
        src="https://assets.21st.dev/42nd/studio/f48805fb9498e89855a9b273b7cc10a16aecc0f53186935f4b5271040549d3f2/assets/forward.svg"
        alt=""
      />
    </span>
  );
}
