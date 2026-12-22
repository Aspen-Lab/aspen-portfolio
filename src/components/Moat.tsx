"use client";

import { useId, useRef, useState } from "react";
import { useLocale } from "next-intl";
import { Plus, Star } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { combos, type Combo } from "@/lib/work";
import { Icon } from "./Icon";
import styles from "./Moat.module.css";

function Diagram({ kind }: { kind: Combo["key"] }) {
  switch (kind) {
    case "vendors":
      return (
        <g strokeWidth="3.2" strokeDasharray="2.6 2.4">
          <path d="M1 27H101" stroke="#888" strokeWidth="19" />
          <path d="M1 54H101" stroke="#363636" strokeWidth="19" />
          <path className={styles.reveal} d="M1 54H61" stroke="currentColor" strokeWidth="19" />
        </g>
      );
    case "identity":
      return (
        <g transform="translate(50 40) rotate(-90)" strokeWidth="6.5">
          <circle r="34" stroke="#3b3b3b" />
          <circle r="23" stroke="#3b3b3b" />
          <circle r="23" pathLength="100" stroke="#999" strokeDasharray="70 100" />
          <circle r="34" pathLength="100" stroke="currentColor" strokeDasharray="90 100" className={styles.gauge} />
          <path d="m0 -9 -6 6 13 12" strokeWidth="3.5" stroke="currentColor" />
        </g>
      );
    case "axel":
      // Ten columns, with one empty place in the final row.
      return (
        <path stroke="currentColor" strokeWidth="5.6" strokeDasharray="5.6 3.4"
          d="M7 9h90M7 18h90M7 27h90M7 36h90M7 45h90M7 54h90M7 63h90M7 72h81" />
      );
    case "awards":
      return (
        <>
          {["", "translate(100 0) scale(-1 1)"].map(flip => (
            <g key={flip} transform={flip}>
              <path d="M13 19Q2 58 54 71" stroke="#bbb" />
              {[0, 1, 2, 3, 4].map(i => (
                <path key={i} d="M13 27Q8 16 19 8Q19 18 13 27Z M12 32Q3 27 4 16Q11 22 12 32Z"
                  fill="currentColor" transform={`rotate(${-i * 16} 52 33)`} />
              ))}
            </g>
          ))}
          <Star x="35" y="22" width="30" height="30" fill="currentColor" strokeWidth="1" />
        </>
      );
    case "xing":
      return (
        <>
          {[34, 26, 18, 10, 2].map((y, i) => (
            <path key={y} d={`M50 ${y}l44 21-44 21-44-21Z`} fill={i === 4 ? "#eee" : "#191919"}
              stroke={i === 4 ? "#eee" : "#888"} strokeLinejoin="round" />
          ))}
          <path d="m30 23 13-6 7 9 13-6 8 4" stroke="#202020" strokeWidth="2" />
        </>
      );
    case "investing":
      return (
        <g transform="rotate(-18 50 40)">
          {[66, 59, 52, 45, 38, 31, 24, 17].map(y => (
            <ellipse key={y} cx="50" cy={y} rx="33" ry="10" fill={y === 17 ? "#eee" : "#191919"} stroke="#ccc" />
          ))}
          <ellipse cx="50" cy="17" rx="26" ry="6" stroke="#555" />
        </g>
      );
  }
}

function Highlight({ item, locale }: { item: Combo; locale: "en" | "cn" }) {
  const [open, setOpen] = useState(false);
  const control = useRef<HTMLButtonElement>(null);
  const id = useId();
  const { link } = item;

  return (
    <li className={styles.cell} data-open={open} onKeyDown={event => {
      if (event.key === "Escape" && open) {
        setOpen(false);
        control.current?.focus();
      }
    }}>
      <h3>
        <button ref={control} type="button" aria-expanded={open} aria-controls={id} onClick={() => setOpen(!open)}>
          {item.title[locale]}<Plus size={16} aria-hidden />
        </button>
      </h3>
      <div className={styles.summary}>
        <div>
          <strong>{item.value}</strong>
          <p>{item.caption[locale]}</p>
        </div>
        <svg viewBox="0 0 100 80" fill="none" aria-hidden><Diagram kind={item.key} /></svg>
      </div>
      <div className={styles.detail} id={id} aria-hidden={!open} inert={!open}>
        <p>{item.detail[locale]}</p>
        {link && (
          <Link className="text-action" href={link.href}>
            {link.label[locale]}<Icon name="arrow-up-right" size="compact" />
          </Link>
        )}
      </div>
    </li>
  );
}

export function Moat() {
  const locale = useLocale() === "cn" ? "cn" : "en";
  return (
    <ul className={styles.highlights}>
      {combos.map(item => <Highlight key={item.key} item={item} locale={locale} />)}
    </ul>
  );
}
