import { CELL_H, CELL_W, GLYPHS, type Glyph } from "./heroArtwork";

export type Skill = "product" | "frontend" | "brand";
export type Scene = Skill | null;

// The pauses between gestures are intentionally unequal. Give the portrait
// a longer rest and let the three brand cards travel further than the code.
const beats = {
  portrait: { turn: 1920, hold: 4500, tilt: -0.54, radius: 0.84, twist: -0.16, lobes: 2 },
  product: { turn: 1760, hold: 1950, tilt: -0.46, radius: 0.82, twist: 0, lobes: 1 },
  frontend: { turn: 1450, hold: 2100, tilt: -0.18, radius: 0.79, twist: 0.44, lobes: 2 },
  brand: { turn: 1680, hold: 1850, tilt: -0.76, radius: 0.74, twist: 0.28, lobes: 3 },
};

export const beat = (scene: Scene) => beats[scene ?? "portrait"];

// The characters and the vector lettering share a 208-unit square centered
// on (104, 56). Each panel has a front plane and a shallow extruded edge.
export const panels = {
  ticket: { x: 37, y: 23, w: 134, h: 66, r: 10 },
  editor: { x: 30.5, y: 13.5, w: 147, h: 85, r: 10 },
  poster: { x: 25, y: 18, w: 66, h: 81, r: 8, angle: -12 },
  mail: { x: 117, y: 18, w: 66, h: 81, r: 8, angle: 12 },
  logo: { x: 64, y: 12, w: 80, h: 88, r: 9 },
};

type Panel = typeof panels.ticket & { angle?: number };
function sheet(panel: Panel, z: number) {
  const { x, y, w, h, r, angle = 0 } = panel;
  const cos = Math.cos(angle * Math.PI / 180), sin = Math.sin(angle * Math.PI / 180);
  function distance(u: number, v: number) {
    const dx = u - x - w / 2, dy = v - y - h / 2;
    const a = Math.abs(dx * cos + dy * sin) - w / 2 + r;
    const b = Math.abs(dy * cos - dx * sin) - h / 2 + r;
    return Math.hypot(Math.max(a, 0), Math.max(b, 0)) + Math.min(0, Math.max(a, b)) - r;
  }
  return { panel, z, distance };
}

// Front to back, so hidden glyphs never bleed through the center card.
const models = {
  product: [sheet(panels.ticket, 0.18)],
  frontend: [sheet(panels.editor, 0.12)],
  brand: [sheet(panels.logo, 0.37), sheet(panels.poster, -0.25), sheet(panels.mail, -0.25)],
};

function sculpt(skill: Skill, cols: number) {
  const rows = cols * CELL_W / CELL_H;
  const points: Glyph[] = [];
  const halfWidth = 104 / cols;
  const halfHeight = 104 / rows;
  for (let j = 0; j < rows; j++) {
    const y = (2 * j + 1) / rows - 1;
    const v = y * 104 + 56;
    for (let i = 0; i < cols; i++) {
      const x = (2 * i + 1) / cols - 1;
      const u = x * 104 + 104;
      for (const { panel, distance, z } of models[skill]) {
        // If an edge lands exactly between two cells, prefer the inner one.
        const d = distance(u, v) + 1e-6;
        // A glyph is taller than it is wide. Sample one row on horizontal
        // rails and one column on the sides, including at narrow sizes.
        const side = !panel.angle && v > panel.y + panel.r && v < panel.y + panel.h - panel.r;
        const rim = side ? halfWidth : halfHeight;
        // A single line of bright type along the lip, darker characters
        // around the side, and a quiet dot matrix below the UI lettering.
        if (d >= rim) {
          if (distance(u - 2.5, v - 4) > rim) continue;
          points.push({ x, y, z: z - 0.14, tone: z < 0 ? 0.24 : 0.38 });
        } else {
          let tone = z < 0 ? 0.14 : 0.08;
          if (d >= -rim) tone = z < 0 ? 0.49 : 0.78;
          else if (panel === panels.editor && v < 34.5) tone = 0.24;
          points.push({ x, y, z, tone });
        }
        break;
      }
    }
  }
  return points;
}

function ease(t: number) {
  if (t <= 0) return 0;
  if (t >= 1) return 1;
  return t * t * (3 - 2 * t);
}

function byAngle(points: Glyph[]) {
  return points.sort((a, b) => Math.atan2(a.y, a.x) - Math.atan2(b.y, b.x));
}

// Match in polar order so adjacent glyphs sweep together. Surplus glyphs
// dissolve along the same paths as their neighbours on sparser models.
function spread(points: Glyph[], length: number) {
  if (points.length === length) return points;
  let previous = -1;
  return Array.from({ length }, (_, i) => {
    const index = Math.floor(i * points.length / length);
    const point = points[index];
    if (index === previous) return { ...point, tone: 0 };
    previous = index;
    return point;
  });
}

