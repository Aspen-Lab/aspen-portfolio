"use client";

import { memo, useEffect, useId, useRef, useState, useSyncExternalStore, type KeyboardEvent } from "react";
import { Icon } from "./Icon";
import { Link } from "@/i18n/navigation";
import { useLocale } from "next-intl";
import { useInView } from "motion/react";
import { CoverDetail, StageMedia } from "./CatalogueMedia";
import styles from "./CatalogueIndex.module.css";

/* The project list sits beside the preview on desktop and folds into a
   horizontal dock below it on smaller screens. The progress bar drives
   autoplay, so pausing its animation also pauses the catalogue. */
const VERTICAL = "(min-width: 1024px)";
function subscribeOrientation(change: () => void) {
  const query = window.matchMedia(VERTICAL);
  query.addEventListener("change", change);
  return () => query.removeEventListener("change", change);
}
const isVertical = () => window.matchMedia(VERTICAL).matches;

export type CatalogueRow = {
  key: string;
  href: string;
  name: string;
  sub: string | null;
  role: string;
  category: string;
  when: string;
  coverLine: string;
};

/* Only the two changed rows and their covers need to update. Delay hover
   for a beat so moving across several rows doesn't flash every cover. */
const DWELL = 70;

function createActive() {
  let value = 0;
  let pending = -1;
  let timer: ReturnType<typeof setTimeout> | undefined;
  const listeners = new Set<() => void>();
  const set = (next: number) => {
    clearTimeout(timer);
    pending = -1;
    if (next === value) return;
    value = next;
    listeners.forEach((listener) => listener());
  };
  return {
    get: () => value,
    set,
    enter(next: number) {
      clearTimeout(timer);
      pending = next;
      timer = setTimeout(() => set(next), DWELL);
    },
    leave(prev: number) {
      if (pending !== prev) return;
      clearTimeout(timer);
      pending = -1;
    },
    dispose: () => clearTimeout(timer),
    subscribe(listener: () => void) {
      listeners.add(listener);
      return () => {
        listeners.delete(listener);
      };
    },
  };
}

type Active = ReturnType<typeof createActive>;

/* The server renders the first entry on the plate, as the store starts. */
const useIsActive = (active: Active, i: number) =>
  useSyncExternalStore(active.subscribe, () => active.get() === i, () => i === 0);
const useActiveIndex = (active: Active) => useSyncExternalStore(active.subscribe, active.get, () => 0);

/* Keep covers mounted so the preview can crossfade on hover. */
const Layer = memo(function Layer({ row, i, active }: {
  row: CatalogueRow;
  i: number;
  active: Active;
}) {
  const on = useIsActive(active, i);
  return (
    <div className={styles.layer} data-active={on} aria-hidden>
      <StageMedia row={row} />
    </div>
  );
});

const DockItem = memo(function DockItem({ id, row, i, active }: {
  id: string;
  row: CatalogueRow;
  i: number;
  active: Active;
}) {
  const on = useIsActive(active, i);

  return (
    <button
      type="button"
      role="tab"
      id={`${id}-tab-${i}`}
      aria-controls={`${id}-panel`}
      aria-selected={on}
      aria-label={row.name}
      aria-describedby={row.sub ? `${id}-sub-${i}` : undefined}
      tabIndex={on ? 0 : -1}
      className={styles.item}
      onPointerEnter={(e) => {
        if (e.pointerType === "mouse") active.enter(i);
      }}
      onPointerLeave={() => active.leave(i)}
      onFocus={() => active.set(i)}
      onClick={() => active.set(i)}
    >
      <span className={styles.thumb}>
        <CoverDetail project={row.key} />
      </span>
      <span className={styles.label}>
        <span className={styles.name}>{row.name}</span>
        {row.sub && <span id={`${id}-sub-${i}`} className={styles.itemSub}>{row.sub}</span>}
      </span>
    </button>
  );
});

