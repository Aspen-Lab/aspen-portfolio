export type LandscapeVariant = "hero" | "footer";

// A monochrome night print. A fixed seed keeps the same peaks and trees on resize.
function randomSource() {
  let seed = 173;
  return () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  };
}

const noiseValues = Float32Array.from({ length: 65536 }, randomSource());
const mix = (a: number, b: number, f: number) => a + (b - a) * f;
function noise(x: number, y: number) {
  const i = Math.floor(x), j = Math.floor(y);
  const p = (i + 256 * j) & 65535;
  const u = x - i, v = y - j;
  return mix(
    mix(noiseValues[p], noiseValues[(p + 1) & 65535], u),
    mix(noiseValues[(p + 256) & 65535], noiseValues[(p + 257) & 65535], u), v,
  );
}

// The valley leaves clear sky around the descender of the Aspen wordmark.
const footerSkyline = [
  [0, .54], [.04, .46], [.062, .5], [.13, .302], [.143, .32], [.154, .358], [.198, .51],
  [.24, .464], [.26, .55], [.296, .64], [.325, .592], [.405, .735], [.456, .68],
  [.528, .78], [.58, .745], [.645, .651], [.674, .69], [.716, .593], [.755, .58],
  [.813, .409], [.827, .43], [.868, .37], [.896, .264], [.923, .36], [.966, .51], [1, .41],
];

// The title sits above the high left ridge. The long, lower saddle on
// the right keeps the portrait controls in open sky.
const heroSkyline = [
  [0, .42], [.036, .35], [.06, .39], [.092, .228], [.103, .25], [.139, .084],
  [.154, .14], [.163, .13], [.22, .394], [.236, .355], [.294, .496], [.328, .37],
  [.347, .395], [.38, .25], [.392, .304], [.403, .29], [.467, .527], [.5, .45],
  [.577, .62], [.626, .56], [.68, .695], [.768, .73], [.854, .629], [.89, .66],
  [.926, .524], [.945, .566], [.978, .337], [.99, .38], [1, .36],
];

// Narrow screens have room for a second summit on the far side of the valley.
const mobileSkyline = [
  [0, .533], [.063, .46], [.09, .485], [.158, .32], [.195, .38], [.213, .373],
  [.295, .57], [.345, .49], [.422, .592], [.5, .675], [.57, .607], [.599, .642],
  [.657, .542], [.691, .56], [.76, .425], [.821, .522], [.868, .51], [.952, .359], [1, .45],
];

function profile(x: number, skyline: number[][]) {
  const i = skyline.findIndex(([u]) => u > x);
  const [a, left] = skyline[i - 1], [b, right] = skyline[i];
  return mix(left, right, (x - a) / (b - a));
}

