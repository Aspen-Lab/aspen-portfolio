"use client";

import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { Pause, Play } from "lucide-react";
import Image from "next/image";
import { siTiktok, siYcombinator } from "simple-icons";
import styles from "./TrustBadges.module.css";

/* Where Aspen's work has been: one badge per company, each a raised
   plane with the company's own mark and its name at reading size (Aspen,
   2026-10-25: 「trust badge 做成正经的 UI 不要小字」). Marks are the
   official paths (simple-icons) or the logo files in /public/logos, all
   in one ink. */

function Si({ d }: { d: string }) {
  return (
    <svg viewBox="0 0 24 24" className={styles.mark} aria-hidden>
      <path d={d} />
    </svg>
  );
}

function MiraclePlus() {
  const h = [16, 13.5, 11, 8.5, 6.5, 6.5, 8.5, 11, 13.5, 16];
  return (
    <svg viewBox="0 0 32.9 16" className={styles.markWide} aria-hidden>
      {h.map((v, i) => (
        <rect key={i} x={i * 3.3} y={16 - v} width={2.2} height={v} />
      ))}
    </svg>
  );
}

function IfMark() {
  const id = useId();
  return (
    <svg viewBox="0 0 24 24" className={styles.mark} aria-hidden>
      <mask id={id}>
        <rect width="24" height="24" fill="white" />
        <g fill="black">
          <circle cx="7.7" cy="7" r="2" />
          <rect x="6.1" y="10.2" width="3.2" height="7.8" />
          <rect x="11.4" y="6" width="3.2" height="12" />
          <rect x="16" y="6" width="4" height="3.2" />
          <rect x="16" y="10.4" width="3.2" height="3.2" />
        </g>
      </mask>
      <rect width="24" height="24" mask={`url(#${id})`} />
    </svg>
  );
}

/* A logo file drawn in the badge's own colour: the file is the mask, the
   badge's text colour the fill, so it greys and lifts with the name. */
function Logo({ src, h, ratio }: { src: string; h: number; ratio: number }) {
  const mask = `url(${src})`;
  return <span aria-hidden className={styles.logo} style={{ height: h, width: Math.round(h * ratio), maskImage: mask, WebkitMaskImage: mask }} />;
}

const BADGES: { name: string; mark?: ReactNode; label?: string }[] = [
  { name: "TikTok", mark: <Si d={siTiktok.path} /> },
  { name: "Hyundai", mark: <Logo src="/logos/hyundai.svg" h={13} ratio={1000 / 128.62} />, label: "" },
  { name: "MiraclePlus", mark: <MiraclePlus /> },
  // NWSS emblem from CDC's National Wastewater Surveillance System logo:
  // https://commons.wikimedia.org/wiki/File:National_Wastewater_Surveillance_System_Logo.jpg
  { name: "NWSS Lab", mark: <Image src="/logos/nwss-mark.svg" width={24} height={24} alt="" className={styles.nwss} /> },
  // Mercor logo: https://thesvg.org/icon/mercor
  { name: "Mercor", mark: <Logo src="/logos/mercor.svg" h={20} ratio={777.6 / 792} /> },
  { name: "Y Combinator", mark: <Si d={siYcombinator.path} /> },
  { name: "iF Design Award", mark: <IfMark /> },
  { name: "Stanford Medicine", mark: <Logo src="/logos/stanford.svg" h={15} ratio={640 / 134.115} />, label: "Medicine" },
  { name: "Georgia Tech", mark: <Logo src="/logos/georgiatech.svg" h={18} ratio={152 / 132} /> },
];

