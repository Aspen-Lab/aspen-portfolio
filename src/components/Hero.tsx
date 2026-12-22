import { Children, useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { HeroPortrait } from "./HeroPortrait";
import { NightLandscape } from "./NightLandscape";
import styles from "./Hero.module.css";

const cycleMs = 5600;
const strands = Array.from({ length: 9 }, (_, i) => i / 4 - 1);

// The ends stay pinned. Offset the spread of the strands from the crest
// so the ribbon twists as it rolls, with a smooth tangent at the join.
function ribbon(lane: number, cos: number, sin: number) {
  const left = 31 + 15 * lane - 17 * sin;
  const crest = 18 + (13.5 * lane - 22.5) * cos - 8 * sin;
  const join = 16 - (10 + lane * 7) * sin;
  const right = 18 + (18.5 - 13.5 * lane) * cos + 14 * sin;
  return `M2 20C26 ${left} 33 ${crest} 53 ${join}S87 ${right} 106 11`;
}

function Flourish({ playing }: { playing: boolean }) {
  const svg = useRef<SVGSVGElement>(null);
  const elapsed = useRef(0);

  useEffect(() => {
    if (!playing || !svg.current) return;
    const paths = svg.current.querySelectorAll("path");
    let last = performance.now();
    let frame: number;

    function animate(now: number) {
      elapsed.current = (elapsed.current + Math.max(0, now - last)) % cycleMs;
      last = now;
      const t = 2 * Math.PI * elapsed.current / cycleMs;
      const phase = t + 0.28 * Math.sin(2 * t);
      const cos = Math.cos(phase), sin = -Math.sin(phase);
      paths.forEach((path, i) => path.setAttribute("d", ribbon(strands[i], cos, sin)));
      frame = requestAnimationFrame(animate);
    }
    frame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frame);
  }, [playing]);

  return (
    <svg ref={svg} className={styles.flourish} viewBox="0 0 108 36" fill="none" stroke="currentColor"
      strokeWidth=".9" strokeLinecap="round" aria-hidden="true" focusable="false">
      {strands.map((lane, index) => (
        <path
          key={index}
          pathLength="1"
          style={{ animationDelay: `${160 + 30 * index}ms` }}
          d={ribbon(lane, 1, 0)}
        />
      ))}
    </svg>
  );
}

const plain = (text: string) => text;

export function Hero() {
  const t = useTranslations("Hero");
  const label = t.markup("motto", { line: plain, echo: plain, em: plain });
  const [playing, setPlaying] = useState(false);

  return (
    <section id="hero">
      <NightLandscape variant="hero">
        <div className={`container-fluid ${styles.hero}`}>
          <div className={styles.intro}>
            <h1 className={`type-display type-editorial ${styles.motto}`} aria-label={label} data-playing={playing || undefined}>
              {t.rich("motto", {
                line: text => <span className={styles.line} aria-hidden="true">{text}</span>,
                echo: text => <span className={styles.echo} aria-hidden="true"><Flourish playing={playing} />{text}</span>,
                em: text => {
                  const word = Children.toArray(text).join("");
                  // Keep the italic tt ligature and the final letter's punctuation intact.
                  const groups = word.match(/tt|.\.?/gu) ?? [word];
                  return (
                    <em>
                      {groups.map((group, i) => (
                        <span
                          key={i}
                          style={{
                            animationDuration: `${cycleMs}ms`,
                            animationDelay: `calc(var(--cue) + ${i * 65}ms)`,
                          }}
                        >
                          {group}
                        </span>
                      ))}
                    </em>
                  );
                },
              })}
            </h1>
            <HeroPortrait onPlaybackChange={setPlaying} />
          </div>
        </div>
      </NightLandscape>
    </section>
  );
}
