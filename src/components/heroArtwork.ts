// A 3 × 4 CSS pixel cell has an exact 2× backing tile. At 1× the browser
// averages pairs of pixels instead of skipping strokes on a 3× texture.
export const CELL_W = 6;
export const CELL_H = 8;
export const GLYPH_FONT = "610 8.5px";
const marks = ".:+x*oX0#";
const levels = 64;
// Reserve a separate full-strength # for the travelling particles.
export const HASH = levels;

export function glyphIndex(tone: number) {
  return Math.min(levels - 1, Math.floor(tone * levels));
}

// Set the type at double size. Short marks share the optical centre of capitals.
export function glyphStrip(family: string) {
  const strip = document.createElement("canvas");
  strip.width = marks.length * CELL_W;
  strip.height = CELL_H;
  const source = document.createElement("canvas");
  source.width = strip.width * 2;
  source.height = strip.height * 2;
  const ctx = source.getContext("2d")!;
  ctx.scale(2, 2);
  ctx.font = `${GLYPH_FONT} ${family}`;
  ctx.fillStyle = "#fff";
  ctx.textAlign = "center";
  for (let i = 0; i < marks.length; i++) {
    const char = marks[i];
    const bounds = ctx.measureText(char);
    const baseline = (CELL_H + bounds.actualBoundingBoxAscent - bounds.actualBoundingBoxDescent) / 2;
    ctx.fillText(char, (i + .5) * CELL_W, baseline);
  }
  const ink = strip.getContext("2d")!;
  ink.drawImage(source, 0, 0, strip.width, strip.height);

  // Fonts vary in stroke weight. Measure the ink in each glyph once, so
  // particles change brightness smoothly as they move between poses.
  const pixels = ink.getImageData(0, 0, strip.width, strip.height).data;
  const glyphs = Array.from(marks, (_, index) => {
    let sum = 0;
    for (let y = 0; y < CELL_H; y++) {
      for (let x = 0; x < CELL_W; x++) {
        sum += pixels[4 * (y * strip.width + index * CELL_W + x) + 3];
      }
    }
    return { index, coverage: sum / (255 * CELL_W * CELL_H) };
  }).sort((a, b) => a.coverage - b.coverage);

  const atlas = document.createElement("canvas");
  atlas.width = (HASH + 1) * CELL_W;
  atlas.height = CELL_H;
  const print = atlas.getContext("2d")!;
  function stamp(index: number, slot: number, alpha = 1) {
    print.globalAlpha = alpha;
    print.drawImage(strip, index * CELL_W, 0, CELL_W, CELL_H, slot * CELL_W, 0, CELL_W, CELL_H);
  }
  const heaviest = glyphs[glyphs.length - 1];
  for (let slot = 0; slot < levels; slot++) {
    const target = heaviest.coverage * ((slot + .5) / levels) ** 1.25;
    const glyph = glyphs.find(g => g.coverage >= target * 1.12) ?? heaviest;
    stamp(glyph.index, slot, Math.min(1, target / glyph.coverage));
  }
  stamp(marks.indexOf("#"), HASH);
  return atlas;
}

// Coordinates span [-1, 1] with a depth and brightness per particle.
export type Glyph = { x: number; y: number; z: number; tone: number };
