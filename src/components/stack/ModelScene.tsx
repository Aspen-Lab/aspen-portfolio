import { useState } from "react";
import { TextSearch } from "lucide-react";
import { siAnthropic, siGooglegemini, siOllama } from "simple-icons";
import styles from "./ModelScene.module.css";

type ModelProps = { cn: boolean; compact: boolean; tool: number | null };

// Rotate the section around the aperture, twisting twice along the ring.
// Only the enclosing group moves. Each contour stays a native SVG ellipse.
const contours = Array.from({ length: 72 }, (_, n) => {
  const a = (n * Math.PI) / 36;
  return (
    <ellipse key={n}
      transform={`rotate(${n * 5}) translate(66 0) rotate(${n * 10 + 22})`}
      rx="49" ry="20" strokeOpacity={0.7 + 0.26 * Math.cos(2 * a)}
    />
  );
});

export function ModelScene({ cn, compact, tool }: ModelProps) {
  // A dock preview temporarily overrides the chosen route.
  const [chosen, setChosen] = useState(1);
  const active = tool === null ? chosen : [2, 2, 1, 0][tool];
  const anthropic = tool === 0;
  const labels = cn ? ["规则", "本地", "云端"] : ["Rules", "Local", "Cloud"];
  const engines = ["TF-IDF", "Ollama", anthropic ? "Anthropic" : "Gemini"];
  const marks = [null, siOllama.path, anthropic ? siAnthropic.path : siGooglegemini.path];

  return (
    <g className={styles.router} transform={compact ? undefined : "translate(-18 0)"}>
      <g transform={compact ? "translate(160 84) scale(.67)" : "translate(186 130)"}>
        <g className={styles.ring} style={{ transform: `rotate(${(active - 1) * 38}deg)` }}>
          <g className={styles.spin} fill="none" stroke="currentColor" strokeWidth=".95">{contours}</g>
        </g>
      </g>
      <circle cx={compact ? 160 : 310} cy={compact ? 165 : 130} r="2.5" fill="currentColor" />
      {labels.map((label, i) => {
        const y = 60 + i * 70;
        const x = 56 + i * 104;
        const wire = compact
          ? `M160 165C160 181 ${x} 171 ${x} 190`
          : `M310 130C365 130 346 ${y} 404 ${y}`;
        const mark = marks[i];
        return (
          <g key={label} className={styles.option} data-active={i === active}>
            <path d={wire} fill="none" className={styles.wire} />
            {i === active && <path d={wire} className={styles.signal} pathLength="1" />}
            <g
              className={styles.route}
              role="button"
              tabIndex={0}
              aria-label={label + " · " + engines[i]}
              aria-pressed={active === i}
              onClick={() => setChosen(i)}
              onKeyDown={event => {
                if (event.key === "Enter" || event.key === " ") {
                  event.preventDefault();
                  setChosen(i);
                }
              }}
              transform={compact ? `translate(${x} 218)` : `translate(408 ${y})`}
            >
              <rect className={styles.tile} x={compact ? -49 : -4} y="-27" rx="13" width={compact ? 98 : 204} height={compact ? 66 : 54} />
              <g transform={compact ? "translate(-10 -16) scale(.84)" : "translate(12 -12)"}>
                {mark ? <path d={mark} /> : <TextSearch strokeWidth="1.6" />}
              </g>
              <text className={styles.name} textAnchor={compact ? "middle" : "start"}
                x={compact ? 0 : 50} y={compact ? 25 : 5}>{compact ? engines[i] : label}</text>
              {!compact && (
                <text x="183" y="5" textAnchor="end" className={styles.model}>{engines[i]}</text>
              )}
            </g>
          </g>
        );
      })}
    </g>
  );
}
