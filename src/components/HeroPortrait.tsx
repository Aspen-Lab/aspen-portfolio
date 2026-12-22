"use client";

import { useEffect, useRef, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { getPathname } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { BrandPreview, CodePreview, FlightPreview } from "./SkillPreviews";
import { Icon } from "./Icon";
import { beat, createMorph, type Scene } from "./heroMorph";
import { preload } from "react-dom";
import { CELL_H, CELL_W, FACE_FONT, drawFace } from "./heroArtwork";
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
function scatter(ctx: CanvasRenderingContext2D, texture: HTMLCanvasElement) {
  const radius = Math.min(texture.width * 0.09, CELL_W * 12);
  let restore = () => {};
  return (x: number, y: number, amount: number) => {
    restore();
    if (!amount) return;
    const left = Math.max(0, Math.floor((x - radius) / CELL_W) * CELL_W);
    const top = Math.max(0, Math.floor((y - radius) / CELL_H) * CELL_H);
    const right = Math.min(texture.width, Math.ceil((x + radius) / CELL_W) * CELL_W);
    const bottom = Math.min(texture.height, Math.ceil((y + radius) / CELL_H) * CELL_H);
    const w = right - left, h = bottom - top;
    if (w <= 0 || h <= 0) return;
    restore = () => {
      ctx.clearRect(left, top, w, h);
      ctx.drawImage(texture, left, top, w, h, left, top, w, h);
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
        ctx.drawImage(texture, i, j, CELL_W, CELL_H,
          i + Math.round(dx * shift), j + Math.round(dy * shift), CELL_W, CELL_H);
      }
    }
  };
}

// The tangents share the portrait's coordinate system so each anchor stays on
// its curve at every screen size. Only the lower sweep passes over the face.
function PortraitCurve() {
  const sweep = "M-52 408C-52 456 -17 471 114 445.5C245 420 422 296 480.5 191.5C539 87 499 40 404 52";
  return (
    <svg className={styles.curve} viewBox="0 0 480 480" fill="none" aria-hidden="true">
      <g className={styles.guides}>
        <path d="M-17 471 245 420M422 296 539 87" />
        <circle cx="-17" cy="471" r="3" />
        <circle cx="245" cy="420" r="3" />
        <circle cx="422" cy="296" r="3" />
        <circle cx="539" cy="87" r="3" />
      </g>
      {/* A hairline of paper separates the curve from the lightest glyphs. */}
      <path className={styles.sweep} pathLength="1" d={sweep} />
      <path className={styles.sweep} pathLength="1" d={sweep} />
      <path className={styles.tail}
        d="M-52 408C-52 360 -25 316 21 266M404 52Q378 55 337 70" />
      <g className={styles.anchors}>
        <rect x="-56" y="404" width="8" height="8" />
        <rect x="110" y="441.5" width="8" height="8" />
        <rect x="476.5" y="187.5" width="8" height="8" />
        <rect x="400" y="48" width="8" height="8" />
      </g>
    </svg>
  );
}

const skills = [
  { key: "product", Preview: FlightPreview, chapter: "s-02" },
  { key: "frontend", Preview: CodePreview, chapter: "s-01" },
  { key: "brand", Preview: BrandPreview, chapter: "s-03" },
] as const;
const cycle: Scene[] = [null, ...skills.map(skill => skill.key)];

