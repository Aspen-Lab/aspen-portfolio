"use client";

import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import { useLocale } from "next-intl";
import { useInView } from "motion/react";
import { Link } from "@/i18n/navigation";
import { Icon } from "./Icon";
import { CoverDetail, StageMedia, Wordmark } from "./CatalogueMedia";
import styles from "./CatalogueIndex.module.css";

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

function navigateDock(event: KeyboardEvent<HTMLDivElement>) {
  const tabs = event.currentTarget.querySelectorAll<HTMLButtonElement>('[role="tab"]');
  const index = Array.from(tabs).findIndex(tab => tab === event.target);
  if (index < 0) return;
  const next = {
    ArrowLeft: (index + tabs.length - 1) % tabs.length,
    ArrowRight: (index + 1) % tabs.length,
    Home: 0,
    End: tabs.length - 1,
  }[event.key];
  if (next === undefined) return;
  event.preventDefault();
  tabs[next].focus();
}

function ProjectTitle({ text, cn }: { text: string; cn: boolean }) {
  // Use the same italic accent as the homepage motto.
  const split = text.lastIndexOf(" ");
  if (cn || split < 0) return text;
  return <>{text.slice(0, split)} <em>{text.slice(split + 1)}</em></>;
}

const twoDigits = (value: number) => String(value).padStart(2, "0");

export function CatalogueIndex({ rows, title }: { rows: CatalogueRow[]; title: string }) {
  const cn = useLocale() === "cn";
  const id = useId();
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const pending = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const plate = useRef<HTMLDivElement>(null);
  const seenWell = useInView(plate, { amount: 0.45 });
  const cancelPreview = () => clearTimeout(pending.current);
  useEffect(() => cancelPreview, []);

  if (!rows.length) return null;
  const current = rows[index];
  const choose = (next: number) => {
    cancelPreview();
    setIndex((next + rows.length) % rows.length);
  };
  const playbackLabel = paused
    ? (cn ? "继续自动切换项目" : "Resume slideshow")
    : (cn ? "暂停自动切换项目" : "Pause slideshow");
  const action = cn ? "查看项目" : "View project";

  return (
    <div className={styles.catalogue} data-inview={seenWell} data-paused={paused}>
      <header className={styles.header}>
        <h2 id="work-title" className="type-section type-editorial text-ink">{title}</h2>
        <div className={styles.controls}>
          <span className={styles.count} aria-hidden>
            <span>{twoDigits(index + 1)}</span> / {twoDigits(rows.length)}
          </span>
          <button type="button" onClick={() => choose(index - 1)} aria-label={cn ? "上一个项目" : "Previous project"}>
            <Icon name="arrow-left" size="control" />
          </button>
          <button type="button" className={styles.playback} aria-label={playbackLabel}
            title={playbackLabel} onClick={() => setPaused(value => !value)}>
            <svg viewBox="0 0 40 40" fill="none" stroke="currentColor" aria-hidden>
              <circle cx="20" cy="20" r="18.5" opacity=".22" />
              {/* The visible stroke is the clock. CSS also pauses it offscreen. */}
              <circle key={current.key} cx="20" cy="20" r="18.5" pathLength="1"
                className={styles.progress} onAnimationEnd={() => choose(index + 1)} />
            </svg>
            <Icon name={paused ? "play" : "pause"} size="compact" />
          </button>
          <button type="button" onClick={() => choose(index + 1)} aria-label={cn ? "下一个项目" : "Next project"}>
            <Icon name="arrow-right" size="control" />
          </button>
        </div>
      </header>

      <div className={styles.dock} role="tablist" aria-label={cn ? "选择项目" : "Choose a project"}
        onKeyDown={navigateDock}>
        {rows.map((row, i) => (
          <button key={row.key} type="button" role="tab" id={`${id}-tab-${i}`}
            aria-controls={`${id}-panel`} aria-selected={i === index} aria-label={row.name}
            aria-describedby={row.sub ? `${id}-sub-${i}` : undefined}
            tabIndex={i === index ? 0 : -1} className={styles.item}
            onPointerEnter={event => {
              if (event.pointerType !== "mouse" || event.currentTarget.parentElement?.matches(":has(:focus-visible)")) return;
              cancelPreview();
              pending.current = setTimeout(() => choose(i), 120);
            }}
            onPointerLeave={cancelPreview} onFocus={() => choose(i)} onClick={() => choose(i)}>
            <span className={styles.symbol}><CoverDetail project={row.key} /></span>
            <span className={styles.name}>{row.name}</span>
            {row.sub && <span id={`${id}-sub-${i}`} className="sr-only">{row.sub}</span>}
          </button>
        ))}
      </div>

      <div ref={plate} className={styles.panel} role="tabpanel" id={`${id}-panel`}
        aria-labelledby={`${id}-tab-${index}`} data-project={current.key}>
        <Link href={current.href} className={styles.stage} aria-label={`${action} · ${current.name}`}
          aria-describedby={`${id}-details`}>
          <div key={current.key} className={styles.copy}>
            <div className={styles.logo} aria-hidden>
              <Wordmark project={current.key} name={current.name} />
            </div>
            <div className={styles.details} id={`${id}-details`}>
              <h3 className={styles.headline}><ProjectTitle text={current.coverLine} cn={cn} /></h3>
              <p className={styles.role}>{current.role}</p>
              <p className={styles.facts}>{current.category}<span>{current.when}</span></p>
            </div>
            <span className={styles.open}>{action}<Icon name="arrow-up-right" /></span>
          </div>
          <div className={styles.art} aria-hidden>
            {rows.map((row, i) => (
              <div key={row.key} className={styles.layer} data-active={i === index}>
                <StageMedia row={row} />
              </div>
            ))}
          </div>
        </Link>
      </div>
    </div>
  );
}
