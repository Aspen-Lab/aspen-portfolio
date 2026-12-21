import { useTranslations } from "next-intl";
import { HeroPortrait } from "./HeroPortrait";
import styles from "./Hero.module.css";

export function Hero() {
  const t = useTranslations("Hero");

  return (
    <section id="hero" className={styles.hero}>
      <div className={`container-fluid ${styles.layout}`}>
        <div className={styles.composition}>
          <h1 className={`type-display type-editorial ${styles.motto}`}>
            {t.rich("motto", {
              line: (text) => <span className="block">{text}</span>,
            })}
          </h1>
          <HeroPortrait label={t("portrait")} />
        </div>
      </div>
    </section>
  );
}