export function createMorph(strip: HTMLCanvasElement, portrait: Glyph[], cols: number) {
  byAngle(portrait);
  const poses = new Map<Skill, Glyph[]>();
  type Particle = Glyph & { orbit?: number };
  let current: Particle[] = portrait;
  let from: Particle[] = portrait;
  let to = portrait;
  const half = cols * CELL_W / 2;

  let path = beat(null);
  let tiltX = 1, tiltY = 0;

  function begin(scene: Scene) {
    path = beat(scene);
    tiltX = Math.cos(path.tilt);
    tiltY = Math.sin(path.tilt);
    let pose = portrait;
    if (scene) {
      pose = poses.get(scene) ?? byAngle(sculpt(scene, cols));
      poses.set(scene, pose);
    }
    // Start from the last projected frame, including on rapid pointer changes.
    const count = Math.max(current.length, pose.length);
    from = spread(current, count);
    to = spread(pose, count);
    current = from.map(point => ({ ...point }));
  }

  // A travelling wave lifts the glyphs onto a tilted, three-strand orbit.
  // Its near side passes in front of the subject and its far side recedes.
  // The letters on either side of the wave remain anchored to their poses.
  function project(i: number, progress: number) {
    const a = from[i], b = to[i], point = current[i];
    const seed = (i * 137 % 503) / 503;
    const phase = i / current.length * 2 * Math.PI;
    const delay = 0.11 * (1 + Math.sin(phase + path.tilt)) + 0.06 * seed;
    const t = Math.min(1, Math.max(0, (progress - delay) / 0.72));
    const lift = ease(t / 0.49), land = ease((t - 0.37) / 0.63);
    const orbit = lift - land;
    const theta = phase - Math.PI + (t - 0.42) * 3.5 + seed * 0.25;
    const lane = (i % 3) - 1;
    const radius = path.radius + 0.072 * lane + (seed - 0.5) * 0.065;
    const u = Math.cos(theta) * radius, v = Math.sin(theta) * radius;
    // A second harmonic folds the ribbon into a loop for code. A third
    // fans out the characters before they form the three brand cards.
    const bend = Math.sin(theta * path.lobes);
    const height = (0.42 - Math.abs(path.twist) * 0.86) * v + path.twist * bend
      + (seed - 0.5) * 0.055 + lane * 0.075 * Math.sin(theta * 2);
    const depth = 0.9 * v;
    const x = u * tiltX - height * tiltY, y = u * tiltY + height * tiltX;

    // Swing the solid in depth as the characters leave and reassemble.
    // The orthographic end poses exactly match the cached character grid.
    const sweep = Math.sin(Math.PI * t);
    const angle = Math.sin(t * 2 * Math.PI) * sweep * 0.7;
    const cos = Math.cos(angle), sin = Math.sin(angle);
    const px = a.x * (1 - lift) + b.x * land;
    const pz = a.z * (1 - lift) + b.z * land;
    point.z = pz * cos - px * sin + orbit * depth;
    const perspective = 1 / (1 - point.z * 0.24 * sweep);
    point.x = (px * cos + pz * sin + x * orbit) * perspective;
    point.y = (a.y * (1 - lift) + b.y * land + y * orbit) * perspective;
    const gleam = (0.49 + 0.44 * depth) * (0.45 + 0.55 * seed);
    point.tone = a.tone * (1 - lift) + b.tone * land + gleam * orbit;
    point.orbit = orbit + (a.orbit ?? 0) * (1 - lift);
  }

  function render(ctx: CanvasRenderingContext2D, progress: number) {
    const hash = GLYPHS.indexOf("#");
    if (progress === 1) current = to;
    ctx.clearRect(0, 0, half * 2, half * 2);
    for (let i = 0; i < current.length; i++) {
      if (progress < 1) project(i, progress);
      const point = current[i];
      const orbit = point.orbit ?? 0;
      if (point.tone < 0.035) continue;
      const glyph = orbit > 0.55 ? hash : Math.min(GLYPHS.length - 1, Math.floor(point.tone * GLYPHS.length));
      const left = Math.round((1 + point.x) * half - CELL_W / 2);
      const top = Math.round((1 + point.y) * half - CELL_H / 2);
      ctx.globalAlpha = (0.29 * (1 - orbit) + 0.71 * point.tone) * (1 - 0.36 * orbit);
      ctx.drawImage(strip, glyph * CELL_W, 0, CELL_W, CELL_H, left, top, CELL_W, CELL_H);
    }
    ctx.globalAlpha = 1;
  }

  return { begin, render, reset: () => { current = portrait; } };
}
