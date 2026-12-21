// Both textures are typeset once at their display resolution. Animation
// moves the finished layers, so pointer events never have to lay out text.
function clamp(x: number) {
  return Math.max(0, Math.min(1, x));
}

function fade(x: number) {
  const t = clamp(x);
  return t * t * (3 - 2 * t);
}

function bell(x: number) {
  return Math.exp(-x * x);
}

// Keep the grain stable across resizes and hydration.
function grain() {
  let state = 73;
  return () => {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
    return state / 4294967296;
  };
}

function typeset(canvas: HTMLCanvasElement, width: number, height: number, font: string) {
  const scale = Math.min(2, window.devicePixelRatio || 1);
  canvas.width = Math.round(width * scale);
  canvas.height = Math.round(height * scale);
  const ctx = canvas.getContext("2d")!;
  ctx.scale(scale, scale);
  ctx.fillStyle = "#fff";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.font = font;
  return ctx;
}

// Fixed integer tiles let the hover reuse individual glyphs exactly, even
// at fractional browser zoom. The visible canvas scales as a whole in CSS.
export const CELL_W = 9;
export const CELL_H = 12;
export const FACE_FONT = "750 14px";
const GLYPHS = ".:+xX0M";

// Center each mark by its ink bounds. This keeps short marks on the same
// grid as capitals, and lets the pointer move complete characters.
function glyphStrip(family: string) {
  const strip = document.createElement("canvas");
  strip.width = GLYPHS.length * CELL_W;
  strip.height = CELL_H;
  const ctx = strip.getContext("2d")!;
  ctx.font = `${FACE_FONT} ${family}`;
  ctx.fillStyle = "#fff";
  ctx.textAlign = "center";
  for (let i = 0; i < GLYPHS.length; i++) {
    const char = GLYPHS[i];
    const bounds = ctx.measureText(char);
    const baseline = (CELL_H + bounds.actualBoundingBoxAscent - bounds.actualBoundingBoxDescent) / 2;
    ctx.fillText(char, (i + 0.5) * CELL_W, Math.floor(baseline));
  }
  return strip;
}

export function drawFace(photo: HTMLImageElement, cols: number, family: string) {
  const rows = cols * CELL_W / CELL_H;
  const sample = document.createElement("canvas");
  sample.width = cols;
  sample.height = rows;
  const sampler = sample.getContext("2d")!;
  sampler.imageSmoothingQuality = "high";
  sampler.drawImage(photo, 0, 0, cols, rows);
  // These reflections in the original are only a couple of pixels across.
  // Sample them separately so averaging a whole cell doesn't erase them.
  for (const [x, y] of [[0.455, 0.317], [0.05, 0.335]]) {
    sampler.drawImage(photo, Math.floor(x * photo.naturalWidth) - 1, Math.floor(y * photo.naturalHeight) - 1,
      3, 3, Math.floor(x * cols), Math.floor(y * rows), 1, 1);
  }
  const pixels = sampler.getImageData(0, 0, cols, rows).data;

  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = cols * CELL_W;
  const ctx = canvas.getContext("2d")!;
  const strip = glyphStrip(family);
  const random = grain();

  for (let row = 1; row < rows - 1; row++) {
    const y = (row + 0.5) / rows;
    // The far eye sits very close to the left edge of the original crop.
    const eyeLine = bell((y - 0.338) / 0.042);
    const leftFade = 0.2 - 0.165 * bell((y - 0.345) / 0.14);
    const vertical = fade((y - 0.01) / 0.2) * fade((1 - y) / 0.16);
    for (let col = 1; col < cols - 1; col++) {
      const x = (col + 0.5) / cols;
      const i = (row * cols + col) * 4;
      const near = (pixels[i - 4] + pixels[i + 4] + pixels[i - 4 * cols] + pixels[i + 4 * cols]) / 4;
      const value = pixels[i] + 0.48 * (pixels[i] - near);
      const lift = eyeLine * (1.55 * bell((x - 0.45) / 0.136) + 2.4 * bell((x - 0.05) / 0.1));
      const light = clamp((value - 3) * (1 + lift) / 198) ** 0.63;

      // Dissolve just the outer contours. The central tones stay continuous.
      const radius = Math.hypot((x - 0.41) / 0.52, (y - 0.48) / 0.54);
      const edge = vertical * fade(x / leftFade) * fade((1 - radius) / 0.32);
      const tone = light * clamp(edge + (random() - 0.5) * 4 * edge * (1 - edge));
      if (tone < 0.035) continue;
      const index = Math.min(GLYPHS.length - 1, Math.floor(tone * GLYPHS.length));
      ctx.globalAlpha = 0.15 + tone * 0.85;
      ctx.drawImage(strip, index * CELL_W, 0, CELL_W, CELL_H, col * CELL_W, row * CELL_H, CELL_W, CELL_H);
    }
  }
  return canvas;
}

// Set the field on a regular grid, with the ink following a shallow wave.
// Leave the type and the portrait clear of the pattern.
export function drawField(canvas: HTMLCanvasElement, portrait: HTMLElement, family: string) {
  const width = canvas.clientWidth;
  const height = canvas.clientHeight;
  if (!width || !height) return;
  const compact = matchMedia("(max-width: 699px)").matches;
  const pitch = compact ? 6 : 8;
  const face = portrait.getBoundingClientRect();
  const x0 = Math.round(face.left - canvas.getBoundingClientRect().left + face.width * 0.41);
  const y0 = Math.round(height / 2);
  const ctx = typeset(canvas, width, height, `500 ${compact ? 9 : 11}px ${family}`);
  const metrics = ctx.measureText(".");
  const dotOffset = Math.round((metrics.actualBoundingBoxAscent - metrics.actualBoundingBoxDescent) / 2);
  const reach = face.width * (compact ? 0.8 : 1.05);

  const left = x0 - Math.floor(Math.min(x0, reach) / pitch) * pitch;
  const right = Math.min(width, x0 + reach);
  for (let x = left; x < right; x += pitch) {
    const dx = (x - x0) / face.width;
    const falloff = fade((reach - Math.abs(x - x0)) / (0.46 * face.width));
    const space = compact ? 1 : fade((dx + 0.82) / 0.35);
    const curve = 0.16 * Math.cos(5 * dx + 0.7);
    for (let y = y0 % pitch; y < height; y += pitch) {
      const dy = (y - y0) / height;
      const clear = fade((Math.hypot(dx, dy * 0.84) - 0.32) / 0.19);
      const wave = bell((dy - curve) / 0.15);
      const strength = falloff * space * clear * (0.12 + 0.88 * wave);
      if (strength < 0.05) continue;
      ctx.globalAlpha = strength * 0.36;
      ctx.fillText(".", x, y + dotOffset);
    }
  }
}
