"use client";

import { useId, useState } from "react";
import { Plus } from "lucide-react";
import styles from "./PastWorkCards.module.css";

type PastWorkItem = { client: string; role: string; period: string };
type StudyProps = { alternate: boolean };

// Each drawing has a second state when its project notes are open.
function Truss({ alternate }: StudyProps) {
  const member = alternate ? "M222 80L180 142" : "M138 80L180 142";
  const middle = alternate ? 201 : 159;
  return (
    <>
      <g className={styles.guide}>
        <path d="M54 124V40M306 124V40M35 160H325M43 50H317" />
        <path d="M50 54l8-8M302 54l8-8" className={styles.line} />
        {[54, 306].map(x => (
          <g key={x}>
            <path d={`M${x} 142l-11 16h22Z`} fill="#a9a9a9" />
            <path d={`M${x - 15} 161l-6 6m12-6-6 6m12-6-6 6m12-6-6 6m12-6-6 6m12-6-6 6`} />
          </g>
        ))}
      </g>
      <path d="M54 142L96 80H264L306 142Z" fill="#212121" stroke="#ddd" strokeWidth="3" />
      <path d="M96 80V142M138 80V142M180 80V142M222 80V142M264 80V142M96 80L138 142M138 80L180 142L222 80M264 80L222 142"
        stroke="#888" strokeWidth="2.6" />
      <path d={member} stroke="#fff" strokeWidth="5" />
      {[54, 96, 138, 180, 222, 264, 306].map(x => (
        <g key={x} stroke="white" strokeWidth="2" fill="#161616">
          <circle cx={x} cy="142" r="3.5" />
          {x !== 54 && x !== 306 && <circle cx={x} cy="80" r="3.5" />}
        </g>
      ))}
      <path d={`M${middle} 119L180 182`} className={styles.flow} />
      <g transform={`translate(${middle} 111)`}>
        <circle r="13" fill="#222" stroke="#bbb" />
        <path d="M-6 0H6M0-6V6" stroke="white" strokeWidth="2" />
      </g>
      <path d="M108 190H252" className={styles.line} />
      <circle cx="108" cy="190" r="5" fill="#aaa" />
      <circle cx="180" cy="190" r="8" fill="#202020" stroke="#ddd" />
      <circle cx="180" cy="190" r="3" fill="white" />
      <circle cx="252" cy="190" r="11" fill="white" />
      <path d="M247 190l3 3 7-7" stroke="#161616" strokeWidth="2" />
    </>
  );
}

function Wheel({ x, radius }: { x: number; radius: number }) {
  return (
    <g transform={`translate(${x} ${190 - radius})`}>
      <circle r={radius} fill="#1c1c1c" stroke="#aaa" strokeWidth="4" />
      <circle r={radius - 5} stroke="#555" />
      <g className={styles.spokes} stroke="#686868">
        {Array.from({ length: 10 }, (_, i) => (
          <path key={i} transform={`rotate(${i * 18})`} d={`M0 ${5 - radius}V${radius - 5}`} />
        ))}
      </g>
      <circle r="6" fill="#ddd" stroke="#1b1b1b" strokeWidth="2" />
    </g>
  );
}

function CargoBike({ alternate }: StudyProps) {
  return (
    <>
      <path d="M22 193H338M33 202H125M144 202H227" className={styles.guide} />
      <Wheel x={66} radius={31} />
      <Wheel x={278} radius={40} />
      <path d="M32 149a36 36 0 0 1 68 4m144-32a45 45 0 0 1 78 27" stroke="#646464" strokeWidth="3" />
      <g stroke="#e5e5e5" strokeWidth="4.6">
        <path d="M66 159L81 119M77 130L99 151H208L235 80H280M208 151L278 150L230 96M192 151L178 70L171 65H156M178 70L196 62" />
        <path d="M190 136L222 120" />
      </g>
      <path d="M226 92L237 68" stroke="#939393" strokeWidth="4" />
      <path d="M214 64H248Q253 64 250 71H237L229 68H214Z" fill="#eee" />
      <rect x="154" y="61" width="17" height="7" rx="3" fill="#aaa" />
      <path d="M174 65Q167 82 176 105" className={styles.line} />
      <path d="M208 140L278 145A6 6 0 0 1 278 157L208 162Z" fill="#202020" stroke="#787878" />
      <circle cx="208" cy="151" r="11" fill="#343434" stroke="#ccc" />
      <path d="M208 151L218 165H225" stroke="#ddd" strokeWidth="2.5" />
      <rect x="212" y="97" width="11" height="32" rx="3" transform="rotate(20 217 113)" fill="white" />
      {alternate ? (
        <g stroke="#333">
          <rect x="102" y="76" width="37" height="35" fill="#ccc" />
          <rect x="139" y="67" width="27" height="44" fill="#888" />
          <path d="M117 77h7v16h-7zM150 67h5v11h-5Z" fill="white" />
        </g>
      ) : (
        <g stroke="#999" strokeWidth="1.5" className={styles.load}>
          {[108, 132, 156].map(x => <path key={x} d={`M${x} 62v24m-5-5 5 5 5-5`} />)}
        </g>
      )}
      <path d="M81 97H177L174 144H105Z" fill="#dedede" />
      <path d="M81 97H177L176 105H85Z" fill="#999" />
      <path d="M108 108l9 31M128 108l4 31M149 108v31M165 108l-2 31" stroke="#aaa" strokeWidth="2" />
    </>
  );
}

