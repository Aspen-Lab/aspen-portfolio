import type { CSSProperties } from "react";
import styles from "./GameScene.module.css";

type Props = { cn: boolean; compact: boolean; playing: boolean };

const pine = "M-1 0V-6H-10V-8H-8V-10H-6V-13H-9V-15H-6V-18H-4V-20H-7V-22H-5V-25H-3V-29H-1V-34H1V-29H3V-25H5V-22H7V-20H4V-18H6V-15H9V-13H6V-10H8V-8H10V-6H1V0Z";

function Valley({ compact }: { compact: boolean }) {
  const spread = compact ? 1 : 2;
  return (
    <g shapeRendering="crispEdges">
      <g transform={`translate(${compact ? -101 : -172} 53)`}>
        <path fill="#d5d5d5" d="M-6-23H6V-21H10V-19H14V-16H17V-13H20V-9H22V-5H23V5H22V9H20V13H17V16H14V19H10V21H6V23H-6V21H-10V19H-14V16H-17V13H-20V9H-22V5H-23V-5H-22V-9H-20V-13H-17V-16H-14V-19H-10V-21H-6Z" />
        <path fill="#b6b6b6" d="M-20-8H-15V-13H-11V-9H-8V-3H-15V1H-20ZM-6-14H-2V-10H-6ZM9 5H14V10H9Z" />
        <path fill="#141414" d="M-48 6H-30V3H-18V6H-7V9H-48ZM-30 12H-3V15H-30ZM4 17H33V20H4Z" />
      </g>
      {[[9, 17], [-144, 62], [-52, 40], [55, 74], [109, 29], [144, 52]].map(([x, y]) => (
        <path key={x} transform={`translate(${x * spread} ${y})`} fill="#bababa" d="M-1-4H1V-1H4V1H1V4H-1V1H-4V-1H-1Z" />
      ))}
      <path fill="#787878" transform={`scale(${spread} 1)`} d="M-151 22h1v2h-1ZM-130 46h1v2h-1ZM-83 14h1v2h-1ZM-78 70h1v2h-1ZM-67 23h1v2h-1ZM-39 65h1v2h-1ZM-19 22h1v2h-1ZM-8 67h1v2h-1ZM29 35h1v2h-1ZM47 19h1v2h-1ZM76 50h1v2h-1ZM84 33h1v2h-1ZM101 70h1v2h-1ZM136 24h1v2h-1Z" />
      <g transform={`scale(${spread} 1)`}>
        <path fill="#505050" d="M-155 153V122H-142V112H-133V102H-128V96H-121V91H-116V96H-112V102H-102V100H-94V93H-86V88H-80V83H-74V77H-70V71H-64V66H-57V73H-52V78H-48V82H-43V88H-37V96H-34V100H-22V95H-15V90H-8V84H-2V91H5V98H12V102H19V98H23V90H28V85H35V78H41V73H46V69H50V62H56V57H61V64H67V71H72V77H77V84H84V89H90V95H99V89H106V84H112V77H118V84H123V92H128V99H139V106H146V119H155V164H136V196H-133V153Z" />
        <path fill="#888" d="M-94 93H-86V88H-80V83H-74V77H-70V71H-64V66H-57V73H-52V78H-48V82H-53V80H-58V75H-61V80H-65V85H-68V81H-71V86H-76V90H-81V94H-94ZM23 90H28V85H35V78H41V73H46V69H50V62H56V57H61V64H67V71H72V77H65V74H62V69H59V65H56V73H53V78H49V81H47V76H44V81H39V85H33V90H28V93H23Z" />
        <path fill="#363636" d="M-155 108H-150V112H-135V119H-129V125H-119V129H-111V124H-107V117H-99V112H-88V105H-82V111H-76V118H-64V123H-58V129H-41V123H-34V114H-25V108H-20V114H-11V119H-6V123H0V132H16V127H29V122H38V112H53V102H66V97H73V91H80V96H93V91H100V84H111V91H125V100H138V94H146V103H155V189H141V196H-136V189H-155Z" />
      </g>
      <g fill="#242424">
        {[-148, -134, -116, -98, -86, -64, -45, -35, -25, -14, -4, 7, 16, 26, 40, 51, 64, 78, 96, 111, 124, 137, 150].map((x, i) => (
          <path key={x} d={pine} transform={`translate(${x * spread} ${164 - Math.abs(x) * .28}) scale(${.6 + i % 4 * .24})`} />
        ))}
        <path d="M-155 116H-122V124H-93V130H-81V139H-62V148H-49V158H-31V164H-12V171H3V162H27V154H40V147H48V140H61V135H84V121H100V114H119V105H155V180H123V196H-133V185H-155Z" transform={`scale(${spread} 1)`} />
      </g>
      <path fill="#555" d="M-21 166H18V168H4V171H-1V173H12V176H24V181H-2V185H-16V189H22V193H39V196H-38V187H-26V183H-12V179H8V177H-9V174H-15V171H-5V168H-21Z" />
      <path fill="#969696" d="M-12 171H-7V173H-12ZM6 177H14V179H6ZM-21 188H-8V190H-21ZM-5 191H7V193H-5Z" />
      <g fill="#191919">
        {[[112, 1.85], [131, 2.65], [145, 1.48], [-145, 1.9], [-130, 3.2], [-107, 1.9], [-90, 1.35]].map(([x, size]) => (
          <path key={x} d={pine} transform={`translate(${x * spread} ${x < 0 ? 178 : 150}) scale(${size * .73} ${size})`} />
        ))}
      </g>
    </g>
  );
}

