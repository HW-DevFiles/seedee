"use client";

import { useEffect, useRef } from "react";
import {
  colors,
  fragmentShader,
  timeScale,
  uniforms,
  vertexShader,
} from "./mesh-drift-shader";

/** Compiles the shader and returns a draw function, or null without WebGL. */
function createRenderer(canvas: HTMLCanvasElement) {
  const gl = canvas.getContext("webgl", {
    alpha: false,
    antialias: false,
    depth: false,
  });
  if (!gl) return null;

  const program = gl.createProgram();
  for (const [type, source] of [
    [gl.VERTEX_SHADER, vertexShader],
    [gl.FRAGMENT_SHADER, fragmentShader],
  ] as const) {
    const shader = gl.createShader(type);
    if (!shader) return null;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
  gl.useProgram(program);

  // One oversized triangle covers the viewport without a diagonal seam.
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(
    gl.ARRAY_BUFFER,
    new Float32Array([-1, -1, 3, -1, -1, 3]),
    gl.STATIC_DRAW,
  );
  const position = gl.getAttribLocation(program, "position");
  gl.enableVertexAttribArray(position);
  gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);

  const palette = new Float32Array(8 * 3);
  palette.set(colors.flat());
  gl.uniform3fv(gl.getUniformLocation(program, "u_colors"), palette);
  for (const [name, value] of Object.entries(uniforms))
    gl.uniform4fv(gl.getUniformLocation(program, name), value);
  const scene = gl.getUniformLocation(program, "u_scene");

  return (seconds: number) => {
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.uniform4f(
      scene,
      canvas.width,
      canvas.height,
      seconds * timeScale,
      colors.length,
    );
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };
}

export function MeshDrift({ className }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    let draw = createRenderer(canvas);
    let frame = 0;
    let last = 0;
    let seconds = 0;
    let onScreen = true;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");

    function tick(now: number) {
      if (last) seconds += (now - last) / 1000;
      last = now;
      draw?.(seconds);
      frame = requestAnimationFrame(tick);
    }
    function update() {
      cancelAnimationFrame(frame);
      last = 0;
      if (!draw || !onScreen || document.hidden) return;
      if (reduced.matches) draw(seconds);
      else frame = requestAnimationFrame(tick);
    }
    function lose(event: Event) {
      event.preventDefault();
      draw = null;
      update();
    }
    function restore() {
      if (canvas) draw = createRenderer(canvas);
      update();
    }

    // Resizing clears the canvas, so redraw in the same frame to avoid a flash.
    const resize = new ResizeObserver(() => {
      const ratio = Math.min(devicePixelRatio, 2);
      canvas.width = Math.max(1, Math.round(canvas.clientWidth * ratio));
      canvas.height = Math.max(1, Math.round(canvas.clientHeight * ratio));
      draw?.(seconds);
    });
    const visibility = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting;
      update();
    });
    resize.observe(canvas);
    visibility.observe(canvas);
    canvas.addEventListener("webglcontextlost", lose);
    canvas.addEventListener("webglcontextrestored", restore);
    document.addEventListener("visibilitychange", update);
    reduced.addEventListener("change", update);

    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      visibility.disconnect();
      canvas.removeEventListener("webglcontextlost", lose);
      canvas.removeEventListener("webglcontextrestored", restore);
      document.removeEventListener("visibilitychange", update);
      reduced.removeEventListener("change", update);
    };
  }, []);

  return <canvas ref={ref} className={className} aria-hidden="true" />;
}