function Prism({ alternate }: StudyProps) {
  return (
    <g transform={alternate ? "translate(360 0) scale(-1 1)" : undefined}>
      <circle cx="151" cy="118" r="93" className={styles.guide} strokeDasharray="1 5" />
      <path d="M147 38L219 171H73Z" fill="#3e3e3e" stroke="#bbb" />
      <path d="M147 38L132 145L73 171Z" fill="#8b8b8b" />
      <path d="M147 38L132 145L219 171Z" fill="#252525" stroke="#bbb" />
      <path d="M147 38L219 171H73Z" stroke="#eee" strokeWidth="1.5" />
      <path d="M24 132L108 108L188 117" stroke="white" strokeWidth="2.5" />
      {[54, 120, 186].map((y, index) => (
        <g key={y}>
          <path d={`M188 117L270 ${y}`} stroke="#c5c5c5" strokeWidth="1.5" />
          <path d={`M188 117L270 ${y}`} className={styles.beam} style={{ animationDelay: `${index * 100}ms` }} />
          <g transform={`translate(284 ${y})`} stroke="#aaa">
            <path d="M-19-10L0-20L19-10V10L0 20L-19 10Z" fill="#555" />
            <path d="M-19-10L0-20L19-10L0 0Z" fill={index === 1 ? "white" : "#c2c2c2"} />
            <path d="M19-10V10L0 20V0Z" fill="#262626" />
          </g>
        </g>
      ))}
      <path d="M284 74V100M284 140V166" className={styles.line} />
    </g>
  );
}

function Ship({ alternate }: StudyProps) {
  return (
    <g transform={alternate ? "translate(360 0) scale(-1 1)" : undefined}>
      <g className={styles.guide}>
        {[44, 70, 96].map(r => <circle key={r} r={r} cx="215" cy="118" />)}
        <path d="M215 22V214M116 118H314" />
      </g>
      <path d="M215 118L280 49" stroke="#888" className={styles.scan} />
      <path d="M30 172H330M70 187H241M115 197H276" className={styles.guide} />
      <path d="M32 180H145M190 180H318" className={styles.flow} />
      <path d="M59 92V74H77M288 74H306V92M59 164V182H77M288 182H306V164" stroke="#f3f3f3" strokeWidth="2" />
      <circle cx="255" cy="60" r="3" fill="white" />
      <g className={styles.ship}>
        <path d="M71 139H240L250 131H293L269 170H85Z" fill="#e7e7e7" />
        <path d="M80 158H276L269 170H85Z" fill="#777" />
        <path d="M91 139V100H130V107H122V139M99 99V87H107V99M116 99V82" fill="#c1c1c1" stroke="#c1c1c1" strokeWidth="2" />
        <path d="M95 106h28M95 115h23m-23 7h23m-23 7h23" stroke="#333" strokeDasharray="4 3" strokeWidth="3" />
        {[134, 162, 190, 218, 246].map((x, i) => (
          <g key={x} transform={`translate(${x} ${i === 4 ? 111 : 119})`}>
            <rect width="26" height="18" fill="#676767" />
            {(i === 1 || i === 2) && <rect width="26" height="18" y="-20" fill="#aaa" />}
            <path d="M4 4h20M4 9h20M4 14h20" stroke="#555" strokeDasharray="2 2" strokeWidth="5" />
          </g>
        ))}
        <path d="M88 147H137M257 142H271" stroke="#333" strokeDasharray="2 4" strokeWidth="3" />
      </g>
    </g>
  );
}

