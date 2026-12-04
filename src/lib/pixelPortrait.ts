/* Ordered dithering keeps the portrait legible at both thumbnail and full
   size. Four quiet greys give the photo depth without softening the pixels. */
const BAYER = [
  0, 8, 2, 10,
  12, 4, 14, 6,
  3, 11, 1, 9,
  15, 7, 13, 5,
];

export const PORTRAIT_PALETTE = ["#171717", "#464646", "#858585", "#c4c4c4", "#f0f0f0"];

export function samplePixelPortrait(image: HTMLImageElement, cols: number, rows: number): Uint8Array | null {
  const off = document.createElement("canvas");
  off.width = cols;
  off.height = rows;
  const ctx = off.getContext("2d", { willReadFrequently: true });
  if (!ctx) return null;
  const scale = Math.max(cols / image.naturalWidth, rows / image.naturalHeight);
  const w = image.naturalWidth * scale;
  const h = image.naturalHeight * scale;
  ctx.drawImage(image, (cols - w) / 2, (rows - h) / 2, w, h);
  const pixels = ctx.getImageData(0, 0, cols, rows).data;
  const tones = new Uint8Array(cols * rows);
  for (let y = 0; y < rows; y++) {
    for (let x = 0; x < cols; x++) {
      const i = y * cols + x;
      const p = i * 4;
      const lum = (pixels[p] * 0.2126 + pixels[p + 1] * 0.7152 + pixels[p + 2] * 0.0722) / 255;
      const level = Math.pow(Math.max(0, Math.min(1, (lum - 0.035) / 0.68)), 0.88) * 4;
      const low = Math.floor(level);
      const threshold = (BAYER[(y % 4) * 4 + (x % 4)] + 0.5) / 16;
      tones[i] = Math.min(4, low + (level - low > threshold ? 1 : 0));
    }
  }
  return tones;
}
