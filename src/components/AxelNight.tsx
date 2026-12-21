import styles from "./AxelNight.module.css";

// ── The pixel grid every frame is drawn on (frame units; a column is 220) ──
const P = 2.5;
const S = 1.7;
const O = (P - S) / 2;

export const sq = (x: number, y: number, s = S, o = O) => `M${(x + o).toFixed(2)} ${(y + o).toFixed(2)}h${s}v${s}h-${s}z`;

/* The one skyline all four frames share, as heights from 0 to 1 at even
   steps across the frame: a peak on the left, a low saddle in the middle
   where a button can sit, the high peak on the right. */
const FAR = [0.36, 0.62, 0.9, 0.6, 0.42, 0.3, 0.38, 0.62, 0.86, 1, 0.7, 0.52, 0.64];
const NEAR = [0.58, 0.42, 0.66, 0.5, 0.34, 0.22, 0.3, 0.44, 0.36, 0.56, 0.4, 0.62, 0.46];

function height(peaks: number[], t: number) {
  const u = Math.min(Math.max(t, 0), 1) * (peaks.length - 1);
  const k = Math.min(Math.floor(u), peaks.length - 2);
  return peaks[k] + (peaks[k + 1] - peaks[k]) * (u - k);
}

/** A range as a staircase on the pixel grid, so the dot pattern fills it
    with whole pixels; the top rows of the high columns come back as snow. */
function range(x0: number, x1: number, base: number, amp: number, peaks: number[]) {
  const a = Math.floor(x0 / P);
  const b = Math.ceil(x1 / P);
  const yb = Math.ceil(base / P) * P;
  let body = `M${a * P} ${yb}`;
  let snow = "";
  for (let c = a; c < b; c++) {
    const h = height(peaks, ((c + 0.5) * P - x0) / (x1 - x0));
    const top = yb - Math.max(1, Math.round((h * amp) / P)) * P;
    body += `V${top}H${(c + 1) * P}`;
    if (h > 0.58) snow += `M${c * P} ${top}h${P}v${P * (h > 0.8 ? 2 : 1)}h-${P}z`;
  }
  return { body: `${body}V${yb}Z`, snow };
}

/** A crescent in pixels: the disc minus a disc nudged up and to the left. */
function crescent(cx: number, cy: number, r: number) {
  const kx = cx - r * 0.5;
  const ky = cy - r * 0.3;
  const kr = r * 0.8;
  let d = "";
  for (let gx = Math.floor((cx - r) / P); gx <= Math.ceil((cx + r) / P); gx++) {
    for (let gy = Math.floor((cy - r) / P); gy <= Math.ceil((cy + r) / P); gy++) {
      const x = (gx + 0.5) * P;
      const y = (gy + 0.5) * P;
      const lit = (x - cx) ** 2 + (y - cy) ** 2 <= r * r;
      const cut = (x - kx) ** 2 + (y - ky) ** 2 <= kr * kr;
      if (lit && !cut) d += sq(gx * P, gy * P);
    }
  }
  return d;
}

/** A pixel cloud: one long streak with a small mound on it. */
function cloud(x: number, y: number, w: number) {
  const row = (from: number, to: number, gy: number) => {
    let d = "";
    for (let gx = Math.round(from / P); gx < Math.round(to / P); gx++) d += sq(gx * P, gy * P);
    return d;
  };
  const gy = Math.round(y / P);
  return row(x, x + w, gy) + row(x + w * 0.18, x + w * 0.58, gy - 1) + row(x + w * 0.28, x + w * 0.46, gy - 2);
}

/* Seeded, so the server and the browser scatter the same stars. */
function seeded(seed: number) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

type Box = { x: number; y: number; w: number; h: number };

function stars(box: Box, top: number, seed: number) {
  const r = seeded(seed);
  const count = Math.round((box.w * (top - box.y)) / 520);
  let still = "";
  const blink: [number, number][] = [];
  for (let k = 0; k < count; k++) {
    const x = Math.floor((box.x + 3 + r() * (box.w - 6)) / P) * P;
    const y = Math.floor((box.y + 3 + r() * (top - box.y - 6)) / P) * P;
    if (k < 2) blink.push([x, y]);
    else still += sq(x, y, 1.1, 0.7);
  }
  return { still, blink };
}

/** The night: stars (two a little brighter), a cloud, the moon, two ranges
    of mountains. */
export function Night({
  id,
  box,
  moon,
  amp,
  seed,
  clouds = [],
}: {
  id: string;
  box: Box;
  moon: [number, number, number];
  amp: [number, number];
  seed: number;
  clouds?: [number, number, number][];
}) {
  const base = box.y + box.h;
  const far = range(box.x, box.x + box.w, base, amp[0], FAR);
  const near = range(box.x, box.x + box.w, base, amp[1], NEAR);
  const sky = stars(box, base - amp[0] - 4, seed);
  const px = `url(#${id}-px)`;
  return (
    <g clipPath={`url(#${id}-clip)`}>
      <path d={sky.still} className={styles.star} />
      {sky.blink.map(([x, y], k) => (
        <path key={k} d={sq(x, y, 1.4, 0.55)} className={styles.bright} />
      ))}
      {clouds.map(([x, y, w]) => (
        <path key={`${x}-${y}`} d={cloud(x, y, w)} className={styles.cloud} />
      ))}
      <path d={crescent(...moon)} className={styles.moon} />
      <path d={far.body} fill={px} className={styles.far} />
      <path d={far.snow} fill={px} className={styles.snow} />
      <path d={near.body} className={styles.ground} />
      <path d={near.body} fill={px} className={styles.near} />
      <path d={near.snow} fill={px} className={styles.snow} />
    </g>
  );
}

/** Per-frame defs: the pixel pattern (anchored to the frame's grid) and the clip. */
export function Defs({ id, clip }: { id: string; clip: Box & { r: number } }) {
  return (
    <defs>
      <pattern id={`${id}-px`} width={P} height={P} patternUnits="userSpaceOnUse">
        <rect x={O} y={O} width={S} height={S} className={styles.px} />
      </pattern>
      <clipPath id={`${id}-clip`}>
        <rect x={clip.x} y={clip.y} width={clip.w} height={clip.h} rx={clip.r} />
      </clipPath>
    </defs>
  );
}
