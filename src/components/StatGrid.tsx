"use client";

import { useRef, type CSSProperties } from "react";
import { useInView } from "motion/react";
import { Icon } from "@/components/Icon";
import { AnimatedMetric } from "./AnimatedMetric";
import styles from "./StatGrid.module.css";

type Stat = {
  /** Big numeric / textual value, e.g. "70 → 90%" or "−40%". */
  value: string;
  /** What the figure measures, in plain type under it. */
  label: string;
  /** Optional small icon, set soft beside the entry number. */
  icon?: Parameters<typeof Icon>[0]["name"];
  /** Optional one-line caption beneath the label. */
  hint?: string;
};

type Props = {
  items: Stat[];
  /** Optional column count override. Defaults to items.length capped at 4. */
  cols?: 2 | 3 | 4;
};

/* AnimatedMetric handles counting and reduced motion for each value. */
export function StatGrid({ items, cols }: Props) {
  const c = cols ?? Math.min(items.length, 4);
  const root = useRef<HTMLUListElement>(null);
  const inView = useInView(root, { once: true, amount: 0.4 });

  return (
    <ul
      ref={root}
      className={styles.ledger}
      data-cols={c}
      data-lit={inView}
    >
      {items.map((s, i) => (
        <li key={s.label} className={styles.entry} style={{ ["--i" as string]: i } as CSSProperties}>
          {s.icon && (
            <span aria-hidden className={styles.icon}>
              <Icon name={s.icon} size="compact" />
            </span>
          )}
          <AnimatedMetric value={s.value} className={styles.value} />
          <div className={styles.text}>
            <p className={styles.label}>{s.label}</p>
            {s.hint && <p className={styles.hint}>{s.hint}</p>}
          </div>
        </li>
      ))}
    </ul>
  );
}
