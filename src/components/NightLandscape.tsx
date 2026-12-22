import { useEffect, useRef, type ReactNode } from "react";
import type { LandscapeVariant } from "./nightPrint";
import styles from "./NightLandscape.module.css";

export function NightLandscape({ children, variant }: { children: ReactNode; variant: LandscapeVariant }) {
  const scene = useRef<HTMLDivElement>(null);
  const range = useRef<HTMLCanvasElement>(null);
  const forest = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const view = scene.current;
    const peaks = range.current;
    const trees = forest.current;
    if (!view || !peaks || !trees) return;

    // Paint each scene as it enters view. Pointer movement only translates
    // the two finished layers, without repainting the terrain.
    const motion = window.matchMedia("(prefers-reduced-motion: no-preference) and (hover: hover)");
    const events = new AbortController();
    let resize: ResizeObserver | undefined;
    let timer: number;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      import("./nightPrint").then(({ drawLandscape }) => {
        if (events.signal.aborted) return;
        const paint = () => {
          drawLandscape(peaks, trees, variant);
          view.dataset.ready = "";
        };
        resize = new ResizeObserver(() => {
          if (!view.hasAttribute("data-ready")) return paint();
          window.clearTimeout(timer);
          timer = window.setTimeout(paint, 120);
        });
        resize.observe(peaks);
      });
    }, { rootMargin: "48px" });

    const shift = (x: number, y: number) => {
      peaks.style.translate = `${x * 4}px ${y * 2}px`;
      trees.style.translate = `${x * 14}px ${y * 5}px`;
    };
    motion.addEventListener("change", () => shift(0, 0), { signal: events.signal });
    view.addEventListener("pointermove", event => {
      if (!motion.matches || event.pointerType === "touch") return;
      const rect = view.getBoundingClientRect();
      shift(1 - (event.clientX - rect.left) * 2 / rect.width, 1 - (event.clientY - rect.top) * 2 / rect.height);
    }, { signal: events.signal });
    view.addEventListener("pointerleave", () => shift(0, 0), { signal: events.signal });
    observer.observe(view);
    return () => {
      observer.disconnect();
      resize?.disconnect();
      window.clearTimeout(timer);
      events.abort();
    };
  }, [variant]);

  return (
    <div className={styles.scene} data-variant={variant} ref={scene}>
      <canvas ref={range} className={styles.range} aria-hidden />
      <canvas ref={forest} className={styles.forest} aria-hidden />
      <svg className={styles.meteor} viewBox="0 0 140 40" fill="none" aria-hidden>
        <path d="M1 38L120 6" stroke="currentColor" strokeWidth=".85" />
        <path d="M9 36L36 29" stroke="currentColor" strokeWidth="1.4" />
        <path d="M124 5L132 3 M135 2L137 1.5" stroke="currentColor" strokeWidth=".6" />
      </svg>
      {children}
    </div>
  );
}
