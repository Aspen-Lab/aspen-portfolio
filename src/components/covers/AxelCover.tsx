import { useId } from "react";
import { ArrowRight, Plane, PlaneTakeoff } from "lucide-react";
import { Defs, Night } from "../AxelNight";
import s from "./AxelCover.module.css";

const sky = { x: 0, y: 0, w: 320, h: 180 };

// Reuse the case study's pixel night around the product's SEA → LAX result.
export function AxelCover({ cn }: { cn: boolean }) {
  const id = useId();
  return (
    <div className={s.search}>
      <svg className={s.sky} viewBox="0 0 320 180">
        <Defs id={id} clip={{ ...sky, r: 0 }} />
        <Night id={id} box={sky} moon={[286, 44, 12]} seed={7} amp={[45, 32]}
          clouds={[[269, 50, 34], [9, 74, 33], [256, 106, 36]]} />
      </svg>
      <div className={s.ticket}>
        <div className={s.head}>
          <PlaneTakeoff />
          {cn ? "阿拉斯加航空" : "Alaska Airlines"}
          <span>·</span>
          <span>{cn ? "直飞" : "Nonstop"}</span>
        </div>
        <div className={s.route}>
          <b>SEA</b>
          <span className={s.path}>
            <svg viewBox="0 0 180 32" fill="none">
              <path d="M3 28Q90 -13 177 28" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeDasharray="1 6" />
              <circle cx="3" cy="28" r="3" fill="currentColor" />
              <circle cx="177" cy="28" r="3" fill="currentColor" />
            </svg>
            <Plane />
          </span>
          <b>LAX</b>
          <span>7:05 AM</span>
          <span>{cn ? "2 小时 47 分" : "2h 47m"}</span>
          <span>9:52 AM</span>
        </div>
        <div className={s.fare}>
          <b>$149</b>
          <s>$189</s>
          <span>{cn ? "省 $40" : "$40 less"}</span>
          <strong>{cn ? "预订" : "Book"} <ArrowRight /></strong>
        </div>
      </div>
    </div>
  );
}
