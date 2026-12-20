"use client";

import { useLocale } from "next-intl";
import { ArrowUpRight } from "lucide-react";
import { aspenGuide, designSystem as origin } from "@/lib/work";
import { Reveal } from "./Reveal";
import styles from "./DesignSystem.module.css";

const systems = [
  { id: "aspen", project: aspenGuide },
  { id: "origin", project: origin },
];

export function DesignSystem() {
  const locale = useLocale() === "cn" ? "cn" : "en";
  const action = locale === "cn" ? "进入设计系统" : "Open design system";

  return (
    <div className={`container-fluid ${styles.systems}`}>
      {systems.map(({ id, project }) => (
        <Reveal key={id}>
          <section className={styles.grid} aria-labelledby={`${id}-title`}>
            <div className={styles.art} aria-hidden>
              {id === "aspen" ? (
                <div className={`${styles.canvas} ${styles.leaf}`} />
              ) : (
                <div className={styles.canvas}>
                  <div className={styles.inset}>
                    <div className={styles.raised}>
                      <span className={styles.mark}><i /><i /><i /><i /></span>
                    </div>
                  </div>
                </div>
              )}
            </div>
            <div className={styles.copy}>
              <h2 id={`${id}-title`}>{project.name}</h2>
              <p className={styles.tagline}>{project.tagline[locale]}</p>
              <a
                href={project.href}
                target="_blank"
                rel="noreferrer"
                aria-label={`${action} · ${project.name}`}
                className={styles.enterLink}
              >
                <span>{action}</span>
                <ArrowUpRight size={16} strokeWidth={1.6} aria-hidden />
              </a>
            </div>
          </section>
        </Reveal>
      ))}
    </div>
  );
}