export function HeroPortrait({ onPlaybackChange }: { onPlaybackChange: (playing: boolean) => void }) {
  preload(PORTRAIT, { as: "image" });
  const t = useTranslations("Hero");
  const locale = useLocale() as Locale;
  const axel = getPathname({ locale, href: "/work/axel" });
  const [scene, setScene] = useState<Scene>(null);
  const [ready, setReady] = useState<Scene>(null);
  const [focused, setFocused] = useState<Scene>(null);
  const [hovered, setHovered] = useState<Scene>(null);
  const preview = focused ?? hovered;
  const active = preview ?? scene;
  const visibleSkill = ready === active ? active : null;
  const portrait = useRef<HTMLDivElement>(null);
  const surface = useRef<HTMLCanvasElement>(null);
  const changeScene = useRef<(next: Scene, preview: boolean) => void>(null);
  const firstPass = useRef(true);
  const [paused, setPaused] = useState(false);
  const [canAnimate, setCanAnimate] = useState(false);

  useEffect(() => {
    onPlaybackChange(canAnimate && !paused);
  }, [canAnimate, paused, onPlaybackChange]);

  useEffect(() => {
    if (paused || preview || !canAnimate) return;
    const { turn, hold } = beat(scene);
    const timer = window.setTimeout(() => {
      firstPass.current = false;
      setScene(current => cycle[(cycle.indexOf(current) + 1) % cycle.length]);
    }, firstPass.current ? 3600 : turn + hold);
    return () => window.clearTimeout(timer);
  }, [paused, preview, canAnimate, scene]);

  useEffect(() => {
    const host = portrait.current;
    const canvas = surface.current;
    const ctx = canvas?.getContext("2d");
    if (!host || !canvas || !ctx) return;

    const photo = new Image();
    photo.src = PORTRAIT;
    const family = getComputedStyle(host).fontFamily;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    let face: HTMLCanvasElement;
    let morph: ReturnType<typeof createMorph>;
    let patch: ReturnType<typeof scatter>;
    let frame = 0, last = 0, start = 0;
    let x = 0, y = 0, tx = 0, ty = 0, amount = 0, target = 0;
    let visible = true, disposed = false;
    let scale = 1;
    let selected: Scene = null;
    let entering = false, previewingSkill = false;
    let duration = 0;
    let revealAt = 0;
    const texture = document.createElement("canvas");

    // Cache the resolved pose for the local scatter effect. No full-frame
    // draws are needed again until the next transition.
    const settle = () => {
      cancelAnimationFrame(frame);
      frame = start = target = amount = 0;
      entering = false;
      if (!face) return;
      if (selected) {
        morph.render(ctx, 1);
        setReady(selected);
        const copy = texture.getContext("2d")!;
        copy.clearRect(0, 0, face.width, face.height);
        copy.drawImage(canvas, 0, 0);
        patch = scatter(ctx, texture);
      } else {
        morph.reset();
        ctx.clearRect(0, 0, face.width, face.height);
        ctx.drawImage(face, 0, 0);
        patch = scatter(ctx, face);
      }
    };
    const draw = (now: number) => {
      frame = 0;
      if (start) {
        const elapsed = Math.max(0, now - start);
        if (elapsed >= duration) return settle();
        if (entering) assemble(ctx, face, elapsed);
        else {
          morph.render(ctx, elapsed / duration);
          // Bring in fine type as the last wave lands on the character grid.
          if (revealAt && now >= revealAt) {
            revealAt = 0;
            setReady(selected);
          }
        }
        frame = requestAnimationFrame(draw);
        return;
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
    const animate = (ms: number) => {
      duration = ms;
      start = performance.now();
      revealAt = selected ? start + ms * 0.8 : 0;
      if (!frame) frame = requestAnimationFrame(draw);
    };
    changeScene.current = (next, preview) => {
      const interactive = preview || previewingSkill;
      previewingSkill = preview;
      if (selected === next) return;
      setReady(null);
      selected = next;
      if (!face) return;
      entering = false;
      morph.begin(selected);
      if (visible && !reduced.matches && !document.hidden) animate(interactive ? 1050 : beat(selected).turn);
      else settle();
    };
    const move = (event: PointerEvent) => {
      if (!face || start || !visible || reduced.matches || event.pointerType === "touch" || event.target !== host) return;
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
    const resize = new ResizeObserver(() => {
      const width = host.clientWidth;
      if (!width || !photo.naturalWidth) return;
      // Full rows only. Resizing within a tile doesn't invalidate the poses.
      const tile = parseFloat(getComputedStyle(host).getPropertyValue("--glyph-tile"));
      const cols = Math.round(width / tile) * 4;
      scale = cols * CELL_W / width;
      if (face?.width === cols * CELL_W) return;
      entering = !face && !selected && visible && !reduced.matches && !document.hidden;
      const artwork = drawFace(photo, cols, family);
      face = artwork.canvas;
      morph = createMorph(artwork.strip, artwork.points, cols);
      if (selected) morph.begin(selected);
      canvas.width = canvas.height = face.width;
      texture.width = texture.height = face.width;
      if (entering) animate(880);
      else settle();
    });
    const updateVisibility = () => {
      const enabled = visible && !document.hidden && !reduced.matches;
      setCanAnimate(enabled);
      if (!enabled) settle();
    };
    const view = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      updateVisibility();
    });
    view.observe(host);
    reduced.addEventListener("change", updateVisibility);
    document.addEventListener("visibilitychange", updateVisibility);
    host.addEventListener("pointermove", move);
    host.addEventListener("pointerleave", leave);
    host.addEventListener("pointercancel", leave);
    window.addEventListener("blur", leave);
    Promise.allSettled([photo.decode(), document.fonts.load(`${FACE_FONT} ${family}`)]).then(() => {
      if (!disposed) resize.observe(host);
    });
    return () => {
      disposed = true;
      changeScene.current = null;
      cancelAnimationFrame(frame);
      resize.disconnect();
      view.disconnect();
      reduced.removeEventListener("change", updateVisibility);
      document.removeEventListener("visibilitychange", updateVisibility);
      host.removeEventListener("pointermove", move);
      host.removeEventListener("pointerleave", leave);
      host.removeEventListener("pointercancel", leave);
      window.removeEventListener("blur", leave);
    };
  }, []);

  useEffect(() => { changeScene.current?.(active, !!preview); }, [active, preview]);

  return (
    <div
      ref={portrait}
      className={styles.portrait}
      data-shape={active ?? undefined}
      data-paused={paused || !canAnimate || undefined}
    >
      <div role="img" aria-label={active ? t(`skills.${active}.detail`) : t("portrait")}>
        <canvas ref={surface} />
        <PortraitCurve />
        {skills.map(({ key, Preview }) => (
          <svg key={key} className={styles.ink} data-visible={visibleSkill === key || undefined}
            viewBox="0 -48 208 208" fill="none" aria-hidden="true" focusable="false">
            <Preview />
          </svg>
        ))}
      </div>
      <div className={styles.captions}>
        {/* Native anchors keep chapter hashes intact on back navigation. */}
        {skills.map(({ key, chapter }) => (
          <a key={key} href={`${axel}#${chapter}`}
            className={`text-action ${styles.caption}`}
            data-visible={visibleSkill === key || undefined}
            aria-label={`${t(`skills.${key}.title`)} · ${t(`skills.${key}.detail`)}`}
            onPointerEnter={event => { if (event.pointerType !== "touch") setHovered(key); }}
            onPointerLeave={() => setHovered(null)}
            onPointerCancel={() => setHovered(null)}
            onFocus={event => {
              if (event.currentTarget.matches(":focus-visible")) setFocused(key);
            }}
            onBlur={() => setFocused(null)}
          >
            <span>#{t.rich(`skills.${key}.tag`, {
              wide: text => <span className={styles.wide}>{text}</span>,
            })}</span>
            <Icon name="arrow-up-right" size="compact" />
          </a>
        ))}
      </div>
      <button
        type="button"
        aria-label={t(paused ? "play" : "pause")}
        className={styles.pause}
        onClick={() => setPaused(value => !value)}
      >
        <Icon name={paused ? "play" : "pause"} size="compact" />
      </button>
    </div>
  );
}
