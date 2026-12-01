import type { CSSProperties } from "react";
import { useTranslations } from "next-intl";
import { HeroPortrait } from "./HeroPortrait";
import { HeroEntrance } from "./HeroEntrance";
import { TrustBadges } from "./TrustBadges";
import { LEAF_CLIP, LEAF_STEM } from "@/lib/aspenLeaf";
import styles from "./Hero.module.css";

const rise = (d: number) => ({ "--d": `${d}s` }) as CSSProperties;

export function Hero() {
  const t = useTranslations("Hero");
  const [first, second] = t("headlineLine2").split("❤️").map((w) => w.trim());
  const cn = t("location") !== "Bellevue, WA";
  const motto = t("motto").split("|");

  return (
    // select-none: the hero is display, not copy — Aspen: 「这些文字是不能选中的」
    <section id="hero" className={`relative isolate overflow-hidden select-none ${styles.hero}`}>
      <HeroEntrance />
      <div className={`container-fluid ${styles.poster}`}>
        <h1 className={`hero-fade-up ${styles.words}`} style={rise(0.5)}>
          {motto.length > 1 ? motto.map((part) => <span key={part} className={styles.phrase}>{part}</span>) : motto[0]}
        </h1>

        <div className={styles.mast} aria-hidden>
          <span className={styles.word}>{first}</span>
          <span className={`${styles.word} ${styles.second}`}>{second}</span>
          {/* The portrait: Aspen's face in dots, cut to the logo's aspen leaf
              (「我的头像则是一片杨树叶 + 点阵我的脸」), its stem in the text grey */}
          <span className={styles.disc} aria-hidden>
            <svg width="0" height="0" className={styles.defs} focusable="false">
              <clipPath id="aspen-leaf-clip" clipPathUnits="objectBoundingBox">
                <path d={LEAF_CLIP} />
              </clipPath>
            </svg>
            <span className={styles.leafFace}>
              <HeroPortrait className={styles.discCanvas} />
            </span>
            <svg viewBox="0 0 100 100" className={styles.leafStem} focusable="false">
              <path d={LEAF_STEM} />
            </svg>
          </span>
        </div>

        <div className={`hero-fade-up ${styles.foot}`} style={rise(1.1)}>
          <p className={styles.intro}>{t("intro")}</p>
          <TrustBadges label={cn ? "合作与认可" : "Worked with and recognized by"} />
        </div>
      </div>
    </section>
  );
}
