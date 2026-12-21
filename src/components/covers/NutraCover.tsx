import { ChevronDown } from "lucide-react";
import { CATEGORIES, MONTHS, OVER_MONTH } from "../nutra/app/model";
import { NUTRA, nutraFont } from "../nutra/product";
import s from "./NutraCover.module.css";

// Keep the angular spans and stroke weights of the app's category chart.
function BudgetRing() {
  return (
    <svg viewBox="0 0 98 98" fill="none" strokeLinecap="round">
      {CATEGORIES.map(({ name, from, to, w, over }) => {
        const cap = w * 90 / (39 * Math.PI);
        const span = to - from - cap * 2;
        return (
          <circle key={name} cx="49" cy="49" r="39" pathLength="360"
            transform={`rotate(${from - 90 + cap} 49 49)`}
            stroke={over ? NUTRA.orange : NUTRA.green} strokeWidth={w}
            strokeDasharray={`${span} 360`} />
        );
      })}
    </svg>
  );
}

export function NutraCover({ cn }: { cn: boolean }) {
  return (
    <div className={`${s.budget} ${nutraFont.className}`}>
      <div className={s.spending}>
        <div className={s.top}>
          {cn ? "总支出" : "Total spending"}
          <span>{cn ? "每月" : "Monthly"}<ChevronDown /></span>
        </div>
        <div className={s.under}>{cn ? "剩余 $101" : "$101 under"}</div>
        <div className={s.note}>{cn ? "预算总计 $1,000" : "out of $1,000 budgeted"}</div>
        <div className={s.chart}>
          {MONTHS.map((m, i) => (
            <div key={m} className={s.column} data-over={i === OVER_MONTH}>
              <span />{cn ? (i + 3) + "月" : m}
            </div>
          ))}
        </div>
      </div>
      <div className={s.split}>
        {cn ? "支出分类" : "By category"}
        <div className={s.ring}>
          <BudgetRing />
          <div>$899<span>/ $1,000</span></div>
        </div>
      </div>
    </div>
  );
}
