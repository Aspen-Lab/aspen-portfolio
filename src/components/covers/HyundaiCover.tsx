import { useId } from "react";
import { PRESETS } from "../hyundai/cluster/states";
import { HmiIcon, SpeedSign } from "../hyundai/icons";
import { hmiFont } from "../hyundai/product";
import s from "./HyundaiCover.module.css";

const { speed, limit, panel, ring, scene } = PRESETS["hda-active"];
const mint = "#67e8ac";

// A high rear view of the fastback. The same silhouette recedes into the
// other lanes, so the surrounding traffic has the same perspective.
function Fastback({ id }: { id: string }) {
  return (
    <g id={id}>
      <ellipse cy="138" rx="96" ry="15" fill="#050708" />
      <path d="M-84 96H84V138Q84 144 79 144H58V138H-58V144H-79Q-84 144-84 138Z" fill="#080a0b" />
      <path d="M-69 49Q-102 30-99 45Q-98 52-69 53M69 49Q102 30 99 45Q98 52 69 53" fill="#d2d6db" />
      {/* Silver flanks, arched roof and smoked glass */}
      <path d="M-77 135Q-88 130-86 95L-83 70L-64 25Q-57 6-37 3Q0-2 37 3Q57 6 64 25L83 70L86 95Q88 130 77 135Z" fill="#a5abb2" />
      <path d="M-85 86L-59 18Q-50 4-31 3Q0-1 31 3Q50 4 59 18L85 86L67 100H-67Z" fill="#f9fafb" />
      <path d="M-74 70L-62 26L-60 57ZM74 70L62 26L60 57Z" fill="#24282b" />
      <path d="M-51 11Q0 1 51 11L62 62Q61 73 53 75H-53Q-61 73-62 62Z" fill="#121518" />
      <path d="M-49 13Q0 4 49 13L53 29H-53Z" fill="#41484e" />
      <path d="M-55 35Q0 31 55 35L60 62H-60Z" fill="#252a30" />
      <path d="M-49 13L-31 10L-51 29H-53ZM-54 36L18 34L-22 62H-60Z" fill="#fff" opacity=".1" />
      <path d="M-67 65Q0 58 67 65L60 67H-60Z" fill="#e0e3e6" />
      <path d="M-28 68H28" stroke="#9b9fa2" strokeWidth="1.8" strokeDasharray="2 1.2" />
      {/* Deck lid, pixel light bar, plate recess and diffuser */}
      <path d="M-85 86L-64 70L-57 73H57L64 70L85 86L59 126H-59Z" fill="#d9dce1" />
      <path d="M-85 86L-56 77H56L85 86L76 94H-76Z" fill="#f6f7f8" />
      <path d="M-86 86Q0 81 86 86L84 98H-84Z" fill="#1c2125" />
      <path d="M-82 90H82" stroke="#91989f" strokeWidth="3.5" strokeDasharray="3.5 1.85" />
      <path d="M-82 90H-41M82 90H41" stroke="white" strokeWidth="4.8" strokeDasharray="3.5 1.85" />
      <path d="M-72 99H72L57 114H-57Z" fill="#eef0f2" />
      <path d="M-28 104H28L20 119H-20Z" fill="#a2a9af" />
      <path d="M-15 108H15V117H-15Z" fill="#eceff3" />
      <path d="M-86 109L-67 124H67L86 109L79 134L53 139H-53L-79 134Z" fill="#272c32" />
      <path d="M-68 135L-53 127H53L68 135Z" fill="#64696d" />
      <path d="M-79 121L-63 127M79 121L63 127" stroke="#dfe2e4" strokeWidth="1.6" />
    </g>
  );
}

// Two sets of fine shoulder lines and lane dividers in perspective.
const shoulders = Array.from({ length: 8 }, (_, i) =>
  `M${465 - i * 8} 145Q${402 - i * 11} 187 ${359 - i * 14} 263L${157 - i * 20} 563`
).join("");