function sky(ctx: CanvasRenderingContext2D, w: number, h: number, scale: number, mobile: boolean, hero: boolean) {
  const rand = randomSource();
  ctx.fillStyle = "#eee";
  const areaPerStar = hero ? (mobile ? 1860 : 2800) : 1500;
  for (let i = 0; i < w * h / (scale * scale * areaPerStar); i++) {
    const x = rand() * w, y = rand() * h * .81;
    if (hero) {
      const u = x / w, v = y / h;
      // Leave negative space for both lines of the motto and the ASCII glyphs.
      const behindMotto = mobile ? v > .072 && v < .32 : v > .26 && v < .57 && u < .56;
      const behindPortrait = mobile ? v > .32 && Math.abs(u - .5) < .36 : u > .55 && u < .94 && v > .045;
      if (behindMotto || behindPortrait) continue;
    }
    const size = (.55 + rand() ** 3 * 1.48) * scale;
    const glow = .3 + rand() * .66;
    const behindLogo = Math.abs(x / w - .5) < (mobile ? .33 : .218) && y / h > .15 && y / h < .68;
    // Sparse stars pick up gradually below the last section, on plain paper.
    const density = Math.min(1, y / (h * .22));
    ctx.globalAlpha = glow * (hero ? .7 : density * (behindLogo ? .14 : 1));
    if (i % 12 === 0) {
      ctx.font = `${Math.round((8 + rand() * 5) * scale)}px monospace`;
      ctx.fillText(i % 24 ? "+" : "·", x, y);
    } else {
      ctx.fillRect(x, y, size, size);
    }
  }
  ctx.globalAlpha = 1;

  const heroStars = mobile ? [[.82, .061, 3], [.095, .413, 4], [.922, .55, 3]] : [
    [.047, .218, 4], [.305, .101, 3], [.458, .194, 5], [.26, .646, 4], [.96, .312, 4],
  ];
  const stars = hero ? heroStars : mobile ? [[.14, .16, 4], [.75, .61, 3]] : [
    [.067, .21, 5], [.254, .321, 7], [.591, .108, 4], [.749, .385, 5], [.935, .126, 3],
  ];
  for (const [x, y, radius] of stars) {
    ctx.save();
    ctx.translate(w * x, h * y);
    ctx.scale(radius * scale, radius * scale);
    ctx.beginPath();
    ctx.moveTo(0, -1);
    for (let i = 0; i < 4; i++) {
      ctx.quadraticCurveTo(.04, -.04, 1, 0);
      ctx.rotate(Math.PI / 2);
    }
    ctx.fill();
    ctx.restore();
  }

  // Cut a small crescent out of the sky, then stipple the lunar surface.
  const [moonX, moonY, moonSize] = hero
    ? (mobile ? [.245, .06, .023] : [.16, .158, .038])
    : (mobile ? [.803, .119, .05] : [.788, .206, .064]);
  const cx = w * moonX, cy = h * moonY, radius = h * moonSize;
  for (let y = -radius; y <= radius; y++) {
    for (let x = -radius; x <= radius; x++) {
      const u = x / radius, v = y / radius;
      if (u * u + v * v > 1) continue;
      const lit = (u + .49) ** 2 + (v + .33) ** 2 > .92;
      if (!lit) continue;
      const dust = noise(u * 4, v * 4) * .68 + rand() * .32;
      ctx.fillStyle = dust < .31 ? "#aaa" : "#f2f2f2";
      ctx.fillRect(Math.round(cx + x), Math.round(cy + y), 1, 1);
    }
  }
}

function mountains(ctx: CanvasRenderingContext2D, w: number, h: number, mobile: boolean, hero: boolean) {
  const rand = randomSource();
  const print = ctx.createImageData(w, h);
  const pixels = print.data;
  const ridge = new Float32Array(w);
  const row = new Float32Array(w);
  const sweep = new Float32Array(w);
  const edge = new Int32Array(w);
  const aspect = Math.max(w / h, 2.85);
  const outline = hero ? (mobile ? mobileSkyline : heroSkyline) : footerSkyline;
  for (let x = 0; x < w; x++) {
    const base = profile(x / w, outline);
    ridge[x] = mobile && !hero ? .28 + base * .7 : base;
    sweep[x] = (noise(x / w * aspect * 3, 19) - .34) * h * 1.32;
  }

  // Sweep a height field from the foreground towards the summits. Only
  // newly visible spans of each ridge need ink. Illuminate from the right.
  const steps = Math.min(144, Math.ceil(h * .24));
  const span = Math.max(1, Math.round(h * .03));
  edge.fill(h);
  for (let step = steps; step >= 0; step--) {
    const depth = step / steps;
    for (let x = 0; x < w; x++) {
      const u = x / w * aspect;
      const bend = (noise(u * 6, depth * 5) - .5) * h * .058;
      const drift = Math.min(w - 1, Math.max(0, Math.round(x + sweep[x] * depth * .48 + bend)));
      let a = drift / w * aspect * 10;
      let b = depth * 4.8 + u * 2;
      let elevation = ridge[drift] + depth * .73, amplitude = .061;
      for (let layer = 0; layer < 6; layer++) {
        elevation += amplitude * (Math.abs(noise(a, b) - .5) * 2 - .35);
        amplitude *= .54;
        const next = a * 1.91 - b * .71 + 7;
        b = b * 1.91 + a * .71 + 11;
        a = next;
      }
      row[x] = elevation * h;
    }
    for (let x = 0; x < w; x++) {
      const start = Math.round(row[x]);
      if (start >= edge[x]) continue;
      const face = (row[Math.min(x + span, w - 1)] - row[Math.max(x - span, 0)]) / (2 * span);
      const slope = (row[Math.min(x + 2, w - 1)] - row[Math.max(x - 2, 0)]) / 4;
      const sun = face * .8 + slope * .36;
      const snow = sun / Math.sqrt(1 + sun * sun) + .3 * noise(x * .14, step * .24) - depth * 1.85;
      const ink = snow > .63 ? 176 : snow > .36 ? 119 : snow > .09 ? 76 : snow > -.25 ? 52 : snow > -.65 ? 36 : 26;
      const tone = hero ? mix(27, ink, .76) : ink;
      for (let y = start; y < edge[x]; y++) {
        const i = (y * w + x) * 4;
        const value = tone * (.52 + rand() * .77);
        pixels[i] = pixels[i + 1] = pixels[i + 2] = value;
        pixels[i + 3] = 255;
      }
      edge[x] = start;
    }
  }
  // putImageData replaces transparent pixels, so stamp the sky afterwards.
  ctx.putImageData(print, 0, ctx.canvas.height - h);
}

