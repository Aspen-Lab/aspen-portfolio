"use client";

import { useEffect, useRef, useState } from "react";
import { animate, useReducedMotion } from "motion/react";
import { Icon } from "@/components/Icon";
import styles from "./AwardCards.module.css";

type AwardItem = { title: string; project: string; year: string };

// Each little sculpture is a stack of planar, opaque sections. Project the two
// axes of each section into its SVG matrix and paint rear to front.
type Vec = [number, number, number];
type Section = { center: Vec; u: Vec; v: Vec; path: string };
const { sin, cos, PI } = Math;
const square = "M-1 -1H1V1H-1Z";
const ring = "M1 0A1 1 0 1 1-1 0A1 1 0 1 1 1 0Z";
const frame = square + "M-.84 -.84H.84V.84H-.84Z";
const series = (n: number, shape: (t: number) => Section) =>
  Array.from({ length: n }, (_, i) => shape(i / (n - 1)));

const loop = (n: number, shape: (angle: number) => Section) =>
  Array.from({ length: n }, (_, i) => shape(i * 2 * PI / n));

function plate(z: number, size: number, angle: number, path: string): Section {
  const x = size * cos(angle);
  const y = size * sin(angle);
  return { center: [0, 0, z], u: [x, y, 0], v: [-y, x, 0], path };
}

const studies = [
  // Crystal
  series(27, t => plate((t - .5) * 140, 54 - 51 * Math.abs(t * 2 - 1), t * .34, square)),
  // Ribbed torus
  loop(52, a => {
    return { center: [52 * cos(a), 52 * sin(a), 0], u: [26 * cos(a), 26 * sin(a), 0], v: [0, 0, 26], path: ring };
  }),
  // Terraces
  series(10, t => plate((t - .5) * 78, 50 - 13 * t, .2 * t, square)),
  // Twisting open frames
  series(17, t => plate((t - .5) * 93, 39, t * PI / 2, frame)),
  // Pleated fan
  series(25, t => {
    const a = (t - .5) * 2.65;
    return { center: [0, 0, -44], u: [87 * sin(a), 0, 87 * cos(a)], v: [0, 38, 0], path: "M0 0L.89 -1L1 .9Z" };
  }),
  // Figure eight
  loop(84, a => {
    const turn = Math.atan2(64 * cos(2 * a), 64 * cos(a));
    return {
      center: [64 * sin(a), 32 * sin(2 * a), 27 * cos(a)],
      u: [16 * sin(turn), -16 * cos(turn), 0], v: [0, 0, 16], path: ring,
    };
  }),
];

const views = [
  [.48, .34, -.16], [.15, .69, -.65], [.62, .55, 0],
  [.14, .42, .72], [.3, .32, -.2], [0, 1.02, -.39],
];

function project(kind: number, progress: number) {
  const [yaw, pitch, tilt] = views[kind];
  const a = yaw + progress * .88;
  const b = pitch + progress * .24;
  const c = tilt - progress * .28;
  function rotate([x, y, z]: Vec) {
    const u = x * cos(a) - y * sin(a);
    const v = x * sin(a) + y * cos(a);
    const h = v * sin(b) - z * cos(b);
    return [u * cos(c) - h * sin(c), u * sin(c) + h * cos(c), v * cos(b) + z * sin(b)];
  }

  return studies[kind].map(({ center, u, v, path }, index) => {
    const [x, y, z] = rotate(center);
    const [ux, uy] = rotate(u);
    const [vx, vy] = rotate(v);
    const matrix = [ux, uy, vx, vy, x, y].map(n => Math.round(n * 1000) / 1000);
    return { index, path, z, transform: `matrix(${matrix.join(" ")})` };
  }).sort((a, b) => a.z - b.z);
}

function Sculpture({ kind, alternate }: { kind: number; alternate: boolean }) {
  const reduce = useReducedMotion();
  const [view, setView] = useState(0);
  const current = useRef(0);

  useEffect(() => {
    const target = alternate ? 1 : 0;
    if (current.current === target) return;
    const turn = animate(current.current, target, {
      duration: reduce ? 0 : .78,
      ease: [.22, .8, .22, 1],
      onUpdate: value => {
        current.current = value;
        setView(value);
      },
    });
    return () => turn.stop();
  }, [alternate, reduce]);

  return (
    <svg viewBox="-106 -88 212 176" className={styles.artwork} aria-hidden="true" focusable="false" fillRule="evenodd">
      {project(kind, view).map(({ index, path, transform, z }) => {
        const ink = Math.min(255, Math.round(190 + z * 1.2));
        const paper = Math.round(42 + z * .22);
        return <path key={index} d={path} transform={transform}
          fill={`rgb(${paper} ${paper} ${paper})`} stroke={`rgb(${ink} ${ink} ${ink})`}
          vectorEffect="non-scaling-stroke" />;
      })}
    </svg>
  );
}

function AwardCard({ item, index, cn }: { item: AwardItem; index: number; cn: boolean }) {
  const [alternate, setAlternate] = useState(false);
  const action = cn ? `旋转为 ${item.title} 创作的图形` : `Rotate the sculpture for ${item.title}`;

  return (
    <li className={styles.card}>
      <button type="button" className={styles.visual} aria-pressed={alternate}
        aria-label={action} title={action} onClick={() => setAlternate(value => !value)}>
        <Sculpture kind={index % studies.length} alternate={alternate} />
        <span className={styles.rotate}><Icon name="rotate-3d" size="compact" /></span>
      </button>
      <h3>{item.title}</h3>
      {(item.project || item.year) && (
        <div className={styles.meta}>
          {item.project && <span>{item.project}</span>}
          {item.year && <span className={styles.year}>{item.year}</span>}
        </div>
      )}
    </li>
  );
}

export function AwardCards({ cn, items }: { cn: boolean; items: ReadonlyArray<AwardItem> }) {
  return (
    <ul className={styles.grid} aria-label={cn ? "奖项与我为它们创作的抽象图形" : "Awards and my abstract studies"}>
      {items.map((item, index) => <AwardCard key={item.title} item={item} index={index} cn={cn} />)}
    </ul>
  );
}
