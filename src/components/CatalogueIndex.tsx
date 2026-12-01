"use client";

import { memo, useEffect, useId, useRef, useState, useSyncExternalStore, type RefObject } from "react";
import Image from "next/image";
import { Link } from "@/i18n/navigation";
import { useLocale } from "next-intl";
import { useInView } from "motion/react";
import { StageMedia } from "./CatalogueMedia";
import styles from "./CatalogueIndex.module.css";

/* A project stage and a dock of named projects. Selection is explicit so
   readers can take their time with each project's details. */

export type CatalogueCover = {
  src: string;
  width: number;
  height: number;
  fit?: "cover" | "contain";
  position?: string;
  bg?: string;
  alt?: string;
  /** The first entry's cover is the LCP when the catalogue is high on the page. */
  priority?: boolean;
  /** Optional short silent desktop preview. */
  video?: string;
};


export type CatalogueRow = {
  key: string;
  /** Internal path (Link) or, with external, a full URL. None = not a link. */
  href?: string;
  external?: boolean;
  name: string;
  summary?: string;
  cover?: CatalogueCover;
};


function createActive() {
  let value = 0;
  let sequence = 1;
  const order = new Map<number, number>([[0, sequence]]);
  const listeners = new Set<() => void>();
  return {
    get: () => value,
    getOrder: (index: number) => order.get(index) ?? 0,
    set(next: number) {
      if (next === value) return;
      value = next;
      order.set(next, ++sequence);
      listeners.forEach((listener) => listener());
    },
    subscribe(listener: () => void) {
      listeners.add(listener);
      return () => { listeners.delete(listener); };
    },
  };
}

type Active = ReturnType<typeof createActive>;

/* The server renders the first entry on the plate, as the store starts. */
const useIsActive = (active: Active, i: number) =>
  useSyncExternalStore(active.subscribe, () => active.get() === i, () => i === 0);
const useActiveIndex = (active: Active) => useSyncExternalStore(active.subscribe, active.get, () => 0);

/* One stacked cover. Each layer is its own composited sheet from the
   start (see the stylesheet), so a swap is only opacity and a settle on
   the compositor. */
const Layer = memo(function Layer({ row, i, active, warm, inView }: {
  row: CatalogueRow;
  i: number;
  active: Active;
  warm: boolean;
  inView: boolean;
}) {
  const on = useIsActive(active, i);
  const order = useSyncExternalStore(active.subscribe, () => active.getOrder(i), () => i === 0 ? 1 : 0);
  return (
    <div
      className={styles.layer}
      data-active={on}
      aria-hidden
      style={{ backgroundColor: row.cover?.bg ?? "var(--color-paper)", zIndex: order }}
    >
      {row.cover && <StageMedia cover={row.cover} active={on} warm={warm} inView={inView} />}
    </div>
  );
});

/* Each entry stays named while the selected one is highlighted. */
const DockItem = memo(function DockItem({ row, i, active, panelId, select }: {
  row: CatalogueRow;
  i: number;
  active: Active;
  panelId: string;
  select: (index: number) => void;
}) {
  const on = useIsActive(active, i);
  return (
    <button
      type="button"
      role="tab"
      id={`${panelId}-tab-${i}`}
      aria-controls={panelId}
      aria-selected={on}
      aria-label={row.name}
      tabIndex={on ? 0 : -1}
      className={styles.item}
      data-on={on}
      onFocus={() => { if (!on) select(i); }}
      onClick={() => select(i)}
    >
      <span className={styles.icon} style={row.cover?.bg ? { backgroundColor: row.cover.bg } : undefined}>
        {row.cover ? (
          <Image src={row.cover.src} alt="" fill sizes="44px" className={styles.iconImage} style={{ objectFit: row.cover.fit === "contain" ? "contain" : "cover" }} />
        ) : (
          <span className={styles.initial}>{row.name.slice(0, 1)}</span>
        )}
      </span>
      <span className={styles.label} aria-hidden>
        <span>{row.name}</span>
      </span>
    </button>
  );
});

