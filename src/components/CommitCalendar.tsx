"use client";

import { useState } from "react";
import { siGithub } from "simple-icons";
import { Icon } from "./Icon";
import { useLocale } from "next-intl";
import activity from "@/data/commit-activity.json";
import workshop from "./Workshop.module.css";
import styles from "./CommitCalendar.module.css";

type Contrib = { date: string; count: number; level: 0 | 1 | 2 | 3 | 4 };

const PUBLIC_HANDLE = "Aspen-Lab";

/* Real activity: a dated snapshot of non-merge commits under Aspen's git
   identity across every local repo (personal + private + Aspen-Lab),
   written by scripts/commit-activity.mjs — Vercel can't see local repos,
   so the snapshot ships with the site. The window ends on the snapshot's
   `updated` day, never "today", so the claim stays true as it ages. */
const COUNTS: number[] = activity.counts;
const peak = Math.max(0, ...COUNTS);

function levelFor(count: number, peak: number): 0 | 1 | 2 | 3 | 4 {
  if (count === 0 || peak === 0) return 0;
  const r = count / peak;
  if (r >= 0.75) return 4;
  if (r >= 0.5) return 3;
  if (r >= 0.25) return 2;
  return 1;
}

function buildDays(): Contrib[] {
  const start = new Date(`${activity.start}T00:00:00Z`);
  return COUNTS.map((count, i) => {
    const date = new Date(start);
    date.setUTCDate(start.getUTCDate() + i);
    return {
      date: date.toISOString().slice(0, 10),
      count,
      level: levelFor(count, peak),
    };
  });
}

const days = buildDays();
const total = days.reduce((sum, day) => sum + day.count, 0);
const activeDays = days.filter((day) => day.count > 0).length;
const pad = new Date(activity.start).getUTCDay();
const weeks = Math.ceil((days.length + pad) / 7);
const cells = Array.from({ length: weeks * 7 }, (_, i) => days[i - pad] ?? null);

export function CommitCard({ title, link }: { title: string; link: string }) {
  const cn = useLocale() === "cn";
  const [day, setDay] = useState<Contrib | null>(null);
  const fmt = (date: string, year = false) => new Date(date).toLocaleDateString(cn ? "zh-CN" : "en", {
    year: year ? "numeric" : undefined, month: "short", day: "numeric", timeZone: "UTC",
  });
  const crossesYear = activity.start.slice(0, 4) !== activity.updated.slice(0, 4);
  const range = `${fmt(activity.start, cn || crossesYear)}–${fmt(activity.updated, !cn || crossesYear)}`;
  const summary = cn ? `单日最多 ${peak} 次` : `Peak of ${peak} commits in a day`;

  return (
    <div className={workshop.card}>
      <h3>
        <a
          href={`https://github.com/${PUBLIC_HANDLE}`}
          className={`text-action ${workshop.headingLink}`}
          target="_blank"
          rel="noreferrer"
          aria-label={`${title} · ${link}`}
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d={siGithub.path} /></svg>
          {title}
          <Icon name="arrow-up-right" size="control" />
        </a>
      </h3>
      <div className={styles.metrics}>
        <dl className={workshop.figures}>
          <div><dt>{cn ? "提交次数" : "Commits"}</dt><dd>{total.toLocaleString("en")}</dd></div>
          <div><dt>{cn ? "活跃天数" : "Active days"}</dt><dd>{activeDays}</dd></div>
        </dl>
        <div
          className={styles.calendar}
          style={{ gridTemplateColumns: `repeat(${weeks}, minmax(0, 1fr))` }}
          role="img"
          aria-label={cn ? `${range} 共 ${total} 次提交` : `${total} commits from ${range}`}
          onPointerLeave={() => setDay(null)}
        >
          {cells.map((cell, index) => cell ? (
            <i
              key={cell.date}
              data-level={cell.level}
              data-on={day === cell}
              onPointerEnter={(event) => { if (event.pointerType === "mouse") setDay(cell); }}
            />
          ) : <span key={`empty-${index}`} onPointerEnter={() => setDay(null)} />)}
        </div>
      </div>
      <p className={`${workshop.detail} ${styles.summary}`}>
        <span>{range}</span>
        <span aria-live="polite">
          {day
            ? (cn ? `${fmt(day.date)} · ${day.count} 次提交` : `${fmt(day.date)} · ${day.count} ${day.count === 1 ? "commit" : "commits"}`)
            : summary}
        </span>
      </p>
    </div>
  );
}