function treeline(ctx: CanvasRenderingContext2D, w: number, h: number, hero: boolean) {
  const rand = randomSource();
  // Batch the individual boughs in one buffer rather than issuing a canvas
  // draw call for every needle. Only the lower portion contains trees.
  const top = Math.floor(h * .38);
  const print = ctx.createImageData(w, h - top);
  const pixels = print.data;
  function stroke(x: number, y: number, width: number, gray: number) {
    const row = (Math.floor(y) - top) * w;
    let i = (row + Math.max(0, Math.floor(x))) * 4;
    const end = (row + Math.min(w, Math.ceil(x + width))) * 4;
    for (; i < end; i += 4) {
      pixels[i] = pixels[i + 1] = pixels[i + 2] = gray;
      pixels[i + 3] = 255;
    }
  }
  // Match the nearest trees to the background below the print.
  const shades = hero ? [60, 48, 36, 27] : [69, 49, 32, 16];
  for (let band = 0; band < 4; band++) {
    const ink = shades[band];
    const size = h * [.012, .022, .056, .118][band];
    for (let x = 0; x < w; x++) {
      const t = x / w;
      const slope = Math.abs(t * 2 - 1) ** 1.5;
      const ground = h * ((hero ? .731 : .789) + .048 * band - slope * (.14 + band * .019)
        + .081 * (noise(t * 11, band * 7) - .5) + .024 * noise(t * 58, band * 29));
      for (let y = Math.floor(ground); y < h; y++) {
        const i = ((y - top) * w + x) * 4;
        pixels[i] = pixels[i + 1] = pixels[i + 2] = ink;
        pixels[i + 3] = 255;
      }
      if (rand() > 11 / size) continue;
      const height = size * (.2 + rand() ** 2 * (slope + .54));
      for (let d = 0; d <= Math.ceil(height); d++) {
        const spread = d * .19;
        const left = rand() * spread;
        stroke(x - left, ground - height + d, left + 1 + rand() * spread, ink);
      }
    }
  }
  ctx.putImageData(print, 0, top);
}

export function drawLandscape(range: HTMLCanvasElement, forest: HTMLCanvasElement, variant: LandscapeVariant) {
  const width = range.clientWidth;
  if (!width || !range.clientHeight || !forest.clientHeight) return;
  const hero = variant === "hero";
  const scale = Math.min(2, Math.max(1.4, window.devicePixelRatio), 2320 / width);
  const w = Math.round(width * scale);
  const h = Math.round(range.clientHeight * scale);
  const terrainHeight = Math.round(forest.clientHeight * scale);
  range.width = forest.width = w;
  range.height = h;
  forest.height = terrainHeight;
  const ctx = range.getContext("2d"), trees = forest.getContext("2d");
  if (!ctx || !trees) return;
  // Match the layout media query even with a non-overlay scrollbar.
  const mobile = hero ? window.matchMedia("(max-width: 699px)").matches : width < 796;
  mountains(ctx, w, terrainHeight, mobile, hero);
  ctx.globalCompositeOperation = "destination-over";
  sky(ctx, w, h, scale, mobile, hero);
  treeline(trees, w, terrainHeight, hero);
}
