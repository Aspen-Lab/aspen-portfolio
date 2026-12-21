import { CornerUpRight, Volume2 } from "lucide-react";
import { useId } from "react";
import s from "./VisionCover.module.css";

const route = "M555 415V288Q555 270 573 270H787Q805 270 805 252V155";

// A navigation concept for the wearable. The schematic has no real street data.
export function VisionCover({ cn }: { cn: boolean }) {
  const id = useId();
  return (
    <div className={s.map}>
      <svg viewBox="0 0 1000 562.5" width="100%" height="100%" fill="none">
        <defs>
          <pattern id={id} width="250" height="190" x="55" y="80" patternUnits="userSpaceOnUse">
            <g fill="#e0e0df">
              <rect x="7" y="7" width="89" height="81" rx="6" />
              <rect x="109" y="7" width="134" height="81" rx="6" />
              <rect x="7" y="101" width="156" height="82" rx="6" />
              <rect x="176" y="101" width="67" height="82" rx="6" />
            </g>
            <path d="M20 76V21H82 M125 74V23H161V53H225 M23 125H83V160H143V132 M190 118H230V166" stroke="#d3d4d3" strokeWidth="12"/>
          </pattern>
        </defs>
        <g transform="rotate(-14 665 290)">
          <rect x="-100" y="-240" width="1340" height="1120" fill={`url(#${id})`} />
          <path d="M265 -200Q310 105 472 250T701 724" stroke="#fff" strokeWidth="26" />
          <path d="M1000 -60Q827 186 974 350T984 710" stroke="white" strokeWidth="92" />
          <path d="M1000 -60Q827 186 974 350T984 710" stroke="#c4d2d8" strokeWidth="63" />
          <path d="M455 270H1100M555 250V700M805 30V380" stroke="white" strokeWidth="20" />
          <rect x="676" y="286" width="115" height="160" rx="9" fill="#cedaca" />
          <path d="M676 301L790 429M792 328L676 408" stroke="#f5f6ef" strokeWidth="5" />
          <path d={route} stroke="white" strokeWidth="26" />
          <path d={route} stroke="currentColor" strokeWidth="14" strokeLinecap="round" />
          <circle cx="805" cy="155" r="18" fill="white" stroke="#191a1b" strokeWidth="10" />
          <circle cx="555" cy="415" r="72" fill="currentColor" fillOpacity=".12" stroke="currentColor" strokeOpacity=".25" />
          <circle cx="555" cy="415" r="38" fill="currentColor" stroke="white" strokeWidth="6"/>
          <path d="M555 393L573 433 555 425 537 433Z" fill="white" />
        </g>
      </svg>
      <div className={s.directions}>
        <div className={s.turn}>
          <CornerUpRight />
          <span><b>50 m</b>{cn ? "前方右转" : "Turn right"}</span>
        </div>
        <div className={s.audio}>
          <Volume2 />
          <svg viewBox="0 0 192 36" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round">
            {[2,4,8,3,5,12,16,9,6,11,8,4,2,6,12,7,5,2,3,6,10,15,11,7,9,5,4,3,5,7,3,2].map((h, i) => (
              <path key={i} d={`M${3 + i * 6} ${18 - h}v${h * 2}`} />
            ))}
          </svg>
        </div>
      </div>
    </div>
  );
}
