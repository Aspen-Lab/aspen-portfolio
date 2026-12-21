// Sample the same leaf and animate the same glyphs as the design system hero.
// The small offscreen canvas holds one alpha sample per character cell.
const { abs, cos, exp, min, max, sin } = Math;
const clamp = (n: number) => max(-1, min(1, n));

// Match the dark hero's iris, ink and flare as the pointer wakes the leaf.
function tint(gray: number, target: number, amount: number) {
  const channel = (shift: number) => Math.round(gray + (((target >> shift) & 255) - gray) * amount);
  return `rgb(${channel(16)}, ${channel(8)}, ${channel(0)})`;
}

export function animateLeaf(canvas: HTMLCanvasElement, link: HTMLAnchorElement) {
  const screen = canvas.getContext("2d");
  const mask = document.createElement("canvas");
  const raster = mask.getContext("2d", { willReadFrequently: true });
  if (!screen || !raster) return;
  const ctx = screen, grid = raster;
  const leaf = new Image();
  const media = window.matchMedia("(prefers-reduced-motion: reduce)");
  const font = getComputedStyle(canvas).fontFamily;
  const events = new AbortController();
  const options = { signal: events.signal };
  let width = 0, size = 0, cols = 0, step = 0;
  let frame = 0, previous = 0, time = 0, entered = -2, pulseUntil = 0;
  let visible = false, paused = false, hovering = false, focused = false;
  let targetX = 0, targetY = 0, x = 0, y = 0, energy = 0;

  function sample(angle: number) {
    const c = cos(angle), s = sin(angle);
    const scale = (cols - 1) / (2 * max(56.5, 55 * c - 44 * s));
    grid.resetTransform();
    grid.clearRect(0, 0, cols, cols / 2);
    // The monospaced cells are twice as tall as they are wide.
    grid.setTransform(scale * c, scale * s / 2, -scale * s, scale * c / 2, cols / 2, cols / 4);
    grid.drawImage(leaf, -44.5, -56.5, 89, 113);
    return grid.getImageData(0, 0, cols, cols / 2).data;
  }

  function draw() {
    if (!width || !leaf.naturalWidth || !visible || document.hidden) return;
    const dx = clamp(x * 2 / size) * energy, dy = clamp(y * 2 / size) * energy;
    const angle = 0.09 * sin(time * 0.7) + dx * 0.32;
    const roll = 0.12 * sin(time * 0.51) - dx * 0.13;
    const phase = time * 1.35 + dy * 3;
    const pixels = sample(angle);
    const wave = (time - entered) * 1.15;
    const half = width / 2;
    ctx.clearRect(-half, -half, width, width);
    ctx.textBaseline = "middle";
    ctx.textAlign = "center";
    const color = energy * energy * (3 - 2 * energy);
    const iris = 0xc2bfff;
    const flare = tint(255, 0x52faff, color);
    if (energy > 0.01) {
      const glow = ctx.createRadialGradient(x, y, 0, x, y, size * 0.44);
      glow.addColorStop(0, "#6a5dff95");
      glow.addColorStop(0.5, "#434eff3a");
      glow.addColorStop(1, "#434eff00");
      ctx.globalAlpha = energy;
      ctx.fillStyle = glow;
      ctx.fillRect(-half, -half, width, width);
    }

    ctx.fillStyle = tint(221, iris, color);
    ctx.font = `600 ${step * 2.1}px ${font}`;
    for (let i = 0; i < 18; i++) {
      const t = i * 23.14 + time * (0.34 + (i % 3) * 0.08);
      const u = (i % 2 ? 1 : -1) * (size * 0.43 + (half - size * 0.44) * (0.46 + 0.37 * sin(t)));
      const v = width * 0.38 * cos(i * 2.61 + time * 0.29);
      ctx.globalAlpha = (0.36 + 0.24 * sin(t * 1.7)) * (1 + 0.45 * energy);
      ctx.fillText("+.:*.."[i % 6], u - dx * 12, v - dy * 10);
    }

    const ink = ctx.createLinearGradient(-size * 0.36, -size * 0.4, size * 0.36, size * 0.4);
    ink.addColorStop(0, tint(255, 0xedfaff, color));
    ink.addColorStop(0.32 + 0.09 * sin(time), tint(170, iris, color));
    ink.addColorStop(0.55, tint(250, 0xedfaff, color));
    ink.addColorStop(0.8, tint(187, iris, color));
    ink.addColorStop(1, flare);
    ctx.font = `750 ${step * 1.8}px ${font}`;
    const c = cos(roll), s = sin(roll);
    const stripeX = 13 * cos(angle) - 9 * sin(angle);
    const stripeY = 13 * sin(angle) + 9 * cos(angle);

    for (let row = 0; row < cols / 2; row++) {
      for (let col = 0; col < cols; col++) {
        const coverage = pixels[4 * (row * cols + col) + 3] / 255;
        if (coverage < 0.15) continue;
        const a = (col + 0.5 - cols / 2) * step, b = (row * 2 + 1 - cols / 2) * step;
        const stripe = sin(2 * (a * stripeX + b * stripeY) / size - phase);
        let char = coverage < 0.34 ? "." : coverage < 0.52 ? ":" : coverage < 0.77 ? "+"
          : stripe > 0.72 ? "*" : stripe < -0.72 ? "@" : "#";
        let u = a * c - b * s, v = a * s + b * c + size * 0.014 * sin(time * 1.1);
        let light = 0;
        if (energy > 0.01) {
          // A short wave on entry, followed by a local vortex under the pointer.
          const rx = (u - x) / size, ry = (v - y) / size;
          const radius = Math.hypot(rx, ry);
          const core = exp(-30 * radius * radius) * energy;
          const ripple = max(0, 1 - abs(radius - wave) * 8) * max(0, 1 - wave) * energy;
          const seed = col * 19.23 + row * 42.7;
          const push = core * 0.92 + ripple * 0.16, swirl = core * 0.58;
          u += size * (rx * push - ry * swirl + 0.062 * core * sin(seed + time * 4));
          v += size * (ry * push + rx * swirl + 0.062 * core * cos(seed + time * 4));
          if (core > 0.48) char = "+=*%#01@"[Math.floor(seed + time * 8) % 8];
          light = core + ripple;
        }
        ctx.fillStyle = light > 0.36 ? flare : ink;
        ctx.globalAlpha = char === "." ? 0.64 : char === ":" ? 0.78 : 1;
        ctx.fillText(char, u, v);
      }
    }
    if (!canvas.dataset.ready) canvas.dataset.ready = "true";
  }

  function tick(now: number) {
    const active = hovering || focused || time < pulseUntil;
    const elapsed = now - previous;
    if (!previous || elapsed >= (active || energy > 0.05 ? 16 : 40)) {
      const dt = previous ? min(0.06, elapsed / 1000) : 0;
      previous = now;
      time += dt;
      const follow = 1 - exp(-dt * 17);
      x += (targetX - x) * follow;
      y += (targetY - y) * follow;
      energy += (Number(active) - energy) * (1 - exp(-dt * (active ? 10 : 5)));
      draw();
    }
    frame = requestAnimationFrame(tick);
  }

  function schedule() {
    cancelAnimationFrame(frame);
    previous = 0;
    if (!visible || document.hidden || !leaf.naturalWidth) return;
    if (media.matches || paused) draw();
    else frame = requestAnimationFrame(tick);
  }

  function resize() {
    width = canvas.clientWidth;
    if (!width) return;
    size = width * 0.70;
    cols = 2 * Math.round(max(26, min(52, size / 4.9)) / 2);
    step = size / cols;
    const resolution = Math.round(width * min(3, max(2, window.devicePixelRatio)));
    canvas.width = canvas.height = resolution;
    const ratio = resolution / width;
    ctx.setTransform(ratio, 0, 0, ratio, resolution / 2, resolution / 2);
    mask.width = cols;
    mask.height = cols / 2;
    draw();
  }

  function move(e: PointerEvent) {
    if (paused || media.matches) return;
    targetX = e.offsetX - width / 2;
    targetY = e.offsetY - width / 2;
    if (!hovering) {
      entered = time;
      x = targetX;
      y = targetY;
    }
    hovering = true;
    if (e.pointerType === "touch") pulseUntil = time + 0.28;
  }
  const leave = () => { hovering = false; };
  canvas.addEventListener("pointerenter", move, options);
  canvas.addEventListener("pointermove", move, options);
  canvas.addEventListener("pointerleave", leave, options);
  canvas.addEventListener("pointercancel", leave, options);
  canvas.addEventListener("pointerup", (e) => { if (e.pointerType === "touch") leave(); }, options);
  link.addEventListener("focus", () => {
    if (!link.matches(":focus-visible")) return;
    focused = true;
    entered = time;
    targetX = targetY = 0;
  }, options);
  link.addEventListener("blur", () => { focused = false; }, options);

  const bounds = new ResizeObserver(resize);
  const view = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    schedule();
  });
  bounds.observe(canvas);
  view.observe(canvas);
  document.addEventListener("visibilitychange", schedule, options);
  media.addEventListener("change", () => {
    if (media.matches) energy = 0;
    schedule();
  }, options);
  leaf.addEventListener("load", schedule, options);
  leaf.src = "/system/aspen-leaf.svg";
  resize();

  return {
    pause(value: boolean) {
      paused = value;
      if (paused) {
        hovering = false;
        pulseUntil = energy = 0;
      }
      schedule();
    },
    destroy() {
      events.abort();
      cancelAnimationFrame(frame);
      bounds.disconnect();
      view.disconnect();
    },
  };
}
