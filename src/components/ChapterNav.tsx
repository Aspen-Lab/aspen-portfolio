"use client";

import { switchTransition } from "@/lib/motion";
import { Fragment, useEffect, useRef, useState } from "react";
import { useLocale } from "next-intl";
import { motion, useReducedMotion } from "motion/react";

type ChapterNavProps = {
  chapters: string[];
  /** Banded pages: the rail sits on a solid plane, so it reads over
      whatever passes under it, and the phone bar spans an article with
      no gutter. */
  plate?: boolean;
};

/* Reading line, as a fraction of viewport height: the active chapter is
   the last one whose marker has scrolled above it. */
const READ_LINE = 0.4;

/* Space reserved beside the content column for the chapter rail. */
const DOT = 6;
const LABEL_GAP = 12;
const AIR = 24;
/* The plate's inner padding beside the labels (banded pages) */
const PLATE_PAD = 12;

export function ChapterNav({ chapters, plate = false }: ChapterNavProps) {
  const [active, setActive] = useState(0);
  const cn = useLocale() === "cn";
  const [past, setPast] = useState(false);
  const [before, setBefore] = useState(true);
  // Dots only until the labelled rail is known to fit beside the column
  const [dots, setDots] = useState(true);
  const reduceMotion = useReducedMotion();
  const startRef = useRef<HTMLDivElement>(null);
  const mobileNavRef = useRef<HTMLDivElement>(null);
  const scrollerRef = useRef<HTMLDivElement>(null);
  const chipRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const railRef = useRef<HTMLElement>(null);
  const labelRefs = useRef<(HTMLSpanElement | null)[]>([]);

  /* Scroll-spy by position, not by intersection. The markers are thin
     divider rows, and an observer band only fires while one is inside
     it — a fast fling or an anchor jump skipped the band and left the
     rail on 01, and scrolling back up kept the later chapter lit. Asking
     "which marker is above the line?" on every frame is exact both ways. */
  useEffect(() => {
    if (chapters.length === 0) return;
    let raf = 0;
    let live = true;

    const measure = () => {
      raf = 0;
      const line = window.innerHeight * READ_LINE;
      let current = 0;
      for (let i = 0; i < chapters.length; i++) {
        const el = document.querySelector(`[data-chapter="${i}"]`);
        if (el && el.getBoundingClientRect().top <= line) current = i;
      }
      setActive(current);

      const rail = railRef.current?.getBoundingClientRect();
      if (!rail || rail.height === 0) return; // the rail is off (below lg, or 1360 on a plate)

      // Show labels only when the widest one clears the content column.
      const first = document.querySelector('[data-chapter="0"]');
      if (first) {
        const column = first.getBoundingClientRect().right + AIR;
        let widest = 0;
        for (const el of labelRefs.current) {
          if (el) widest = Math.max(widest, el.getBoundingClientRect().width);
        }
        setDots(rail.right - (plate ? PLATE_PAD : 0) - DOT - LABEL_GAP - widest < column);
      }

      // Hold the rail back until everything full-width above the chapters
      // (cover, its notes, the outcome ledger) has risen past its top edge;
      // before that a label reads as one more note or ledger column.
      const start = startRef.current;
      setBefore(!!start && start.getBoundingClientRect().top > rail.top - AIR);
      // Retire the rail once "Up next" rises — it would sit on the footer
      const end = document.querySelector("[data-chapters-end]");
      setPast(!!end && end.getBoundingClientRect().top < window.innerHeight * 0.75);
    };
    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(measure);
    };

    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    // Label widths change once the web fonts arrive
    document.fonts?.ready.then(() => live && schedule());
    return () => {
      live = false;
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [chapters, plate]);

  /* Leave the strip in place when the current label is already visible. */
  useEffect(() => {
    const bar = mobileNavRef.current;
    const scroller = scrollerRef.current;
    const chip = chipRefs.current[active];
    if (!bar || !scroller || !chip || bar.offsetHeight === 0) return;
    const box = scroller.getBoundingClientRect();
    const at = chip.getBoundingClientRect();
    if (at.left >= box.left && at.right <= box.right) return;
    const delta = at.left + at.width / 2 - (box.left + scroller.clientWidth / 2);
    if (Math.abs(delta) < 1) return;
    scroller.scrollTo({
      left: scroller.scrollLeft + delta,
      behavior: reduceMotion ? "instant" : "smooth",
    });
  }, [active, reduceMotion]);

  if (chapters.length < 2) return null;

  const handleJump = (idx: number) => {
    const el = document.querySelector(
      `[data-chapter="${idx}"]`
    ) as HTMLElement | null;
    if (!el) return;
    // The marker and in-page links share the sticky header offsets in CSS.
    el.scrollIntoView({ block: "start", behavior: reduceMotion ? "instant" : "smooth" });
  };

  const hidden = past || before;
  const RailPlate = plate ? "div" : Fragment;
  /* Keep chapter names unnumbered on both layouts. */
  const labelType = "font-sans text-[length:var(--type-detail)]";
  const glide = reduceMotion ? { duration: 0 } : switchTransition;

  return (
    <>
      {/* Where the full-width cover block ends: the rail waits for it */}
      <div ref={startRef} aria-hidden />

      {/* Below the rail breakpoint, the chapter strip sits directly under the site nav. */}
      <div
        ref={mobileNavRef}
        className={`sticky z-30 top-(--nav-height) mt-(--space-heading) ${plate
          ? "min-[1360px]:hidden bg-(--tile)"
          : "lg:hidden bg-cream -mx-(--gutter)"
        }`}
      >
        <div className="container-fluid">
          <motion.div
            ref={scrollerRef}
            layoutScroll
            role="navigation"
            aria-label={cn ? "章节导航" : "Chapter navigation"}
            className="flex items-center gap-(--space-grid) h-(--chapter-bar-height) overflow-x-auto no-scrollbar"
          >
            <span className={`${labelType} text-mute shrink-0 max-[700px]:hidden`}>
              {cn ? "章节" : "Chapters"}
            </span>
            {chapters.map((c, i) => (
              <button
                key={c}
                ref={(el) => {
                  chipRefs.current[i] = el;
                }}
                type="button"
                onClick={() => handleJump(i)}
                aria-current={active === i ? "true" : undefined}
                className={`relative flex self-stretch items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer ${
                  active === i ? "text-ink" : "text-mute hover:text-ink focus-visible:text-ink"
                }`}
              >
                <span className={labelType}>
                  {c}
                </span>
                {active === i && (
                  <motion.span
                    layoutId="chapter-nav-indicator-mobile"
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-ink"
                    transition={glide}
                  />
                )}
              </button>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Desktop: fixed side rail (lg+, banded pages 1360+). Labelled where the gutter holds
          the widest label; otherwise dots in the gutter, each naming its
          chapter in a small raised plane on hover or focus. */}
      <nav
        ref={railRef}
        aria-label={cn ? "章节导航" : "Chapter navigation"}
        inert={hidden}
        data-mode={dots ? "dots" : "labels"}
        className={`hidden ${plate ? "min-[1360px]:block" : "lg:block"} fixed right-3 xl:right-(--aspen-space-6) top-1/2 -translate-y-1/2 z-30 pointer-events-none transition-opacity duration-(--t-enter) ease-(--ease-arrive) motion-reduce:transition-none ${
          hidden ? "opacity-0" : "opacity-100"
        }`}
      >
        {/* On a banded page the rail stands on a solid plane, no edge (it
            passes over sheets and tiles); without one the markup is as it
            always was */}
        <RailPlate {...(plate ? { className: "rounded-(--aspen-radius-card) bg-(--tile) px-3 py-3" } : {})}>
        {/* Kept in the flow when hidden, so the rail never shifts between
            modes; on a plate the dots stand alone and the plate hugs them */}
        <p
          className={`${labelType} text-mute mb-(--aspen-space-4) text-right pr-1 ${
            dots ? (plate ? "hidden" : "invisible") : ""
          }`}
        >
          {cn ? "章节" : "Chapters"}
        </p>
        <ul className="relative flex flex-col items-end gap-(--aspen-space-4)">
          {/* Vertical track behind dots */}
          <span
            aria-hidden
            className="absolute right-[2.75px] top-2 bottom-2 w-px bg-line"
          />
          {chapters.map((c, i) => {
            const isActive = active === i;
            return (
              <li key={c}>
                <button
                  type="button"
                  onClick={() => handleJump(i)}
                  aria-current={isActive ? "true" : undefined}
                  className="group relative flex items-center gap-3 h-2.5 cursor-pointer pointer-events-auto before:absolute before:-inset-x-2 before:-inset-y-2 before:content-['']"
                >
                  {/* Labels: the active one always, the rest on hover/focus.
                      Dots: every label waits for hover/focus, then appears on
                      a small raised plane beside its dot, over whatever is
                      beside. No edge, no leader. */}
                  <span
                    className={
                      dots
                        ? `absolute right-full top-1/2 mr-3 -translate-y-1/2 rounded-(--aspen-radius-small) ${plate ? "bg-(--raised)" : "bg-cream"} px-2 py-1 duration-(--t-1) pointer-events-none opacity-0 translate-x-0.5 transition-[opacity,translate] ease-out group-hover:opacity-100 group-hover:translate-x-0 group-focus-visible:opacity-100 group-focus-visible:translate-x-0 motion-reduce:transition-none motion-reduce:translate-x-0 ${
                            isActive ? "text-ink" : "text-mute"
                          }`
                        : `transition-opacity duration-(--t-1) ease-out motion-reduce:transition-none group-hover:opacity-100 group-focus-visible:opacity-100 ${
                            isActive ? "text-ink opacity-100" : "text-mute opacity-0"
                          }`
                    }
                  >
                    <span
                      ref={(el) => {
                        labelRefs.current[i] = el;
                      }}
                      className={`block ${labelType} whitespace-nowrap leading-none`}
                    >
                      {c}
                    </span>
                  </span>

                  {/* Dot */}
                  <motion.span
                    animate={{ scale: isActive ? 1.5 : 1 }}
                    transition={glide}
                    className={`relative shrink-0 w-1.5 h-1.5 motion-reduce:transition-none z-10 transition-colors duration-(--t-1) ease-out ${plate ? "" : "rounded-full"} ${
                      isActive ? "bg-ink" : "bg-mute group-hover:bg-ink group-focus-visible:bg-ink"
                    }`}
                  />
                </button>
              </li>
            );
          })}
        </ul>
        </RailPlate>
      </nav>
    </>
  );
}
