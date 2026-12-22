import Image from "next/image";
import { PawPrint } from "lucide-react";
import s from "./PrintCovers.module.css";

type Shot = { src: string; sizes: string };

export function Bakerry({ src, sizes }: Shot) {
  return (
    <div className={s.case}>
      <svg viewBox="0 0 400 250" className={s.flower}>
        <g fill="#dfdfdf" transform="translate(200 125) rotate(11)">
          {Array.from({ length: 10 }, (_, i) => (
            <path key={i} d="M0 10C-105-184 89-208 0 10" transform={`rotate(${36 * i})`} />
          ))}
        </g>
      </svg>
      <div className={s.phone}>
        <Image alt="" src={src} sizes={sizes} fill />
      </div>
    </div>
  );
}

// An issue built around the pear engraving from Peer's original identity.
export function Peer({ src, sizes }: Shot) {
  return (
    <div className={s.brief}>
      <div className={s.paper}>
        <div className={s.masthead}>Peer</div>
        <div className={s.engraving}>
          <Image alt="" src={src} fill sizes={sizes} />
        </div>
        <div className={s.headline}>Converging Paradigms</div>
        <svg viewBox="0 0 216 40" stroke="#777" strokeWidth="1.4">
          {[0, 75, 150].map((x) => (
            <path key={x} transform={`translate(${x})`} strokeDasharray="5 1 11 1 4 1 7 1"
              d="M0 1h66M0 5h66M0 9h66M0 13h42M0 21h66M0 25h66M0 29h56" />
          ))}
        </svg>
      </div>
    </div>
  );
}

// One continuous die-cut edge. The corners and perforations scale together.
const stampEdge = "M0 0" + "h2a3 3 0 0 0 6 0h2".repeat(18)
  + "v2a3 3 0 0 0 0 6v2".repeat(20)
  + "h-2a3 3 0 0 0-6 0h-2".repeat(18)
  + "v-2a3 3 0 0 0 0-6v-2".repeat(20) + "Z";

export function Pado({ src, sizes }: Shot) {
  return (
    <div className={s.journal}>
      <div className={s.stamp}>
        <svg viewBox="0 0 180 200" fill="#f4f4f4"><path d={stampEdge} /></svg>
        <div className={s.portrait}>
          <Image alt="" src={src} sizes={sizes} fill />
        </div>
        <div className={s.imprint}>Pado</div>
      </div>
      <svg viewBox="0 0 400 250" className={s.postmark} fill="none" stroke="currentColor">
        <g transform="translate(291 161) rotate(12)">
          <circle r="35" strokeWidth="2.5" />
          <circle r="29" strokeWidth="1.5" strokeDasharray="1.5 2.2" />
          <circle r="24" />
          <PawPrint x="-15" y="-15" width="30" height="30" fill="currentColor" strokeWidth=".75" />
          {[-12, -4, 4, 12].map((y) => (
            <path key={y} transform={`translate(41 ${y})`} strokeWidth="1.8"
              d="M0 0q12-6 24 0t24 0t24 0t24 0t24 0" />
          ))}
        </g>
      </svg>
    </div>
  );
}
