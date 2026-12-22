import type { CSSProperties } from "react";
import { siReact } from "simple-icons";
import styles from "./BuildScenes.module.css";

type SceneProps = { cn: boolean; compact?: boolean };

type BuildSceneProps = SceneProps & {
  kind: "frontend" | "email" | "backend";
  playing: boolean;
};

function Flow({ d, delay = 0 }: { d: string; delay?: number }) {
  return (
    <g fill="none">
      <path d={d} className={styles.connection} />
      <path d={d} pathLength="100" className={styles.packet} style={{ "--delay": delay + "ms" } as CSSProperties} />
    </g>
  );
}

// One illustration crops to the two aspect ratios of the component.
function Landscape({ narrow = false }: { narrow?: boolean }) {
  return (
    <svg
      x={narrow ? 8 : 14}
      y="38"
      width={narrow ? 108 : 256}
      height={narrow ? 94 : 112}
      viewBox="0 0 256 112"
      preserveAspectRatio="xMidYMid slice"
      overflow="hidden"
    >
      <rect width="256" height="112" fill="var(--color-mute)" />
      <circle cx="170" cy="31" r="19" fill="var(--color-ink)" />
      <path d="M0 73 37 55 55 57Q92 43 110 21H126Q152 51 197 64L231 53 256 64V112H0Z" fill="var(--color-raised)" />
      <path d="M82 45Q101 32 110 21H126Q136 33 153 44L130 34 134 42 119 31 111 39 112 33 96 45 101 36Z" fill="var(--color-ink)" />
      <path d="M0 51 47 69 74 65 124 79 162 71 199 72 256 44V112H0Z" fill="var(--color-well)" />
      <path d="M0 81H256V112H0Z" fill="var(--color-soft)" />
      <path d="M123 86h56m-42 6h58m-50 7h32" stroke="var(--color-ink)" strokeWidth="2" />
      <path d="M0 62 26 68 71 85 129 99 72 100 44 104 104 112H0ZM256 73 215 90 196 96 229 96 174 112H256Z" fill="var(--color-paper)" />
    </svg>
  );
}

function FrontendScene({ cn, compact }: SceneProps) {
  const place = cn ? "富士山" : "Mount Fuji";
  return (
    <>
      {!compact && (
        <>
          <g className={styles.input} textAnchor="middle">
            <rect x="14" y="70" width="172" height="120" rx="13" className={styles.surface} />
            <path d={siReact.path} transform="translate(78 91) scale(1.83)" fill="currentColor" />
            <text x="100" y="164" className={styles.code}>{"<TripCard />"}</text>
          </g>
          <Flow d="M186 130H251" delay={220} />
          <path d="m245 125 6 5-6 5" className={styles.glyph} />
        </>
      )}
      <g transform={compact ? "translate(18 20)" : "translate(260 14)"}>
        <rect width="284" height="220" rx="12" className={styles.surface} />
        <path d="M0 30H284" className={styles.rule} />
        {[15, 23, 31].map((x) => <circle key={x} cx={x} cy="15" r="2" fill="var(--color-soft)" />)}
        {compact
          ? <text x="142" y="20" textAnchor="middle" className={styles.code}>{"<TripCard />"}</text>
          : <path d="M252 18l9-9m-7 0h7v7" className={styles.glyph} />}
        <g className={styles.frontendResult}>
          <Landscape />
          <text x="16" y="187" className={styles.heading}>{place}</text>
          <circle cx={compact ? 250 : 220} cy="183" r="17" fill="currentColor" />
          <path transform={compact ? "translate(30 0)" : undefined} d="M213 183h14m-6-6 6 6-6 6" className={styles.darkGlyph} />
        </g>
      </g>
      {!compact && (
        <g transform="translate(502 66)">
          <g className={styles.phone}>
            <rect width="124" height="182" rx="18" className={styles.surface} />
            <rect x="45" y="13" width="34" height="6" rx="3" fill="var(--color-paper)" />
            <Landscape narrow />
            <text x="10" y="161" className={styles.name}>{place}</text>
            <path d="M98 156h13m-5-5 5 5-5 5" className={styles.glyph} />
          </g>
        </g>
      )}
    </>
  );
}

