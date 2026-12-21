import Image from "next/image";
import { siHyundai, siTiktok } from "simple-icons";
import { Link } from "@/i18n/navigation";
import { Icon } from "@/components/Icon";
import { ColdCaseStudy } from "./PastWorkCards";
import { experience, type ExperienceEntry } from "./experienceData";
import styles from "./Experience.module.css";

function Mark({ id }: { id: ExperienceEntry["id"] }) {
  if (id === "axel" || id === "gt") return <span className={id === "axel" ? styles.axel : styles.gt} />;
  if (id === "tiktok" || id === "hyundai") {
    const logo = id === "tiktok" ? siTiktok : siHyundai;
    return <svg viewBox="0 0 24 24" fill="currentColor" width={id === "tiktok" ? 21 : 28}><path d={logo.path} /></svg>;
  }
  return <Icon name={id === "xing" ? "pen" : "package"} size="heading" />;
}

function Preview({ entry, cn }: { entry: ExperienceEntry; cn: boolean }) {
  return (
    <article id={`preview-${entry.id}`} className={styles.preview} aria-labelledby={`title-${entry.id}`}>
      <div className={styles.visual}>
        {entry.src ? (
          <Image
            src={entry.src}
            alt=""
            fill
            loading={entry.id === "axel" ? "eager" : "lazy"}
            sizes="(min-width: 1200px) 512px, (min-width: 900px) 42vw, 90vw"
            className={styles.image}
            style={{ objectPosition: entry.id === "axel" ? "50% 0%" : "center" }}
          />
        ) : <ColdCaseStudy />}
      </div>
      <div className={styles.head}>
        <h3 id={`title-${entry.id}`}>{entry.title}</h3>
        {entry.href && (
          <Link className={`text-action ${styles.open}`} href={entry.href}>
            {cn ? "查看案例" : "View case study"}
            <Icon name="arrow-up-right" />
          </Link>
        )}
      </div>
      <p id={`detail-${entry.id}`}>{entry.detail}</p>
    </article>
  );
}

export function Experience({ cn }: { cn: boolean }) {
  const entries = experience(cn);
  return (
    <div className={styles.explorer} role="group" aria-label={cn ? "工作与教育经历" : "Work and education"}>
      {entries.map((entry, index) => (
        <div key={entry.id} className={styles.entry}>
          <label className={styles.choice}>
            <input
              type="radio"
              name="about-experience"
              defaultChecked={index === 0}
              value={entry.id}
              className={styles.select}
              aria-controls={`preview-${entry.id}`}
              aria-describedby={`detail-${entry.id}`}
            />
            <span className={styles.mark} aria-hidden><Mark id={entry.id} /></span>
            <span className={styles.org}>{entry.org}</span>
            <span className={styles.period}>{entry.period}</span>
            <span className={styles.role}>{entry.role}</span>
            <Icon name="chevron-right" className={styles.arrow} />
          </label>
          <Preview entry={entry} cn={cn} />
        </div>
      ))}
    </div>
  );
}
