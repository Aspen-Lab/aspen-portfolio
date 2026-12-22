import Image from "next/image";
import s from "./SideCover.module.css";

// Contours recede toward the horizon below the archive's original masthead.
const contours = Array.from({ length: 30 }, (_, i) => {
  const depth = i / 29;
  const y = Math.round(150 + 124 * depth ** 1.7);
  const peak = Math.round(64 * Math.sin(depth * 4.2 + .8));
  return `M-12 ${y - peak}
    C48 ${y - peak + i} 70 ${y + peak} 143 ${y + peak / 2}
    S220 ${y - peak / 4} 280 ${y + 6}
    S330 ${y + 20 - peak} 412 ${y - 52 + i}`;
}).join("");

export function Archive({ src, sizes }: { src: string; sizes: string }) {
  return (
    <div className={s.archive}>
      <Image src={src} sizes={sizes} alt="" fill className={s.wordmark} />
      <svg className={s.hud} viewBox="0 0 400 250" stroke="white" fill="none">
        <g className={s.terrain}>
          <path d={contours} strokeWidth=".75" opacity=".56" />
        </g>
        <path d="M22 39V23H38M362 23h16v16M22 211v16h16M362 227h16v-16" strokeWidth="1.6" />
        <path d="M26 70h10m-5-5v10M364 70h10m-5-5v10M196 126h8m-4-4v8" />
        <path className={s.detail} d="M101 29h198" strokeWidth="4" strokeDasharray="1 6" opacity=".65" />
        <path d="M101 27h198" strokeWidth="8" strokeDasharray="1 48" />
        <path d="M196 35h9l-4.5 6z" stroke="none" fill="white" />
      </svg>
    </div>
  );
}
