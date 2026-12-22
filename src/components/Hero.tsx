import { useTranslations } from "next-intl";
import { HeroPortrait } from "./HeroPortrait";
import styles from "./Hero.module.css";

// Each strand passes through the same midpoint with a different tangent.
function Flourish() {
  return (
    <svg className={styles.flourish} viewBox="0 0 108 36" fill="none" stroke="currentColor"
      strokeWidth=".9" strokeLinecap="round" aria-hidden="true" focusable="false">
      {Array.from({ length: 9 }, (_, index) => {
        const t = index / 8;
        return (
          <path
            key={index}
            pathLength="1"
            style={{ animationDelay: `${160 + 30 * index}ms` }}
            d={`M2 20C26 ${16 + t * 30} 33 ${-18 + t * 27} 53 16S87 ${50 - t * 27} 106 11`}
          />
        );
      })}
    </svg>
  );
}

export function Hero() {
  const t = useTranslations("Hero");

  return (
    <section id="hero" className={`container-fluid ${styles.hero}`}>
      <div className={styles.intro}>
        <h1 className={`type-display type-editorial ${styles.motto}`}>
          {t.rich("motto", {
            line: text => <span className={styles.line}>{text}</span>,
            echo: text => <span className={styles.echo}><Flourish />{text}</span>,
            em: text => <em>{text}</em>,
          })}
        </h1>
        <HeroPortrait />
      </div>
    </section>
  );
}
