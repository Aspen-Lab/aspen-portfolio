"use client";

import { useState } from "react";
import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { AudioLines, LayoutGrid, List } from "lucide-react";
import { Icon, outlineProps } from "./Icon";
import { sideProjects } from "@/lib/work";
import { Reveal } from "./Reveal";
import styles from "./SideProjects.module.css";

const projects = sideProjects.filter((project) => !project.hidden);
const sizes = "(min-width: 1280px) 380px, (min-width: 1024px) 31vw, (min-width: 700px) 47vw, 92vw";
const leadSizes = "(min-width: 1280px) 650px, (min-width: 800px) 54vw, 96vw";

// A single family of curves behind the original call panel. The outer
// strands drift apart at the crests and meet again between them.
const strands = Array.from({ length: 36 }, (_, i) => {
  const t = i / 35;
  const low = 331 - 92 * t;
  const high = 34 + 94 * t;
  return `M-20 ${110 + 118 * t}
    C90 ${120 + 90 * t} ${125 + t * 40} ${low} ${278 + t * 90} ${low}
    S${500 + t * 72} ${high} ${646 + t * 65} ${high}
    S850 ${265 - 205 * t} 970 ${235 - 195 * t}`;
});

function VoiceWave() {
  return (
    <svg aria-hidden="true" className={styles.wave} viewBox="0 0 900 360" preserveAspectRatio="none">
      {strands.map((d, i) => <path key={i} d={d} />)}
    </svg>
  );
}

export function SideProjects() {
  const t = useTranslations("SideProjects");
  const locale = useLocale() === "cn" ? "cn" : "en";
  const [list, setList] = useState(false);

  return (
    <section className="container-fluid">
      <div className={styles.intro}>
        <p>{t("intro")}</p>
        <div role="group" aria-label={t("view")} className={styles.views}>
          <button
            type="button"
            aria-label={t("gallery")}
            title={t("gallery")}
            aria-pressed={!list}
            onClick={() => setList(false)}
          >
            <LayoutGrid {...outlineProps("inline")} />
          </button>
          <button
            type="button"
            aria-label={t("list")}
            title={t("list")}
            aria-pressed={list}
            onClick={() => setList(true)}
          >
            <List {...outlineProps("inline")} />
          </button>
        </div>
      </div>

      <Reveal amount="some">
        <ul className={list ? styles.list : styles.gallery}>
          {projects.map((project) => {
            const lead = !list && project.slug === "inphase";
            const body = (
              <>
                {project.thumb && (
                  <div className={styles.cover}>
                    {lead && <VoiceWave />}
                    <div className={styles.shot}>
                      <Image
                        src={project.thumb}
                        alt=""
                        fill
                        sizes={list ? "112px" : lead ? leadSizes : sizes}
                        className={styles.image}
                      />
                    </div>
                  </div>
                )}
                <div className={styles.caption}>
                  {lead && (
                    <p className={styles.category}>
                      <AudioLines {...outlineProps("inline")} />
                      {project.category[locale]}
                    </p>
                  )}
                  <h3 className={styles.name}>{project.name}</h3>
                  <p className={styles.line}>{lead ? t("inphaseIntro") : project.tagline[locale]}</p>
                  {!project.href && <p className={styles.line}>{t("privateBuild")}</p>}
                  {lead && project.href && (
                    <span className={`action-primary ${styles.try}`}>
                      {t("tryPrototype")}<Icon name="arrow-up-right" />
                    </span>
                  )}
                </div>
                {list && <p className={styles.kind}>{project.category[locale]}</p>}
                {list && <p className={styles.tech}>{project.tech.join(" · ")}</p>}
                {!lead && project.href && <Icon name="arrow-up-right" size="control" className={styles.arrow} />}
              </>
            );

            return (
              <li key={project.slug} data-project={project.slug} className={lead ? styles.lead : undefined}>
                {project.href ? (
                  <a href={project.href} target="_blank" rel="noreferrer" className={styles.project}>
                    {body}
                  </a>
                ) : (
                  <div className={styles.project}>{body}</div>
                )}
              </li>
            );
          })}
        </ul>
      </Reveal>
    </section>
  );
}
