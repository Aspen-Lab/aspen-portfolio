"use client";

import { useLocale, useTranslations } from "next-intl";
import { ArrowUpRight } from "lucide-react";
import { aspenGuide } from "@/lib/work";
import { Reveal } from "./Reveal";
import styles from "./DesignSystem.module.css";

export function DesignSystem() {
  const locale = useLocale() === "cn" ? "cn" : "en";
  const action = useTranslations("DesignSystem")("open");

  return (
    <Reveal className="container-fluid">
      <section className={styles.grid} aria-labelledby="aspen-title">
        <div className={styles.art} aria-hidden>
          <div className={styles.leaf} />
        </div>
        <div className={styles.copy}>
          <h2 id="aspen-title">{aspenGuide.name}</h2>
          <p className={styles.tagline}>{aspenGuide.tagline[locale]}</p>
          <a
            href={aspenGuide.href}
            target="_blank"
            rel="noreferrer"
            aria-label={`${action} · ${aspenGuide.name}`}
            className={styles.enterLink}
          >
            <span>{action}</span>
            <ArrowUpRight size={16} strokeWidth={1.6} aria-hidden />
          </a>
        </div>
      </section>
    </Reveal>
  );
}
