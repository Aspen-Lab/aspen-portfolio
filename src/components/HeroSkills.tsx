"use client";

import { useEffect, useRef, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { getPathname } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { BrandPreview, CodePreview, FlightPreview } from "./SkillPreviews";
import { Icon } from "./Icon";
import { beat, createMorph, type Skill } from "./heroMorph";
import { CELL_H, CELL_W, GLYPH_FONT, glyphStrip } from "./heroArtwork";
import styles from "./HeroSkills.module.css";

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

const skills = [
  { key: "product", Preview: FlightPreview, chapter: "s-02" },
  { key: "frontend", Preview: CodePreview, chapter: "s-01" },
  { key: "brand", Preview: BrandPreview, chapter: "s-03" },
] as const;
const cycle = skills.map(skill => skill.key);
const initialSkill = skills[0].key;

export function HeroSkills({ onPlaybackChange }: { onPlaybackChange: (playing: boolean) => void }) {
  const t = useTranslations("Hero");
  const locale = useLocale() as Locale;
  const axel = getPathname({ locale, href: "/work/axel" });
  const [scene, setScene] = useState<Skill>(initialSkill);
  const [ready, setReady] = useState<Skill | null>(initialSkill);
  const [focused, setFocused] = useState<Skill | null>(null);
  const [hovered, setHovered] = useState<Skill | null>(null);
  const preview = focused ?? hovered;
  const active = preview ?? scene;
  const visibleSkill = ready === active ? active : null;
  const skillsHost = useRef<HTMLDivElement>(null);
  const surface = useRef<HTMLCanvasElement>(null);
  const changeScene = useRef<(next: Skill, preview: boolean) => void>(null);
  const [paused, setPaused] = useState(false);
  const [canAnimate, setCanAnimate] = useState(false);

  useEffect(() => {
    onPlaybackChange(canAnimate && !paused);
  }, [canAnimate, paused, onPlaybackChange]);

  useEffect(() => {
    if (paused || preview || !canAnimate) return;
    const { turn, hold } = beat(scene);
    const timer = window.setTimeout(() => {
      setScene(current => cycle[(cycle.indexOf(current) + 1) % cycle.length]);
    }, turn + hold);
    return () => window.clearTimeout(timer);
  }, [paused, preview, canAnimate, scene]);

  useEffect(() => {
    const host = skillsHost.current;
    const canvas = surface.current;
    const ctx = canvas?.getContext("2d");
    if (!host || !canvas || !ctx) return;

    const family = getComputedStyle(host).fontFamily;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    let morph: ReturnType<typeof createMorph> | undefined;
    let patch: ReturnType<typeof scatter>;
    let frame = 0, last = 0, start = 0;
    let x = 0, y = 0, tx = 0, ty = 0, amount = 0, target = 0;
    let visible = true, disposed = false;
    let scale = 1;
    let selected: Skill = initialSkill;
    let previewingSkill = false;
    let duration = 0;
    let revealAt = 0;
    const texture = document.createElement("canvas");

    // Cache the resolved pose for the local scatter effect. No full-frame
    // draws are needed again until the next transition.
    const settle = () => {
      cancelAnimationFrame(frame);
      frame = start = target = amount = 0;
      if (!morph) return;
      morph.render(ctx, 1);
      setReady(selected);
      const copy = texture.getContext("2d")!;
      copy.clearRect(0, 0, texture.width, texture.height);
      copy.drawImage(canvas, 0, 0);
      patch = scatter(ctx, texture);
    };
    const draw = (now: number) => {
      frame = 0;
      if (!morph) return;
      if (start) {
        const elapsed = Math.max(0, now - start);
        if (elapsed >= duration) return settle();
        morph.render(ctx, elapsed / duration);
        // Bring in fine type as the last wave lands on the character grid.
        if (revealAt && now >= revealAt) {
          revealAt = 0;
          setReady(selected);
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
      revealAt = start + ms * 0.8;
      if (!frame) frame = requestAnimationFrame(draw);
    };
    changeScene.current = (next, preview) => {
      const interactive = preview || previewingSkill;
      previewingSkill = preview;
      if (selected === next) return;
      setReady(null);
      selected = next;
      if (!morph) return;
      morph.begin(selected);
      if (visible && !reduced.matches && !document.hidden) animate(interactive ? 1050 : beat(selected).turn);
      else settle();
    };
    const move = (event: PointerEvent) => {
      if (!morph || start || !visible || reduced.matches || event.pointerType === "touch" || event.target !== host) return;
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
    let strip: HTMLCanvasElement;
    const resize = new ResizeObserver(() => {
      const width = host.clientWidth;
      if (!width) return;
      // Full rows only. Resizing within a tile doesn't invalidate the poses.
      const tile = parseFloat(getComputedStyle(host).getPropertyValue("--glyph-tile"));
      const cols = Math.round(width / tile) * 4;
      scale = cols * CELL_W / width;
      const size = cols * CELL_W;
      if (!size || (morph && texture.width === size)) return;
      morph = createMorph(strip, cols, selected);
      canvas.width = canvas.height = size;
      texture.width = texture.height = size;
      settle();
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
    document.fonts.load(`${GLYPH_FONT} ${family}`).catch(() => []).then(() => {
      if (disposed) return;
      strip = glyphStrip(family);
      resize.observe(host);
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
    <div ref={skillsHost} className={styles.skills}>
      <div role="img" aria-label={t(`skills.${active}.detail`)}>
        <canvas ref={surface} />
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
