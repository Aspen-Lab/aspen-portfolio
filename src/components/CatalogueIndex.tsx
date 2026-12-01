"use client";

import { memo, useId, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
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
  sub?: string | null;
  summary?: string;
  /** The mono line under the subtitle. */
  meta?: ReactNode;
  /** The figure on the row's right: a year, a status. */
  right?: ReactNode;
  cover?: CatalogueCover;
  /** Under the plate: left and right halves of one mono line. */
  readout: [ReactNode, ReactNode];
};


function createActive() {
  let value = 0;
  const listeners = new Set<() => void>();
  return {
    get: () => value,
    set(next: number) {
      if (next === value) return;
      value = next;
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
  return (
    <div
      className={styles.layer}
      data-active={on}
      aria-hidden
      style={{ backgroundColor: row.cover?.bg ?? "var(--color-paper)" }}
    >
      {row.cover && <StageMedia cover={row.cover} active={on} warm={warm} inView={inView} />}
    </div>
  );
});

function StageLink({ rows, active, cn }: { rows: CatalogueRow[]; active: Active; cn: boolean }) {
  const current = rows[useActiveIndex(active)] ?? rows[0];
  if (!current.href) return null;
  const label = `${current.name} — ${cn ? "查看项目" : "View project"}`;
  return current.external ? (
    <a href={current.href} target="_blank" rel="noreferrer" aria-label={label} className="absolute inset-0 z-10" />
  ) : (
    <Link href={current.href} aria-label={label} className="absolute inset-0 z-10" />
  );
}

/* Each entry stays named while the selected one is highlighted. */
const DockItem = memo(function DockItem({ row, i, active, panelId }: {
  row: CatalogueRow;
  i: number;
  active: Active;
  panelId: string;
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
      onFocus={() => active.set(i)}
      onClick={() => active.set(i)}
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

function Caption({ rows, active, cn, panelId }: { rows: CatalogueRow[]; active: Active; cn: boolean; panelId: string }) {
  const index = useActiveIndex(active);
  const current = rows[index] ?? rows[0];
  return (
    <div id={panelId} role="tabpanel" aria-labelledby={`${panelId}-tab-${index}`} className={styles.caption}>
      <div key={current.key} className={styles.captionCopy}>
        <p className={styles.sub}>{current.sub ?? current.name}</p>
        <p className={styles.readout}>
          {current.readout[0]}
          <span aria-hidden> · </span>
          {current.readout[1]}
        </p>
        {current.summary && <p className={styles.summary}>{current.summary}</p>}
        {current.href && (current.external ? (
          <a className={styles.view} href={current.href} target="_blank" rel="noreferrer">{cn ? "查看项目" : "View project"}</a>
        ) : (
          <Link className={styles.view} href={current.href}>{cn ? "查看项目" : "View project"}</Link>
        ))}
      </div>
    </div>
  );
}

export function CatalogueIndex({ rows }: { rows: CatalogueRow[] }) {
  const cn = useLocale() === "cn";
  const [active] = useState(createActive);
  const panelId = useId();
  const plate = useRef<HTMLDivElement>(null);
  const warm = useInView(plate, { once: true, margin: "400px 0px" });
  const seen = useInView(plate, { amount: 0.15 });
  if (!rows.length) return null;

  return (
    <div className={styles.catalogue}>
      {/* ── The stage ── */}
      <div ref={plate} className={`group/preview ${styles.stage}`}>
        <div className={styles.layers}>
          {rows.map((row, i) => (
            <Layer key={row.key} row={row} i={i} active={active} warm={warm} inView={seen} />
          ))}
        </div>
        <StageLink rows={rows} active={active} cn={cn} />
      </div>

      {/* ── The dock and the chosen entry's words ── */}
      <div className={styles.bar}>
        <div className={styles.dock} role="tablist" aria-label={cn ? "选择项目" : "Choose a project"} onKeyDown={(event) => {
          const index = active.get();
          let next = index;
          if (event.key === "ArrowRight") next = (index + 1) % rows.length;
          else if (event.key === "ArrowLeft") next = (index - 1 + rows.length) % rows.length;
          else if (event.key === "Home") next = 0;
          else if (event.key === "End") next = rows.length - 1;
          else return;
          event.preventDefault();
          active.set(next);
          event.currentTarget.querySelectorAll<HTMLButtonElement>('[role="tab"]')[next]?.focus();
        }}>
          {rows.map((row, i) => (
            <DockItem key={row.key} row={row} i={i} active={active} panelId={panelId} />
          ))}
        </div>
        <Caption rows={rows} active={active} cn={cn} panelId={panelId} />
      </div>
    </div>
  );
}
