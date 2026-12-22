"use client";

import { useMemo, useState, type KeyboardEvent } from "react";
import { CalendarDays } from "lucide-react";
import { siGithub } from "simple-icons";
import { Icon, outlineProps } from "./Icon";
import { useLocale } from "next-intl";
import activity from "@/data/commit-activity.json";
import workshop from "./Workshop.module.css";
import styles from "./CommitCalendar.module.css";

const PUBLIC_HANDLE = "Aspen-Lab";

/* scripts/commit-activity.mjs counts non-merge commits under Aspen's git
   identity across local repos, including private work. Keep the snapshot
   dates visible. The profile link is independent of the data. */
const { counts, start, updated } = activity;
const peak = Math.max(0, ...counts);
const total = counts.reduce((sum, count) => sum + count, 0);
const activeDays = counts.filter((count) => count > 0).length;
const pad = new Date(start).getUTCDay();
const weeks = Math.ceil((counts.length + pad) / 7);
const days = counts.map((count, index) => {
  const date = new Date(start);
  date.setUTCDate(date.getUTCDate() + index);
  const level = count === 0 ? 0 : Math.min(4, 1 + Math.floor(4 * count / peak));
  return { date, count, level };
});

function formatDate(cn: boolean, year: boolean) {
  return new Intl.DateTimeFormat(cn ? "zh-CN" : "en", {
    year: year ? "numeric" : undefined, month: "short", day: "numeric", timeZone: "UTC",
  });
}

const shortDate = { en: formatDate(false, false), cn: formatDate(true, false) };
const longDate = { en: formatDate(false, true), cn: formatDate(true, true) };

export function CommitCard({ title, link }: { title: string; link: string }) {
  const cn = useLocale() === "cn";
  const locale = cn ? "cn" : "en";
  const [day, setDay] = useState<number | null>(null);
  const [cursor, setCursor] = useState(() => counts.indexOf(peak));
  const crossesYear = start.slice(0, 4) !== updated.slice(0, 4);
  const first = (cn || crossesYear ? longDate : shortDate)[locale].format(new Date(start));
  const last = (!cn || crossesYear ? longDate : shortDate)[locale].format(new Date(updated));
  const range = `${first}–${last}`;

  const labels = useMemo(() => days.map(({ date, count }) => {
    const label = (crossesYear ? longDate : shortDate)[locale].format(date);
    return cn ? `${label} · ${count} 次提交` : `${label} · ${count} ${count === 1 ? "commit" : "commits"}`;
  }), [cn, crossesYear, locale]);

  // One tab stop for the calendar. Adjacent columns are one week apart.
  function navigate(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    let next: number;
    switch (event.key) {
      case "ArrowLeft": next = index - 7; break;
      case "ArrowRight": next = index + 7; break;
      case "ArrowUp": next = index - 1; break;
      case "ArrowDown": next = index + 1; break;
      case "Home": next = 0; break;
      case "End": next = days.length - 1; break;
      case "Escape": setDay(null); return;
      default: return;
    }
    event.preventDefault();
    const target = Math.max(0, Math.min(days.length - 1, next));
    const buttons = event.currentTarget.parentElement?.querySelectorAll("button");
    buttons?.[target]?.focus({ preventScroll: true });
  }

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
      <div className={workshop.readout}>
        <dl className={workshop.figures}>
          <div><dt>{cn ? "提交次数" : "Commits"}</dt><dd>{total.toLocaleString("en")}</dd></div>
          <div><dt>{cn ? "活跃天数" : "Active days"}</dt><dd>{activeDays}</dd></div>
        </dl>
        <div
          className={`${workshop.visual} ${styles.calendar}`}
          style={{ gridTemplateColumns: `repeat(${weeks}, minmax(0, 1fr))` }}
          role="group"
          aria-label={cn ? `${range} 每日提交次数` : `Daily commits, ${range}`}
          onPointerLeave={(event) => {
            if (event.pointerType === "mouse") setDay(null);
          }}
          onPointerCancel={() => setDay(null)}
          onBlur={() => setDay(null)}
        >
          {pad > 0 && <span aria-hidden="true" style={{ gridRow: `span ${pad}` }} />}
          {days.map((cell, index) => (
            <button
              type="button"
              key={index}
              aria-label={labels[index]}
              tabIndex={index === cursor ? 0 : -1}
              data-level={cell.level}
              data-on={day === index}
              onPointerEnter={() => setDay(index)}
              onPointerDown={(event) => {
                // Let a finger slide across the cells without blocking vertical page scroll.
                if (event.currentTarget.hasPointerCapture(event.pointerId)) {
                  event.currentTarget.releasePointerCapture(event.pointerId);
                }
              }}
              onPointerUp={(event) => {
                if (event.pointerType === "touch") event.currentTarget.focus({ preventScroll: true });
              }}
              onFocus={() => { setCursor(index); setDay(index); }}
              onClick={(event) => {
                event.currentTarget.focus({ preventScroll: true });
                setDay(index);
              }}
              onKeyDown={(event) => navigate(event, index)}
            />
          ))}
        </div>
      </div>
      <div className={workshop.detail}>
        <CalendarDays {...outlineProps("compact")} className={styles.dateIcon} />
        <span>{day === null ? range : labels[day]}</span>
        <span className={styles.legend} aria-hidden="true">
          0
          <span>{[0, 1, 2, 3, 4].map(level => <i key={level} data-level={level} />)}</span>
          {peak}
        </span>
        <span className="sr-only">{cn ? `单日最多 ${peak} 次提交` : `Peak of ${peak} commits in one day`}</span>
      </div>
    </div>
  );
}