function ColdCase({ alternate }: StudyProps) {
  return (
    <>
      <path d="M98 114L180 157V214L98 171Z" fill="#bebebe" />
      <path d="M180 157L262 114V171L180 214Z" fill="#5a5a5a" />
      <path d="M98 114L180 71L262 114L180 157Z" fill="#f1f1f1" />
      <path d="M113 144v22M123 149v22M133 154v22M143 159v22M211 158v23M221 153v23M231 148v23M241 143v23" stroke="#484848" strokeWidth="3" />
      <path d="M115 114L180 80L245 114L180 148Z" fill="#292929" />
      {[[156, 114], [180, 102], [204, 114], [180, 126]].map(([x,y]) => (
        <g key={`${x}-${y}`} transform={`translate(${x} ${y})`}>
          <path d="M-10 0V-9H10V0C10 8-10 8-10 0" fill="#888" />
          <ellipse cy="-9" rx="10" ry="5.2" fill="#ddd" />
          <ellipse cy="-9" rx="5" ry="2.7" fill="#777" />
        </g>
      ))}
      <g className={styles.lid} data-shut={alternate}>
        <path d="M98 64L180 21L262 64V75L180 118L98 75Z" fill="#494949" />
        <path d="M98 64L180 21L262 64L180 107Z" fill={alternate ? "#eee" : "#292929"} stroke="#bebebe" />
        <path d="M98 64L180 107V118L98 75Z" fill="#888" />
        <g transform="translate(180 64) scale(1 .55)" stroke={alternate ? "#292929" : "#eee"} strokeWidth="2">
          {[0, 60, 120].map(a => <path key={a} d="M-25 0H25M-22-7L-15 0L-22 7M22-7L15 0L22 7" transform={`rotate(${a})`} />)}
        </g>
      </g>
      <path d="M75 93H52V181H75M285 93H307V181H285" className={styles.guide} strokeDasharray="2 4" />
      <circle cx="52" cy="137" r="4" fill="#aaa" />
      <circle cx="307" cy="137" r="4" fill="#aaa" />
    </>
  );
}

function Canvas({ alternate }: StudyProps) {
  const curve = alternate ? "M112 96C154 90 104 168 158 130S204 162 228 107" : "M110 150C127 146 152 56 161 95S125 174 197 121L228 107";
  return (
    <g transform="rotate(-8 173 122)">
      <rect x="76" y="42" width="206" height="157" rx="6" stroke="#565656" fill="#292929" />
      <rect x="70" y="36" width="206" height="157" rx="6" stroke="#838383" fill="#424242" />
      <rect x="64" y="30" width="206" height="157" rx="6" fill="#e9e9e9" />
      <path d="M85 52H144M85 61H105" stroke="#999" strokeWidth="3" />
      <path d={curve} className={styles.brush} stroke="#161616" pathLength={1} strokeWidth="8" />
      <g transform="translate(228 107) rotate(-30)">
        <path d="M0 0L18-7H106Q114 0 106 7H18Z" fill="#1a1a1a" stroke="#bbb" />
        <path d="M0 0L18-7V7ZM83-7H87V7H83Z" fill="#aaa" />
        <path d="M20-4H102" stroke="#777" strokeWidth="2" />
      </g>
      <g transform="rotate(8 81 126)">
        <rect x="50" y="79" width="30" height="100" rx="14" fill="#111" stroke="#555" />
        {[ "#555", "#aaa", "#fff" ].map((tone, i) => (
          <circle key={tone} r="7" cx="65" cy={94 + i * 23} fill={tone} />
        ))}
        <path d="M60 163H70M65 158V168" stroke="white" strokeWidth="1.5" />
      </g>
    </g>
  );
}

// The experience panel reuses this illustration independently of the gallery.
export function ColdCaseStudy() {
  return (
    <svg className={styles.drawing} viewBox="0 0 360 240" fill="none" aria-hidden="true">
      <ColdCase alternate={false} />
    </svg>
  );
}

const STUDIES: ReadonlyArray<readonly [RegExp, (props: StudyProps) => React.JSX.Element]> = [
  [/vulcan/i, Truss],
  [/edison/i, CargoBike],
  [/refracted/i, Prism],
  [/jiao tong|交通/i, Ship],
  [/cdc/i, ColdCase],
  [/xing/i, Canvas],
];

function Project({ item, index }: { item: PastWorkItem; index: number }) {
  const [open, setOpen] = useState(false);
  const id = useId();
  const Study = STUDIES.find(([pattern]) => pattern.test(item.client))?.[1] ?? STUDIES[index % STUDIES.length][1];

  return (
    <article className={styles.card}>
      <div className={styles.face}>
        <div className={styles.stage}>
          <svg className={styles.drawing} viewBox="0 0 360 240" fill="none" aria-hidden="true" focusable="false">
            <Study alternate={open} />
          </svg>
        </div>
        <h3>
          <button
            type="button"
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-controls={id}
            className={styles.caption}
          >
            {item.client}
            <span className={styles.control} aria-hidden><Plus size={16} strokeWidth={1.5} /></span>
          </button>
        </h3>
      </div>
      <div className={styles.details} id={id} aria-hidden={!open}>
        <div>
          <p>{item.role}</p>
          <p className={styles.period}>{item.period}</p>
        </div>
      </div>
    </article>
  );
}

export function PastWorkCards({ cn, items }: { cn: boolean; items: ReadonlyArray<PastWorkItem> }) {
  return (
    <div className={styles.grid} role="group" aria-label={cn ? "项目插图与经历" : "Project illustrations and roles"}>
      {items.map((item, index) => (
        <Project key={item.client} item={item} index={index} />
      ))}
    </div>
  );
}