// Keep the fewest pages that fit, then balance their item counts and widths.
// With only nine marks, trying the possible contiguous partitions is cheap.
function groupBadges(widths: number[], available: number, gap: number): number[][] {
  const greedy: number[][] = [];
  let row: number[] = [];
  let used = 0;
  widths.forEach((width, i) => {
    if (row.length && used + gap + width > available) {
      greedy.push(row);
      row = [];
      used = 0;
    }
    used += (row.length ? gap : 0) + width;
    row.push(i);
  });
  if (row.length) greedy.push(row);
  if (greedy.length <= 1) return greedy;

  let best = greedy;
  let bestCountSpread = Infinity;
  let bestWidthSpread = Infinity;
  const visit = (start: number, groups: number[][], groupWidths: number[]) => {
    const remainingGroups = greedy.length - groups.length;
    if (remainingGroups === 0) {
      if (start !== widths.length) return;
      const counts = groups.map((group) => group.length);
      const countSpread = Math.max(...counts) - Math.min(...counts);
      const widthSpread = Math.max(...groupWidths) - Math.min(...groupWidths);
      if (countSpread < bestCountSpread || (countSpread === bestCountSpread && widthSpread < bestWidthSpread)) {
        best = groups;
        bestCountSpread = countSpread;
        bestWidthSpread = widthSpread;
      }
      return;
    }
    let width = 0;
    // Leave at least one mark for every remaining page.
    for (let end = start; end <= widths.length - remainingGroups; end++) {
      width += (end > start ? gap : 0) + widths[end];
      if (end > start && width > available) break;
      const group = Array.from({ length: end - start + 1 }, (_, i) => start + i);
      visit(end + 1, [...groups, group], [...groupWidths, width]);
    }
  };
  visit(0, [], []);
  return best;
}

export function TrustBadges({ label }: { label: string }) {
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [fading, setFading] = useState(false);
  const [reduceMotion, setReduceMotion] = useState(false);
  const [groups, setGroups] = useState<number[][]>([]);
  const [active, setActive] = useState(0);
  const viewportRef = useRef<HTMLDivElement>(null);
  const measureRef = useRef<HTMLUListElement>(null);
  const cn = label === "合作与认可";

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => {
      setReduceMotion(media.matches);
      if (media.matches) setFading(false);
    };
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    const viewport = viewportRef.current;
    const measure = measureRef.current;
    if (!viewport || !measure) return;
    const update = () => {
      const width = viewport.clientWidth;
      if (!width) return;
      const gap = parseFloat(window.getComputedStyle(measure).columnGap) || 0;
      const widths = Array.from(measure.children, (item) => item.getBoundingClientRect().width);
      const next = groupBadges(widths, width, gap);
      setGroups((previous) => JSON.stringify(previous) === JSON.stringify(next) ? previous : next);
      setActive((previous) => Math.min(previous, next.length - 1));
    };
    const observer = new ResizeObserver(update);
    observer.observe(viewport);
    Array.from(measure.children).forEach((item) => observer.observe(item));
    update();
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (paused || hovered || reduceMotion || groups.length < 2) return;
    let transition: number | undefined;
    const timer = window.setInterval(() => {
      setFading(true);
      transition = window.setTimeout(() => {
        setActive((value) => (value + 1) % groups.length);
        setFading(false);
      }, 250);
    }, 5000);
    return () => {
      window.clearInterval(timer);
      window.clearTimeout(transition);
    };
  }, [groups.length, hovered, paused, reduceMotion]);

  const visible = reduceMotion || groups.length === 0 ? BADGES.map((_, i) => i) : groups[active] ?? groups[0];
  return (
    <div className={styles.rows} role="group" aria-label={label}>
      <ul className={styles.srOnly}>{BADGES.map((badge) => <li key={badge.name}>{badge.name}</li>)}</ul>
      <div className={styles.measureBox} aria-hidden>
        <ul ref={measureRef} className={styles.badges}>
          {BADGES.map((badge) => <li key={badge.name} className={styles.badge}>{badge.mark}{badge.label !== "" && <span>{badge.label ?? badge.name}</span>}</li>)}
        </ul>
      </div>
      <div ref={viewportRef} className={styles.viewport} onMouseEnter={() => { setHovered(true); setFading(false); }} onMouseLeave={() => setHovered(false)}>
        <ul key={reduceMotion ? "static" : active} className={styles.badges} data-ready={groups.length > 0 && !reduceMotion} data-fading={fading} aria-hidden>
          {visible.map((i) => {
            const badge = BADGES[i];
            return <li key={badge.name} className={styles.badge}>{badge.mark}{badge.label !== "" && <span>{badge.label ?? badge.name}</span>}</li>;
          })}
        </ul>
      </div>
      {!reduceMotion && groups.length > 1 && <button type="button" className={styles.pause} onClick={() => { setFading(false); setPaused((value) => !value); }} aria-label={paused ? (cn ? "播放标识轮播" : "Play logos") : (cn ? "暂停标识轮播" : "Pause logos")}>
        {paused ? <Play size={15} aria-hidden /> : <Pause size={15} aria-hidden />}
      </button>}
    </div>
  );
}
