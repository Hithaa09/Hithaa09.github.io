"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

/**
 * The original illustration, with a gentle sway through the hair.
 *
 * The drawing itself is never replaced: a WebGL shader samples the same image
 * and shifts it sideways by a small, smoothly changing amount. The shift grows
 * toward the hair tips and is masked off over the face and (mostly) the top. Without WebGL, or when the visitor prefers reduced
 * motion, the plain image is shown.
 */

const VERTEX = `
attribute vec2 p;
varying vec2 uv;
void main() {
  uv = vec2(p.x * 0.5 + 0.5, 0.5 - p.y * 0.5);
  gl_Position = vec4(p, 0.0, 1.0);
}`;

/** An ellipse in fractions of the illustration (0..1, origin top-left). */
export type Ellipse = { cx: number; cy: number; rx: number; ry: number };

export type SwayMask = {
  /** Area that must stay perfectly still (the face and jaw line). */
  face: Ellipse;
  /** Area that only moves a little (the filled top). */
  top: Ellipse;
};

const f = (n: number) => n.toFixed(3);

function buildFragment({ face, top }: SwayMask) {
  return `
precision mediump float;
uniform sampler2D tex;
uniform float t;
varying vec2 uv;

void main() {
  float x = uv.x;
  float y = uv.y;

  // More movement toward the tips, almost none at the roots.
  float h = smoothstep(0.12, 0.95, y);
  h = h * h;

  // No movement over the face...
  float face = smoothstep(0.80, 1.25, length((uv - vec2(${f(face.cx)}, ${f(face.cy)})) / vec2(${f(face.rx)}, ${f(face.ry)})));
  // ...and only a little over the filled top.
  float top = mix(0.15, 1.0, smoothstep(0.75, 1.25, length((uv - vec2(${f(top.cx)}, ${f(top.cy)})) / vec2(${f(top.rx)}, ${f(top.ry)}))));

  float mask = h * face * top;

  // Overall speed of the sway (lower = slower).
  float tt = t * 0.55;

  // Two slow waves travelling down the strands, plus a soft overall sway.
  float wave = 0.6 * sin(y * 9.0 + tt * 1.1 + x * 3.0) + 0.4 * sin(y * 17.0 - tt * 1.6 + x * 5.0);
  float sway = sin(tt * 0.6 + x * 2.0);
  float dx = 0.009 * mask * (0.75 * wave + 0.45 * sway);
  float dy = 0.002 * mask * sin(y * 11.0 + tt * 1.3 + x * 4.0);

  gl_FragColor = texture2D(tex, uv + vec2(dx, dy));
}`;
}

type Props = {
  src: string;
  alt: string;
  width: number;
  height: number;
  /** Where the sway must not reach; depends on the drawing. */
  mask: SwayMask;
  className?: string;
};

function compile(gl: WebGLRenderingContext, type: number, source: string) {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    console.warn("illustration shader:", gl.getShaderInfoLog(shader));
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

export default function AnimatedIllustration({ src, alt, width, height, mask, className = "" }: Props) {
  const imgRef = useRef<HTMLImageElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [animating, setAnimating] = useState(false);
  const maskRef = useRef(mask); // the shader is built once, on mount

  useEffect(() => {
    const img = imgRef.current;
    const canvas = canvasRef.current;
    if (!img || !canvas) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduced.matches) return;

    const gl = canvas.getContext("webgl", { antialias: false, alpha: false });
    if (!gl) return;

    const vs = compile(gl, gl.VERTEX_SHADER, VERTEX);
    const fs = compile(gl, gl.FRAGMENT_SHADER, buildFragment(maskRef.current));
    const program = gl.createProgram();
    if (!vs || !fs || !program) return;
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
    gl.useProgram(program);

    // One full-screen quad.
    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    const position = gl.getAttribLocation(program, "p");
    gl.enableVertexAttribArray(position);
    gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);

    const timeLocation = gl.getUniformLocation(program, "t");
    const texture = gl.createTexture();

    let frame = 0;
    let visible = true;
    let running = false;
    let disposed = false;
    const start = performance.now();

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.max(1, Math.round(canvas.clientWidth * dpr));
      const h = Math.max(1, Math.round(canvas.clientHeight * dpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
        gl.viewport(0, 0, w, h);
      }
    };

    const draw = (now: number) => {
      frame = 0;
      if (disposed || !visible) {
        running = false;
        return;
      }
      resize();
      gl.uniform1f(timeLocation, (now - start) / 1000);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      frame = requestAnimationFrame(draw);
    };

    const run = () => {
      if (running || disposed) return;
      running = true;
      frame = requestAnimationFrame(draw);
    };

    const upload = () => {
      if (disposed) return;
      gl.bindTexture(gl.TEXTURE_2D, texture);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, img);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      resize();
      gl.uniform1f(timeLocation, 0);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); // first frame is in place before the swap
      setAnimating(true);
      run();
    };

    if (img.complete && img.naturalWidth > 0) upload();
    else img.addEventListener("load", upload, { once: true });

    // Stop drawing while the illustration is off-screen.
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) run();
    });
    observer.observe(canvas);

    // Fall back to the still image if the visitor turns on reduced motion.
    const onReducedChange = () => {
      if (reduced.matches) {
        disposed = true;
        cancelAnimationFrame(frame);
        setAnimating(false);
      }
    };
    reduced.addEventListener("change", onReducedChange);

    return () => {
      disposed = true;
      cancelAnimationFrame(frame);
      observer.disconnect();
      img.removeEventListener("load", upload);
      reduced.removeEventListener("change", onReducedChange);
      gl.deleteTexture(texture);
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
    };
  }, []);

  return (
    <div className={`relative ${className}`}>
      <Image
        ref={imgRef}
        src={src}
        alt={alt}
        width={width}
        height={height}
        priority
        // Served as-is: the optimizer's lossy re-encode shifts the white background
        // slightly, and the multiply blend would then show a faint box on the page.
        unoptimized
        className={`block w-full h-auto select-none mix-blend-multiply ${animating ? "invisible" : ""}`}
      />
      {/* The sway is decorative; the image above carries the alt text. */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className={`absolute inset-0 w-full h-full select-none mix-blend-multiply ${animating ? "" : "invisible"}`}
      />
    </div>
  );
}
