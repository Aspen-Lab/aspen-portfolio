import { useId } from "react";
import { CornerUpRight } from "lucide-react";
import s from "./VisionCover.module.css";

const levels = [3, 7, 5, 9, 12, 5, 8, 18, 25, 14, 8, 12, 6, 8, 17, 22, 14, 7, 12, 16, 9, 5, 8, 4];
const ticks = Array.from({ length: 120 }, (_, i) => {
  const a = i * Math.PI / 60;
  const point = (r: number) => [Math.sin(a) * r, Math.cos(a) * r].map(v => v.toFixed(1)).join(" ");
  return `M${point(195)}L${point(i % 5 ? 200 : 205)}`;
}).join("");

// A turn on a tilted street grid. Keep the route, arrow and walking
// direction in map coordinates so they stay aligned at small sizes.
function WalkingMap() {
  const clip = useId();
  return (
    <svg className={s.map} viewBox="-212 -212 424 424" fill="none">
      <defs><clipPath id={clip}><circle r="184" /></clipPath></defs>
      <path d={ticks} stroke="#868682" strokeWidth="1.5" />
      <g clipPath={`url(#${clip})`}>
        <circle r="184" fill="#dcddda" />
        <g transform="rotate(-17)">
          <path stroke="#f8f8f6" strokeWidth="6"
            d="M-175-180V200M-91-200V210M33-200V160M82-200V200M170-200V200M-200-133H200M-200-1H200M-200 52H200M-200 161H200" />
          <path stroke="#f8f8f6" strokeWidth="15"
            d="M-200-67H200M-200 109H200M-31-200V200M125-200V200M-135-200V200" />
          <path stroke="#cbccc8" strokeWidth="2" d="M-210 22H-96M-72-164H64M-62-133V-1M53 42V208M-66 16V204M-123 79H170M27-104H189M-171-34H35" />
          <path stroke="#202123" strokeWidth="9" strokeLinejoin="round" d="M-31 71V-51Q-31-67-15-67H123" />
          <circle cx="125" cy="-67" r="13" fill="#222" stroke="#fff" strokeWidth="5" />
          <g transform="translate(-31 71)">
            <g className={s.cursor}>
              <circle r="57" fill="#ff4d4715" stroke="#e64a42" strokeWidth="1.5" />
              <path d="M0-34L26 24L0 13L-26 24Z" fill="#f34340" stroke="#fff" strokeWidth="5" strokeLinejoin="round" />
            </g>
          </g>
        </g>
      </g>
      <circle r="184" stroke="#c4c5c0" />
    </svg>
  );
}

export function VisionCover({ cn }: { cn: boolean }) {
  return (
    <div className={s.stage}>
      <div className={s.hardware} />
      <WalkingMap />
      <div className={s.cue}>
        <CornerUpRight />
        <div className={s.turn}>
          <b>50 m</b>
          <span>{cn ? "前方右转" : "Turn right"}</span>
        </div>
        <svg className={s.wave} viewBox="0 0 148 56" stroke="#ed4642" strokeWidth="3.5" strokeLinecap="round">
          {levels.map((h, i) => <path key={i} d={`M${4 + i * 6} ${28 - h}v${2 * h}`} />)}
        </svg>
      </div>
    </div>
  );
}