function Ledge({ x, y, width, flip }: { x: number; y: number; width: number; flip?: boolean }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -1 : 1} 1)`} shapeRendering="crispEdges">
      <path fill="#101010" d={`M0 0H${width}V${196 - y}H16V14H6V9H0Z`} />
      <path fill="#777" d={`M0 0H${width}V5H77V9H68V5H35V8H26V5H13V10H5V6H0Z`} />
      <path fill="#eee" d={`M0 0H${width}V2H0Z`} />
      <path fill="#424242" d="M20 11H25V16H20ZM34 10H41V13H34ZM51 8H56V12H51ZM70 14H76V17H70Z" />
      {width > 165 && <path fill="#424242" d="M104 10h22v3h-22ZM116 13h5v3h-5ZM137 8h4v3h-4ZM149 14h9v4h-9ZM164 8h12v3h-12ZM184 12h5v4h-5ZM197 9h9v3h-9Z" />}
    </g>
  );
}

function Explorer() {
  return (
    <g shapeRendering="crispEdges" fill="currentColor">
      <path fill="#bebebe" className={styles.scarf} d="M-5-15H-17V-19H-27V-16H-34V-11H-24V-14H-18V-10H-5Z" />
      <path fill="#161616" d="M-12-31H11V-15H5V-3H-10V-20H-12Z" />
      <path d="M-12-31H-9V-34H-4V-39H1V-34H8V-31H12V-28H15V-16H12V-13H-10V-16H-13V-25H-16V-29H-12Z" />
      <path fill="#191919" d="M-4-27H11V-24H13V-19H11V-17H-4V-19H-6V-24H-4Z" />
      <path d="M-1-24H2V-19H-1ZM7-24H10V-19H7Z" />
      <path fill="#a6a6a6" d="M-13-25H-9V-18H-13ZM-9-13H7V-9H-9Z" />
      <path d="M-8-9H6V-4H-8Z" />
      <path className={styles.boots} d="M-7-4H-2V0H-7ZM2-4H7V0H2Z" />
    </g>
  );
}

export function GameScene({ compact, cn, playing }: Props) {
  const start = compact ? -120 : -196;
  const launch = compact ? -66 : -98;
  const landing = compact ? 65 : 88;
  const edge = compact ? 155 : 310;
  const distance = compact ? 96 : 160;
  const motion = { "--start": `${start - landing}px`, "--launch": `${launch - landing}px` } as CSSProperties;
  return (
    <g transform={`translate(${compact ? 160 : 320} 0)`} className={styles.scene} data-playing={playing}>
      <Valley compact={compact} />
      <Ledge x={launch + 20} y={172} width={edge + launch + 20} flip />
      <Ledge x={landing - 28} y={142} width={edge - landing + 28} />
      <path d={`M${launch} 152Q${(launch + landing) / 2} -52 ${landing} 122`} fill="none"
        stroke="var(--color-mute)" strokeWidth="1.6" strokeLinecap="round" strokeDasharray="1 6" />
      <circle cx={launch} cy="152" r="3" fill="var(--color-ink)" />
      <g transform={`translate(${landing} 142)`}>
        <path className={styles.dust} fill="#fff" d="M-22-5h3v3h-3ZM-15-8h2v2h-2ZM14-6h3v3h-3ZM22-3h3v3h-3Z" />
        <g className={styles.advance} style={motion}>
          <g className={styles.hop}><Explorer /></g>
        </g>
      </g>
      <g transform="translate(0 219)" className={styles.states} textAnchor="middle">
        <path stroke="var(--color-line)" d={`M-${distance + 32} 0H${distance + 32}`} />
        <path stroke="var(--color-line)" strokeWidth="4" strokeDasharray="1 7" d={`M-${distance + 32} 0H${distance + 33}`} />
        {(cn ? ["待机", "奔跑", "跳跃"] : ["Idle", "Run", "Jump"]).map((name, i) => (
          <g key={name} className={[styles.idle, styles.run, styles.jump][i]} transform={`translate(${(i - 1) * distance} 0)`}>
            <path d="M0-6 6 0 0 6-6 0Z" fill="#141414" stroke="currentColor" />
            <path d="M0-5 5 0 0 5-5 0Z" />
            <text y="26">{name}</text>
          </g>
        ))}
      </g>
    </g>
  );
}
