import { PRESETS } from "../hyundai/cluster/states";
import { CruiseChip, EgoCar, HmiIcon, OtherCar, SpeedSign } from "../hyundai/icons";
import { HMI, hmiFont } from "../hyundai/product";
import s from "./HyundaiCover.module.css";

const { speed, panel, limit, scene, ring } = PRESETS["hda-active"];

// The case study's 8:3 dashboard, recomposed for a 16:9 preview. Use the
// same instrument marks and vehicle geometry without mounting the simulator.
export function HyundaiCover() {
  return (
    <div className={`${s.cluster} ${hmiFont.className}`} lang="en" aria-hidden>
      <svg className={s.road} viewBox="0 0 1000 562.5" fill="none">
        <ellipse cx="500" cy="417" rx="123" ry="76" fill={HMI.haloOut} />
        <ellipse cx="500" cy="417" rx="81" ry="50" fill={HMI.haloIn} />
        {["", "translate(1000 0) scale(-1 1)"].map((flip) => (
          <g key={flip} transform={flip}>
            <path d="M455 184H458L334 563H323Z" fill={HMI.green} />
            <path d="M350 184L180 563" stroke={HMI.ambient2} strokeWidth="2" />
          </g>
        ))}
        <g transform="translate(478 193)"><OtherCar w={44} color={HMI.white} /></g>
        <g transform="translate(358 220)"><OtherCar w={48} color={HMI.carAlt} /></g>
        <g transform="translate(622 306)"><OtherCar w={69} color={HMI.carAlt} /></g>
        {Array.from({ length: scene.bars }, (_, i) => (
          <rect key={i} x={472 - 7 * i} y={247 + 24 * i} width={56 + 14 * i} height="7" rx="3.5" fill={i === scene.bars - 1 ? HMI.green : HMI.greenDim} />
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
