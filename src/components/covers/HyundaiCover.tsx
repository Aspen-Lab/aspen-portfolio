import { useId } from "react";
import { PRESETS } from "../hyundai/cluster/states";
import { CruiseChip, EgoCar, HmiIcon, OtherCar, SpeedSign } from "../hyundai/icons";
import { HMI, hmiFont } from "../hyundai/product";
import s from "./HyundaiCover.module.css";

const { speed, panel, limit, scene, ring } = PRESETS["hda-active"];

// The case study's 8:3 dashboard, recomposed for a 16:9 preview. Use the
// same instrument marks and vehicle geometry without mounting the simulator.
export function HyundaiCover() {
  const id = useId();
  return (
    <div className={`${s.cluster} ${hmiFont.className}`} lang="en" aria-hidden>
      <svg className={s.road} viewBox="0 0 1000 562.5" fill="none">
        <defs>
          <linearGradient id={`${id}-lane`} x1="0" y1="0" x2="0" y2="1">
            <stop stopColor={HMI.green} stopOpacity="0" />
            <stop offset=".36" stopColor={HMI.lane} />
            <stop offset=".7" stopColor={HMI.lane} />
            <stop offset="1" stopColor={HMI.green} stopOpacity="0" />
          </linearGradient>
          <linearGradient id={`${id}-edge`} x1="0" y1="0" x2="0" y2="1">
            <stop stopColor="#61e6b4" stopOpacity="0" />
            <stop offset=".5" stopColor="#61e6b4" stopOpacity=".3" />
            <stop offset="1" stopColor="#61e6b4" stopOpacity="0" />
          </linearGradient>
        </defs>

        <ellipse cx="500" cy="417" rx="123" ry="76" fill={HMI.haloOut} opacity=".65" />
        <ellipse cx="500" cy="417" rx="81" ry="50" fill={HMI.haloIn} />
        {["", "translate(1000 0) scale(-1 1)"].map((flip) => (
          <g key={flip} transform={flip}>
            <path d="M454 178H457L333 562H318Z" fill={`url(#${id}-lane)`} />
            <g stroke={`url(#${id}-edge)`} strokeWidth="1.8">
              {Array.from({ length: 9 }, (_, i) => (
                <path
                  key={i}
                  opacity={1 - i * .1}
                  transform={`translate(${-17 * i} ${-7 * i})`}
                  d="M318 140L304 293Q301 340 265 364L-20 554"
                />
              ))}
            </g>
          </g>
        ))}
        <g transform="translate(478 193)"><OtherCar w={44} color={HMI.white} /></g>
        <g transform="translate(355 220)"><OtherCar w={48} color={HMI.carAlt} /></g>
        <g transform="translate(638 306)"><OtherCar w={69} color={HMI.carAlt} /></g>
        {Array.from({ length: scene.bars }, (_, i) => (
          <rect key={i} x={472 - 7 * i} y={247 + 24 * i} width={56 + 14 * i} height="7" rx="3.5" fill={HMI.green} opacity={.6 + i * .13} />
        ))}
        <g transform="translate(446 353)"><EgoCar w={108} /></g>
      </svg>
      {panel.kind === "hda" && (
        <div className={s.status}>
          <SpeedSign limit={limit} compact />
          <span>HDA <span>{panel.sub}</span></span>
          {panel.icons.map(({ k, tone }) => <HmiIcon key={k} k={k} tone={tone} />)}
        </div>
      )}
      <div className={s.speed}>
        <CruiseChip color={HMI.green} />
        <span>{speed}</span>
        mph
      </div>
      <div className={s.ring}>{ring.label}</div>
    </div>
  );
}
