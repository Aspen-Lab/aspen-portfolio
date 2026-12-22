import { useId } from "react";
import { NUTRA, nutraFont } from "../nutra/product";
import s from "./NutraCover.module.css";

// Nutra's Data tab example. Each unit in the 10 × 10 × 10 block is $1.
// The lifted layer holds $100. The nearest corner below it holds the last $1.
const budget = 1000;
const spent = 899;
const saved = budget - spent;

const ten = Array.from({ length: 10 }, (_, i) => i);
const tops = ten.flatMap(i => ten.map(j =>
  `M${16 * (i - j)} ${-8 * (i + j)}l-16-8 16-8 16 8Z`
)).join("");
const edge = ten.map(i => `M${16 * i} ${-8 * i}l16-8v18l-16 8Z`).join("");

function BudgetBlock() {
  const id = useId();
  const top = `#${id}-top`, row = `#${id}-row`;

  return (
    <svg className={s.block} viewBox="-180 -230 360 420" strokeLinejoin="round">
      <defs>
        <path id={top.slice(1)} d={tops} />
        <path id={row.slice(1)} d={edge} />
        <g id={`${id}-side`}>
          {ten.slice(1).map(i => <use key={i} href={row} y={(i - 1) * 18} />)}
        </g>
      </defs>
      {/* A floor trace follows the same projection as the unit grid. */}
      <path d="M0 177L-182 86 0-5 182 86Z" fill="none" stroke="#585651" strokeDasharray="2 4" />
      <path d="M0 166L-160 86 0 6 160 86Z" fill="#11100f" />
      <g stroke="#211f1c" strokeWidth="1.5">
        <use href={top} fill="#817f79" />
        <use href={`#${id}-side`} fill="#65635f" transform="scale(-1 1)" />
        <use href={`#${id}-side`} fill="#403f3c" />
        <path d="M0-16L16-8 0 0-16-8Z" fill={NUTRA.orange} />
        <path d="M0 0L16-8V10L0 18Z" fill="#bc5a0a" />
        <path d="M0 0L-16-8V10L0 18Z" fill="#f27c0f" />
      </g>
      <g className={s.savings} stroke="#743708" strokeWidth="1.3">
        <use href={row} fill="#b65407" />
        <use href={row} fill="#f27c0f" transform="scale(-1 1)" />
        <use href={top} fill={NUTRA.orange} />
        <path d="M-160-80L0 0 160-80M0 0v18" stroke="#ffd28c" fill="none" />
      </g>
    </svg>
  );
}

export function NutraCover({ cn }: { cn: boolean }) {
  return (
    <div className={`${s.cover} ${nutraFont.className}`} aria-hidden>
      <div className={s.panel}>
        <div className={s.readout}>
          <div className={s.title}>
            <svg viewBox="0 0 24 24" stroke="#211f1c" strokeWidth="1.25">
              <path fill={NUTRA.orange} d="M12 1 23 6.5 12 12 1 6.5Z" />
              <path fill="#f27c0f" d="M1 6.5 12 12V23L1 17.5Z" />
              <path fill="#bc5a0a" d="M23 6.5 12 12V23L23 17.5Z" />
            </svg>
            {cn ? "本月结余" : "Saved this month"}
          </div>
          <strong className={s.amount}><span>$</span>{saved}</strong>
          <div className={s.totals}>
            <div>{cn ? "支出" : "Spent"} <b>${spent}</b></div>
            <div>{cn ? "预算" : "Budget"} <b>${budget.toLocaleString("en-US")}</b></div>
          </div>
        </div>
        <BudgetBlock />
      </div>
    </div>
  );
}
