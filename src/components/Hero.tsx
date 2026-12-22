import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { HeroPortrait } from "./HeroPortrait";
import { Icon } from "./Icon";
import styles from "./Hero.module.css";

const skills = [
  { key: "product", icon: "layers", href: "/work/axel#s-02" },
  { key: "frontend", icon: "code", href: "/work/axel#s-01" },
  { key: "brand", icon: "pen", href: "/work/axel#s-03" },
] as const;

export function Hero() {
  const t = useTranslations("Hero");

  return (
    <section id="hero" className={`container-fluid ${styles.hero}`}>
      <div className={styles.intro}>
        <h1 className={`type-display type-editorial ${styles.motto}`}>
          {t.rich("motto", {
            line: (text) => <span>{text}</span>,
          })}
        </h1>
        <HeroPortrait label={t("portrait")} />
      </div>
      <ul className={styles.skills}>
        {skills.map(({ key, icon, href }) => (
          <li key={key}>
            <Link href={href} className={styles.skill}>
              <Icon name={icon} size="heading" className={styles.mark} />
              <span>
                <span className={`text-action ${styles.title}`}>
                  {t(`skills.${key}.title`)}
                  <Icon name="arrow-up-right" size="compact" />
                </span>
                <span className={styles.detail}>{t(`skills.${key}.detail`)}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