function EmailScene({ cn, compact }: SceneProps) {
  const greeting = cn ? "你好，Aspen" : "Hi, Aspen";
  return (
    <>
      <g transform={compact ? "translate(57 67)" : "translate(83 130)"}>
        <g className={styles.input} textAnchor="middle">
          <circle r="24" cy="-12" className={styles.surface} />
          <circle cy="-18" r="6.5" fill="currentColor" />
          <path d="M-12 0a12 10 0 0 1 24 0Z" fill="currentColor" />
          <text y="34" className={styles.name}>Aspen</text>
        </g>
      </g>
      <Flow d={compact ? "M57 111V150" : "M118 130H180"} delay={180} />
      <path d={compact ? "m52 144 5 6 5-6" : "m174 125 6 5-6 5"} className={styles.glyph} />
      <g transform={compact ? "translate(57 192)" : "translate(279 130)"} textAnchor="middle">
        <rect x={compact ? -53 : -92} y="-36" width={compact ? 106 : 184} height="72" rx="10" className={styles.surface} />
        <text y="-10" className={styles.label}>Liquid</text>
        <text y="18" className={styles.code}>{"{{ name }}"}</text>
      </g>
      <Flow d={compact ? "M110 192H133" : "M371 130H417"} delay={580} />
      <path d={compact ? "m127 187 6 5-6 5" : "m411 125 6 5-6 5"} className={styles.glyph} />
      <g transform={compact ? "translate(140 22)" : "translate(426 22)"}>
        <g className={styles.emailResult}>
          <rect width="176" height="216" rx="12" fill="currentColor" />
          <rect x="16" y="16" width="20" height="14" rx="3" className={styles.darkGlyph} />
          <path d="m17 18 9 7 9-7M15 45H161" className={styles.darkGlyph} />
          <path d="M132 23h28M16 94h137m-137 10h92" stroke="var(--color-soft)" strokeWidth="3" strokeLinecap="round" />
          <text x="15" y="78" className={styles.greeting}>{greeting}</text>
          <rect x="15" y="125" width="146" height="74" rx="7" fill="var(--color-paper)" />
          <g className={styles.name} textAnchor="middle">
            <text x="40" y="154">SEA</text>
            <path d="M63 149h50" stroke="var(--color-soft)" strokeDasharray="2 4" />
            <path d="M77 144h2l3 3h5l-4-8h3l7 8h4q5 2 0 4h-4l-7 8h-3l4-8h-5l-3 3h-2l1-5Z" />
            <text x="136" y="154">LAX</text>
          </g>
          <path d="M31 178H145" stroke="currentColor" strokeWidth="13" strokeDasharray="1 3 2 2 4 2 1 2 2 3" />
        </g>
      </g>
    </>
  );
}

function BackendScene({ cn, compact }: SceneProps) {
  const sources = ["arXiv", "OpenAlex", "Semantic Scholar"];
  const width = compact ? 48 : 176;
  const hub = compact ? 129 : 320;
  const table = compact ? 202 : 451;
  const tableWidth = compact ? 114 : 174;
  return (
    <>
      {sources.map((source, i) => (
        <g key={source} transform={`translate(${compact ? 5 : 15} ${64 * i + 44})`}>
          <g className={styles.source} style={{ "--i": i } as CSSProperties}>
            <rect width={width} height="44" rx="8" className={styles.surface} />
            <path d="M16 11H27L32 16V33H16ZM27 11V16H32M20 21H28M20 25H26" className={styles.glyph} />
            {!compact && <text x="46" y="27" className={styles.name}>{source}</text>}
          </g>
        </g>
      ))}
      <g transform={`translate(${hub} 130)`}>
        {[-64, 0, 64].map((y, i) => (
          <Flow key={y} d={`M${compact ? -76 : -129} ${y}H-54Q-48 ${y} -48 ${y / 2}T-42 0H-32`} delay={140 + i * 120} />
        ))}
        <g className={styles.filter}>
          <rect x="-32" y="-32" width="64" height="64" rx="16" fill="currentColor" />
          <path d="M-16-13H16L4 1V11L-4 15V1Z" className={styles.darkGlyph} />
        </g>
        <Flow d={`M32 0H${table - hub - 6}`} delay={750} />
        <path transform={`translate(${table - hub - 6} 0)`} d="m-6-5 6 5-6 5" className={styles.glyph} />
      </g>
      <g transform={`translate(${table} 42)`}>
        <g className={styles.databaseResult}>
          <rect width={tableWidth} height="176" rx="10" className={styles.surface} />
          <path d="M13 14h15v14H13Zm0 5h15m-9 0v9" className={styles.glyph} />
          <text x="39" y="26" className={styles.name}>{cn ? "论文" : "Papers"}</text>
          {[0, 1, 2, 3].map((i) => (
            <g key={i} transform={`translate(0 ${42 + 33 * i})`}>
              <path d={`M0 0H${tableWidth}`} className={styles.rule} />
              <path className={styles.record} d={`M14 16h${tableWidth - (i % 2 ? 66 : 50)}`} />
              <path transform={`translate(${tableWidth - 25} 16)`} d="M0 0l4 4 8-9" className={styles.stageCheck} style={{ "--i": i } as CSSProperties} />
            </g>
          ))}
        </g>
      </g>
    </>
  );
}

export function BuildScene({ kind, cn, playing, compact }: BuildSceneProps) {
  return (
    <svg className={styles.scene} viewBox={compact ? "0 0 320 260" : "0 0 640 260"} data-playing={playing} aria-hidden="true" focusable="false">
      {kind === "frontend" && <FrontendScene cn={cn} compact={compact} />}
      {kind === "email" && <EmailScene cn={cn} compact={compact} />}
      {kind === "backend" && <BackendScene cn={cn} compact={compact} />}
    </svg>
  );
}