function Highway({ car }: { car: string }) {
  return (
    <>
      <path fill="#131718" d="M456 145H544L861 563H139Z" />
      {["", "translate(1000 0) scale(-1 1)"].map((flip) => (
        <g key={flip} transform={flip}>
          <path stroke="#33393c" strokeWidth="1.4" d={shoulders} />
          <path fill="#72797b" d="M431 182H433L425 194H423ZM412 212H415L402 232H398ZM383 256H387L366 289H361ZM339 322H345L311 376H303ZM267 431H276L217 522H204Z" />
        </g>
      ))}
      <path fill="#142521" d="M477 145H523L672 563H328Z" />
      <path fill={mint} d="M477 145L328 563H319L475 145ZM523 145L672 563H681L525 145Z" />
      <g transform="translate(500 411)">
        <g className={s.sensor} stroke={mint}>
          <ellipse rx="164" ry="96" fill="#142521" strokeWidth="1.5" opacity=".35" />
          <ellipse rx="142" ry="82" strokeWidth="2" strokeDasharray="1.6 6" opacity=".5" />
        </g>
      </g>
      <use href={`#${car}`} transform="translate(500 161) scale(.26)" />
      <use href={`#${car}`} transform="translate(395 209) scale(.31)" opacity=".49" />
      <g className={s.traffic}>
        <use href={`#${car}`} transform="translate(680 387) scale(.44)" opacity=".54" />
      </g>
      {Array.from({ length: scene.bars }, (_, i) => (
        <rect key={i} x={470 - i * 7} y={218 + i * (16 + i * 2)} width={60 + i * 14}
          height={4 + i} rx="2" fill={mint} opacity={1 - .17 * i} />
      ))}
      <use href={`#${car}`} transform="translate(500 319)" />
    </>
  );
}

// Sweep 0–120 mph through 260 degrees. Every fifth notch is a ten.
const angle = (mph: number) => (mph / 120 - .5) * 260;
const ticks = Array.from({ length: 61 }, (_, i) => {
  const theta = angle(i * 2) * Math.PI / 180;
  const at = (r: number) => `${(r * Math.sin(theta)).toFixed(2)} ${(-r * Math.cos(theta)).toFixed(2)}`;
  return `M${at(133)}L${at(i % 5 === 0 ? 113 : 124)}`;
});
const tickCount = Math.floor(speed / 2) + 1;

function Instruments() {
  return (
    <>
      <g transform="translate(174 278)">
        <circle r="148" fill="#0b0c0d" />
        <path d="M-108.78 91.28A142 142 0 1 1 108.78 91.28" stroke="#41474a" strokeWidth="1.5" />
        <path d={ticks.slice(0, tickCount).join("")} stroke="#ecedee" strokeWidth="2.5" />
        <path d={ticks.slice(tickCount).join("")} stroke="#606668" strokeWidth="2.5" />
        <path transform={`rotate(${angle(speed)})`} d="M-5 -151H5L2 -103H-2Z" fill={mint} />
        <text x="-3" y="27" fill="white" fontSize="108" letterSpacing="-6">{speed}</text>
        <text y="71" fill="#e1e4e6" fontSize="32">mph</text>
        <text y="121" fill={mint} fontSize="23" fontWeight="600" letterSpacing="2">CRUISE</text>
      </g>
      <g transform="translate(826 278)">
        <circle r="148" fill="#0b0c0d" />
        <circle r="141" stroke="#474e51" strokeWidth="1.5" />
        <circle r="129" stroke={mint} strokeWidth="10" strokeDasharray="2.2 6" opacity=".7" />
        <circle r="115" stroke={mint} strokeWidth="3.5" />
        <g className={s.wheel}>
          <HmiIcon k="steering" tone={ring.tone} size={56} style={{ color: mint }} />
        </g>
        <text fill="white" fontSize="30" fontWeight="500">
          {ring.label.split(" ").map((word, i) => <tspan key={word} x="0" y={29 + i * 35}>{word}</tspan>)}
        </text>
      </g>
    </>
  );
}

export function HyundaiCover() {
  const car = useId();
  return (
    <svg className={`${s.cluster} ${hmiFont.className}`} viewBox="0 0 1000 562.5"
      lang="en" aria-hidden focusable="false" fill="none" textAnchor="middle">
      <defs><Fastback id={car} /></defs>
      <Highway car={car} />
      <Instruments />
      {panel.kind === "hda" && (
        <g className={s.status}>
          <rect x="269" y="48" width="462" height="76" rx="38" fill="#171c1e" stroke="#394744" strokeWidth="2" />
          <g transform="translate(292 60.5)"><SpeedSign limit={limit} size={40} compact /></g>
          <text x="430" y="95" fill="white" fontSize="26" fontWeight="600">
            HDA <tspan fontWeight="500" fill={mint}>{panel.sub}</tspan>
          </text>
          <path d="M522 65V107" stroke="#48514f" strokeWidth="1.5" />
          {panel.icons.map(({ k, tone }, i) => (
            <g key={k} transform={`translate(${541 + 44 * i} 69)`}>
              <HmiIcon k={k} tone={tone} size={34} style={{ color: mint }} />
            </g>
          ))}
        </g>
      )}
    </svg>
  );
}
