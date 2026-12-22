"use client";

import { useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { AudioLines, LayoutGrid, List } from "lucide-react";
import { Icon, outlineProps } from "./Icon";
import { sideProjects } from "@/lib/work";
import { Reveal } from "./Reveal";
import { SideCover } from "./side/SideCover";
import styles from "./SideProjects.module.css";

const projects = sideProjects.filter((project) => !project.hidden);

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
                  <div className={styles.cover} aria-hidden="true">
                    <SideCover slug={project.slug} src={project.thumb} list={list} />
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