function Caption({ rows, active, cn }: { rows: CatalogueRow[]; active: Active; cn: boolean }) {
  const current = rows[useActiveIndex(active)] ?? rows[0];
  return (
    <div className={styles.caption}>
      <div key={current.key} className={styles.captionCopy}>
        <h3 className={styles.name}>{current.name}</h3>
        {current.summary && <p className={styles.summary}>{current.summary}</p>}
        {current.href && (current.external ? (
          <a className={styles.view} href={current.href} target="_blank" rel="noreferrer" aria-label={`${cn ? "查看项目" : "View project"}: ${current.name}`}>{cn ? "查看项目" : "View project"} <span aria-hidden>↗</span></a>
        ) : (
          <Link className={styles.view} href={current.href} aria-label={`${cn ? "查看项目" : "View project"}: ${current.name}`}>{cn ? "查看项目" : "View project"} <span aria-hidden>→</span></Link>
        ))}
      </div>
    </div>
  );
}

function Panel({ rows, active, cn, panelId, plate, warm, seen }: {
  rows: CatalogueRow[];
  active: Active;
  cn: boolean;
  panelId: string;
  plate: RefObject<HTMLDivElement | null>;
  warm: boolean;
  seen: boolean;
}) {
  const index = useActiveIndex(active);
  return (
    <div id={panelId} role="tabpanel" aria-labelledby={`${panelId}-tab-${index}`} className={styles.panel}>
      <div ref={plate} className={styles.stage}>
        <div className={styles.layers}>
          {rows.map((row, i) => (
            <Layer key={row.key} row={row} i={i} active={active} warm={warm} inView={seen} />
          ))}
        </div>
      </div>
      <Caption rows={rows} active={active} cn={cn} />
    </div>
  );
}

export function CatalogueIndex({ rows }: { rows: CatalogueRow[] }) {
  const cn = useLocale() === "cn";
  const [active] = useState(createActive);
  const selectedIndex = useActiveIndex(active);
  const panelId = useId();
  const plate = useRef<HTMLDivElement>(null);
  const dock = useRef<HTMLDivElement>(null);
  const warm = useInView(plate, { once: true, margin: "400px 0px" });
  const seen = useInView(plate, { amount: 0.15 });
  useEffect(() => {
    const syncFromUrl = () => {
      const slug = new URL(window.location.href).searchParams.get("project");
      const index = rows.findIndex((row) => row.key === slug);
      active.set(index >= 0 ? index : 0);
    };
    syncFromUrl();
    window.addEventListener("popstate", syncFromUrl);
    return () => window.removeEventListener("popstate", syncFromUrl);
  }, [active, rows]);

  // Reveal the selected project inside the dock without moving the page.
  useEffect(() => {
    const reveal = () => {
      const scroller = dock.current;
      const selected = scroller?.querySelectorAll<HTMLButtonElement>('[role="tab"]')[selectedIndex];
      if (!scroller || !selected || scroller.scrollWidth <= scroller.clientWidth) return;
      const container = scroller.getBoundingClientRect();
      const item = selected.getBoundingClientRect();
      const inset = 8;
      const delta = item.left < container.left + inset
        ? item.left - container.left - inset
        : item.right > container.right - inset
          ? item.right - container.right + inset
          : 0;
      if (delta) scroller.scrollTo({
        left: scroller.scrollLeft + delta,
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
      });
    };
    reveal();
    window.addEventListener("resize", reveal);
    return () => window.removeEventListener("resize", reveal);
  }, [selectedIndex]);

  if (!rows.length) return null;

  const select = (index: number) => {
    const row = rows[index];
    if (!row) return;
    active.set(index);
    const url = new URL(window.location.href);
    url.searchParams.set("project", row.key);
    url.hash = "work";
    if (url.href !== window.location.href) window.history.replaceState(null, "", url);
  };

  return (
    <div className={styles.catalogue}>
      <div ref={dock} className={styles.dock} role="tablist" aria-label={cn ? "选择项目" : "Choose a project"} onKeyDown={(event) => {
        const index = active.get();
        let next = index;
        if (event.key === "ArrowRight") next = (index + 1) % rows.length;
        else if (event.key === "ArrowLeft") next = (index - 1 + rows.length) % rows.length;
        else if (event.key === "Home") next = 0;
        else if (event.key === "End") next = rows.length - 1;
        else return;
        event.preventDefault();
        select(next);
        event.currentTarget.querySelectorAll<HTMLButtonElement>('[role="tab"]')[next]?.focus({ preventScroll: true });
      }}>
        {rows.map((row, i) => (
          <DockItem key={row.key} row={row} i={i} active={active} panelId={panelId} select={select} />
        ))}
      </div>
      <Panel rows={rows} active={active} cn={cn} panelId={panelId} plate={plate} warm={warm} seen={seen} />
    </div>
  );
}
