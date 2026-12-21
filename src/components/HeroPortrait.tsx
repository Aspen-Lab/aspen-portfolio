"use client";

import { useEffect, useRef } from "react";
import { preload } from "react-dom";
import { CELL_H, CELL_W, FACE_FONT, drawFace, drawField } from "./heroArtwork";
import styles from "./HeroPortrait.module.css";

const PORTRAIT = "/about/aspen-avatar.png";

// The eye line resolves first. Reuse each row of the finished texture.
function assemble(ctx: CanvasRenderingContext2D, face: HTMLCanvasElement, time: number) {
  const size = face.width;
  ctx.clearRect(0, 0, size, size);
  for (let top = 0; top < size; top += CELL_H) {
    const row = top / CELL_H;
    const delay = Math.abs(top / size - 0.34) * 460 + ((row * 37) % 101);
    const t = Math.max(0, Math.min(1, (time - delay) / 470));
    const offset = Math.sin(row * 13) * size * 0.16 * (1 - t) ** 3;
    ctx.globalAlpha = t;
    ctx.drawImage(face, 0, top, size, CELL_H, Math.round(offset), top, size, CELL_H);
  }
  ctx.globalAlpha = 1;
}

// Restore the previous patch, then move only glyphs close to the pointer.
// At rest there's no animation loop and no per-letter simulation.
function scatter(ctx: CanvasRenderingContext2D, face: HTMLCanvasElement) {
  const radius = Math.min(face.width * 0.09, CELL_W * 12);
  let restore = () => {};
  return (x: number, y: number, amount: number) => {
    restore();
    if (!amount) return;
    const left = Math.max(0, Math.floor((x - radius) / CELL_W) * CELL_W);
    const top = Math.max(0, Math.floor((y - radius) / CELL_H) * CELL_H);
    const right = Math.min(face.width, Math.ceil((x + radius) / CELL_W) * CELL_W);
    const bottom = Math.min(face.height, Math.ceil((y + radius) / CELL_H) * CELL_H);
    const w = right - left, h = bottom - top;
    if (w <= 0 || h <= 0) return;
    restore = () => {
      ctx.clearRect(left, top, w, h);
      ctx.drawImage(face, left, top, w, h, left, top, w, h);
    };
    ctx.clearRect(left, top, w, h);
    for (let j = top; j < bottom; j += CELL_H) {
      for (let i = left; i < right; i += CELL_W) {
        const dx = i + CELL_W / 2 - x, dy = j + CELL_H / 2 - y;
        // Let displacement taper to zero at the center as well as the rim.
        // Vary it per glyph, keeping the same pattern between frames.
        const falloff = Math.max(0, 1 - Math.hypot(dx, dy) / radius);
        const spread = ((i * 37 ^ j * 71) % 101) * 0.0055;
        const shift = falloff * falloff * amount * spread;
        ctx.drawImage(face, i, j, CELL_W, CELL_H,
          i + Math.round(dx * shift), j + Math.round(dy * shift), CELL_W, CELL_H);
      }
    }
  };
}

export function HeroPortrait({ label }: { label: string }) {
  preload(PORTRAIT, { as: "image" });
  const field = useRef<HTMLCanvasElement>(null);
  const portrait = useRef<HTMLDivElement>(null);
  const surface = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const background = field.current;
    const host = portrait.current;
    const canvas = surface.current;
    const ctx = canvas?.getContext("2d");
    if (!background || !host || !canvas || !ctx) return;

    const photo = new Image();
    photo.src = PORTRAIT;
    const family = getComputedStyle(host).fontFamily;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    let face: HTMLCanvasElement;
    let patch: ReturnType<typeof scatter>;
    let frame = 0, last = 0, start = 0;
    let x = 0, y = 0, tx = 0, ty = 0, amount = 0, target = 0;
    let visible = true, disposed = false;
    let scale = 1;

    const draw = (now: number) => {
      frame = 0;
      if (start && now - start < 880) {
        assemble(ctx, face, now - start);
        frame = requestAnimationFrame(draw);
        return;
      }
      if (start) {
        start = 0;
        ctx.clearRect(0, 0, face.width, face.height);
        ctx.drawImage(face, 0, 0);
      }
      const dt = Math.min(50, now - last);
      last = now;
      const follow = 1 - Math.exp(-dt / 32);
      x += (tx - x) * follow;
      y += (ty - y) * follow;
      amount += (target - amount) * (1 - Math.exp(-dt / 66));
      const moving = Math.abs(amount - target) > 0.005 || (target && Math.abs(tx - x) + Math.abs(ty - y) > 0.5);
      patch(x, y, moving ? amount : target);
      if (moving) frame = requestAnimationFrame(draw);
      else amount = target;
    };
    const move = (event: PointerEvent) => {
      if (!face || !visible || reduced.matches || event.pointerType === "touch") return;
      tx = event.offsetX * scale;
      ty = event.offsetY * scale;
      if (!amount) { x = tx; y = ty; }
      target = 1;
      if (!frame) frame = requestAnimationFrame(draw);
    };
    const leave = () => {
      target = 0;
      if (amount && !frame) frame = requestAnimationFrame(draw);
    };
    const settle = () => {
      cancelAnimationFrame(frame);
      frame = start = target = amount = 0;
      if (face) {
        ctx.clearRect(0, 0, face.width, face.height);
        ctx.drawImage(face, 0, 0);
      }
    };
    const resize = new ResizeObserver(() => {
      const width = host.clientWidth;
      if (!width) return;
      drawField(background, host, family);
      if (!photo.naturalWidth) return;
      // Step by full rows so resizing never splits a glyph or rebuilds
      // the portrait for every pixel of a window drag.
      const cols = Math.round(width / 12) * 4;
      scale = cols * CELL_W / width;
      if (face?.width === cols * CELL_W) return;
      const enter = !face && visible && !reduced.matches;
      face = drawFace(photo, cols, family);
      canvas.width = canvas.height = face.width;
      patch = scatter(ctx, face);
      if (enter) {
        start = performance.now();
        frame = requestAnimationFrame(draw);
      } else settle();
    });
    const view = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      host.toggleAttribute("data-paused", !visible);
      if (!visible) settle();
    });
    view.observe(host);
    reduced.addEventListener("change", settle);
    host.addEventListener("pointermove", move);
    host.addEventListener("pointerleave", leave);
    host.addEventListener("pointercancel", leave);
    window.addEventListener("blur", leave);
    Promise.allSettled([photo.decode(), document.fonts.load(`${FACE_FONT} ${family}`)]).then(() => {
      if (disposed) return;
      resize.observe(background);
      resize.observe(host);
    });
    return () => {
      disposed = true;
      cancelAnimationFrame(frame);
      resize.disconnect();
      view.disconnect();
      reduced.removeEventListener("change", settle);
      host.removeEventListener("pointermove", move);
      host.removeEventListener("pointerleave", leave);
      host.removeEventListener("pointercancel", leave);
      window.removeEventListener("blur", leave);
    };
  }, []);

  return (
    <>
      <div className={styles.field} aria-hidden="true"><canvas ref={field} /></div>
      <div ref={portrait} className={styles.portrait} role="img" aria-label={label}>
        <canvas ref={surface} />
      </div>
    </>
  );
}
