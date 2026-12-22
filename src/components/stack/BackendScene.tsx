import { siArxiv, siPython, siSemanticscholar, siSqlite } from "simple-icons";
import styles from "./BackendScene.module.css";

const sources = [
  { label: "arXiv", mark: siArxiv.path },
  { label: "OpenAlex", mark: null },
  { label: "Semantic Scholar", mark: siSemanticscholar.path },
];

// Project a 112-unit square into a 2:1 diamond. The two front edges
// have a short vertical bevel, independent of the projection.
const projection = "matrix(1 .5 -1 .5 0 0)";
const bevel = "M-108 0Q-108 2-104 4L-8 52Q0 56 8 52L104 4Q108 2 108 0V8Q108 10 104 12L8 60Q0 64-8 60L-104 12Q-108 10-108 8Z";
const pins = Array.from({ length: 20 }, (_, i) => {
  const x = 20 + i * 4;
  return `M${x} ${58 - x / 2}v4M${-x} ${58 - x / 2}v4`;
}).join("");

function Layers() {
  return (
    <>
      <g className={styles.guide}>
        <path d="M0 -102V112M-108 -48V53M108 -48V53" />
        <path d="M-20 111 125 38M20 111-125 38" />
      </g>
      {[48, 0, -48].map((y, i) => (
        <g key={y} transform={`translate(0 ${y})`}>
          <g className={styles.layer} style={{ animationDelay: `${i * 170}ms` }}>
            <path d={bevel} fill="#323232" stroke="#939393" strokeWidth=".8" />
            <path d="M0 54V62" stroke="#888" />
            <path d={pins} stroke="#999" strokeWidth=".8" />
            <g transform={projection}>
              <rect x="-56" y="-56" width="112" height="112" rx="8" fill="#242424" stroke="#e4e4e4" />
              <rect x="-51" y="-51" width="102" height="102" rx="5" className={styles.rim} />
              {i === 2 ? (
                <>
                  {Array.from({ length: 15 }, (_, j) => (
                    <path key={j} d={`M-42 ${j * 6 - 42}h85`} className={styles.dots} />
                  ))}
                  <rect x="-30" y="-30" width="60" height="60" rx="10" fill="#f7f7f7" />
                  <path transform="scale(1.75) translate(-12 -12)" fill="#1b1b1b" d={siPython.path} />
                  {[-48, 48].map((x) => [-48, 48].map((y) => (
                    <circle key={`${x}:${y}`} cx={x} cy={y} r="1.6" fill="currentColor" />
                  )))}
                </>
              ) : (
                <g className={styles.cells}>
                  {Array.from({ length: 8 }, (_, j) => (
                    <path key={j} d={`M-46 ${j * 12 - 42}h94`} stroke={j === i + 5 ? "#d9d9d9" : "#5b5b5b"} />
                  ))}
                </g>
              )}
            </g>
          </g>
        </g>
      ))}
    </>
  );
}

function Schema({ cn, compact }: { cn: boolean; compact: boolean }) {
  const width = compact ? 44 : 136;
  return (
    <g className={styles.result}>
      <rect x="0" y={compact ? -22 : -75} width={width} height={compact ? 44 : 150} rx="12" fill="#212121" stroke="#565656" />
      <path transform={compact ? "translate(10 -12)" : "translate(14 -64) scale(.8)"} d={siSqlite.path} />
      {compact ? (
        <text x="22" y="43" textAnchor="middle">{cn ? "论文" : "Papers"}</text>
      ) : (
        <>
          <text x="42" y="-49" fontSize="15" fontWeight="550">{cn ? "论文" : "Papers"}</text>
          <path d="M0 -33H136" stroke="#525252" />
          <g className={styles.fields}>
            <path d="M21-18a4 4 0 1 0 0 8a4 4 0 1 0 0-8Zm0 8v6h3M16 15v-3h11v3m-5.5-3v12m-3 0h6M17 48h11M16 54h11m-6-9-3 12m8-12-3 12" />
          </g>
          {["id", "title", "score"].map((field, i) => (
            <g key={field} transform={`translate(0 ${i * 33 - 11})`}>
              <text x="42" y="5" fontFamily="var(--font-mono)">{field}</text>
              <path d="m106 0 3 3 7-7" className={styles.check} pathLength="1" style={{ animationDelay: `${1900 + i * 130}ms` }} />
            </g>
          ))}
        </>
      )}
    </g>
  );
}

function Signal({ d, delay }: { d: string; delay: number }) {
  return (
    <g fill="none">
      <path d={d} stroke="#777" />
      <path className={styles.signal} d={d} pathLength="100" style={{ animationDelay: `${delay}ms` }} />
    </g>
  );
}

export function BackendScene({ cn, compact, playing }: { cn: boolean; compact: boolean; playing: boolean }) {
  const center = compact ? 160 : 320;
  const start = compact ? 31 : 162;
  const end = compact ? 272 : 492;
  const scale = compact ? .84 : 1;
  return (
    <g className={styles.backend} data-playing={playing} transform="translate(0 130)">
      {sources.map(({ label, mark }, i) => {
        const y = (i - 1) * 64;
        return (
          <g key={label}>
            <g transform={`translate(${compact ? 4 : 10} ${y - 10}) scale(.84)`}>
              {mark ? <path d={mark} /> : (
                <g className={styles.fields}>
                  <path d="m5 18 6-13 8 11Z" />
                  <circle cx="5" cy="18" r="3" />
                  <circle cx="11" cy="5" r="3" />
                  <circle cx="19" cy="16" r="3" />
                </g>
              )}
            </g>
            {!compact && <text x="37" y={y + 5}>{label}</text>}
            <Signal d={`M${start} ${y}C${center - 120} ${y} ${center - 125} ${y * .75} ${center - 95} ${y * .75}H${center}`} delay={230 + 170 * i} />
            <circle cx={start} cy={y} r="2" />
          </g>
        );
      })}
      <Signal d={`M${center + 104 * scale} 0H${end}`} delay={1160} />
      <g transform={`translate(${center} 0) scale(${scale})`}><Layers /></g>
      <g transform={`translate(${end} 0)`}><Schema cn={cn} compact={compact} /></g>
    </g>
  );
}