function Caption({ current, cn }: { current: CatalogueRow; cn: boolean }) {
  const action = cn ? "查看项目" : "View project";
  return (
    <div className={styles.caption}>
      <div key={current.key} className={styles.captionCopy}>
        <span className="sr-only">{current.coverLine}</span>
        <p className={styles.mobileName}>{current.name}</p>
        {current.sub && <p className={styles.mobileSub}>{current.sub}</p>}
        <p className={styles.role}>{current.role}</p>
        <p className={styles.facts}>
          {current.category}
          <span className={styles.when}>{current.when}</span>
        </p>
      </div>
      <Link
        href={current.href}
        aria-label={`${action} · ${current.name}`}
        className={`text-action ${styles.stageAction}`}
      >
        {action}
        <Icon name="arrow-up-right" />
      </Link>
    </div>
  );
}

function navigateDock(event: KeyboardEvent<HTMLDivElement>) {
  if (!["ArrowLeft", "ArrowRight", "ArrowDown", "ArrowUp", "Home", "End"].includes(event.key)) return;
  const tabs = Array.from(event.currentTarget.querySelectorAll<HTMLButtonElement>('button[role="tab"]'));
  const index = tabs.findIndex((tab) => tab === event.target);
  if (index < 0) return;

  event.preventDefault();
  if (event.key === "Home") tabs[0].focus();
  else if (event.key === "End") tabs[tabs.length - 1].focus();
  else {
    const step = event.key === "ArrowRight" || event.key === "ArrowDown" ? 1 : -1;
    tabs[(index + step + tabs.length) % tabs.length].focus();
  }
}

export function CatalogueIndex({ rows }: { rows: CatalogueRow[] }) {
  const cn = useLocale() === "cn";
  const id = useId();
  const vertical = useSyncExternalStore(subscribeOrientation, isVertical, () => false);
  const [active] = useState(createActive);
  const index = useActiveIndex(active);
  const [paused, setPaused] = useState(false);
  useEffect(() => active.dispose, [active]);
  const plate = useRef<HTMLDivElement>(null);
  const seenWell = useInView(plate, { amount: 0.45 });
  if (!rows.length) return null;
  const current = rows[index] ?? rows[0];

  const playbackLabel = paused
    ? (cn ? "继续自动切换项目" : "Resume slideshow")
    : (cn ? "暂停自动切换项目" : "Pause slideshow");

  return (
    <div className={styles.catalogue} data-inview={seenWell} data-paused={paused}>
      <div className={styles.controls}>
        <span className={styles.count} aria-hidden>
          <span>{String(index + 1).padStart(2, "0")}</span>
          <span>/</span>
          {String(rows.length).padStart(2, "0")}
        </span>
        <div className={styles.track} aria-hidden>
          {rows.map((row, i) => (
            <span key={row.key} className={styles.segment} data-past={i < index}>
              {i === index && (
                <span
                  className={styles.progress}
                  onAnimationEnd={() => active.set((index + 1) % rows.length)}
                />
              )}
            </span>
          ))}
        </div>
        <button
          type="button"
          className={`action-icon ${styles.playback}`}
          aria-label={playbackLabel}
          title={playbackLabel}
          onClick={() => setPaused(!paused)}
        >
          <Icon name={paused ? "play" : "pause"} size="compact" />
        </button>
      </div>

      <div
        className={styles.dock}
        role="tablist"
        aria-label={cn ? "选择项目" : "Choose a project"}
        aria-orientation={vertical ? "vertical" : "horizontal"}
        onKeyDown={navigateDock}
      >
        {rows.map((row, i) => (
          <DockItem key={row.key} id={id} row={row} i={i} active={active} />
        ))}
      </div>

      <div className={styles.panel} role="tabpanel" id={`${id}-panel`} aria-labelledby={`${id}-tab-${index}`}>
        <div className={styles.stage} ref={plate}>
          {rows.map((row, i) => (
            <Layer key={row.key} row={row} i={i} active={active} />
          ))}
        </div>
        <Caption current={current} cn={cn} />
      </div>
    </div>
  );
}
