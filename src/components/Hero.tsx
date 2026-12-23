import { Children, useState } from "react";
import { useTranslations } from "next-intl";
import { HeroSkills } from "./HeroSkills";
import { NightLandscape } from "./NightLandscape";
import styles from "./Hero.module.css";

const cycleMs = 5600;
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
                echo: text => <span className={styles.echo} aria-hidden="true">{text}</span>,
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
            <HeroSkills onPlaybackChange={setPlaying} />
          </div>
        </div>
      </NightLandscape>
    </section>
  );
}
