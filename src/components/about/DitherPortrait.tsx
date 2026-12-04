"use client";

import { useEffect, useRef, useState } from "react";
import { PORTRAIT_PALETTE, samplePixelPortrait } from "@/lib/pixelPortrait";

const CELL = 3;
const DEVELOP_MS = 1500;
/* The frame owns the size; the canvas is pinned inside it. A canvas laid out
   from its own pixel count would grow every time its pixels are reset to its
   size, so it never is: it fills its frame absolutely, and nothing is
   resampled unless the frame really changed or past a sane limit. */
const MAX_SIDE = 1600;

/** A restrained grayscale pixel portrait rendered from the original photo. */
export function DitherPortrait({ src, label, className }: { src: string; label: string; className?: string }) {
  const frameRef = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const host = frameRef.current;
    const el = canvas.current;
    if (!host || !el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const image = new Image();
    image.decoding = "async";

    let frame = 0;
    let developed = reduce;
    let tones: Uint8Array | null = null;
    let cols = 0;
    let rows = 0;
    let size = { w: 0, h: 0 };

    const sample = () => {
      const width = host.clientWidth;
      const height = host.clientHeight;
      if (!width || !height || !image.naturalWidth) return false;
      if (width > MAX_SIDE || height > MAX_SIDE) return false;
      if (tones && width === size.w && height === size.h) return true;
      size = { w: width, h: height };
      cols = Math.max(1, Math.ceil(width / CELL));
      rows = Math.max(1, Math.ceil(height / CELL));
      tones = samplePixelPortrait(image, cols, rows);
      if (!tones) return false;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      el.width = Math.round(width * dpr);
      el.height = Math.round(height * dpr);
      return true;
    };

    const paint = (progress: number) => {
      const ctx = el.getContext("2d");
      if (!ctx || !tones) return;
      const dpr = el.width / size.w;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, size.w, size.h);
      ctx.globalAlpha = progress;
      for (let y = 0; y < rows; y++) {
        for (let x = 0; x < cols; x++) {
          ctx.fillStyle = PORTRAIT_PALETTE[tones[y * cols + x]];
          ctx.fillRect(x * CELL, y * CELL, CELL, CELL);
        }
      }
      ctx.globalAlpha = 1;
    };

    const develop = () => {
      const start = performance.now();
      const tick = (now: number) => {
        const t = Math.min(1, (now - start) / DEVELOP_MS);
        paint(1 - Math.pow(1 - t, 3));
        if (t < 1) frame = requestAnimationFrame(tick);
        else developed = true;
      };
      frame = requestAnimationFrame(tick);
    };

    const view = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting || !tones) return;
      view.disconnect();
      if (developed) paint(1);
      else develop();
    }, { threshold: 0.25 });

    const resize = new ResizeObserver(() => {
      if (!sample()) return;
      if (developed) paint(1);
      else paint(0);
    });

    const onLoad = () => {
      if (!sample()) return;
      paint(developed ? 1 : 0);
      view.observe(host);
      resize.observe(host);
    };
    image.onload = onLoad;
    image.onerror = () => setFailed(true);
    image.src = src;
    if (image.complete && image.naturalWidth) onLoad();

    return () => {
      cancelAnimationFrame(frame);
      view.disconnect();
      resize.disconnect();
      image.onload = null;
      image.onerror = null;
    };
  }, [src]);

  return (
    <div ref={frameRef} role="img" aria-label={failed ? (label.startsWith("Aspen 的") ? "肖像暂不可用" : "Portrait unavailable") : label} className={className} style={{ position: "relative", overflow: "hidden", contain: "size layout paint" }}>
      <canvas ref={canvas} aria-hidden style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }} />
      {failed && <span style={{ position: "absolute", inset: 0, display: "grid", placeItems: "center", color: "var(--color-mute)" }}>{label.startsWith("Aspen 的") ? "肖像暂不可用" : "Portrait unavailable"}</span>}
    </div>
  );
}
