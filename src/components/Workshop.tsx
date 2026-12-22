"use client";

import { useId, useState } from "react";
import Image from "next/image";
import { useLocale } from "next-intl";
import { Link } from "@/i18n/navigation";
import { TrendingUp } from "lucide-react";
import { Icon, outlineProps } from "./Icon";
import { AxelGlobe } from "./AxelGlobe";
import { CapabilityRadar } from "./CapabilityRadar";
import { CommitCard } from "./CommitCalendar";
import { PersonalArtifacts } from "./PersonalArtifacts";
import { Reveal } from "./Reveal";
import styles from "./Workshop.module.css";

function PersonalityCard({ cn }: { cn: boolean }) {
  const [flipped, setFlipped] = useState(false);
  const cardId = useId();

  return (
    <div className={styles.collection}>
      <div className={styles.personalHeader}>
        <h3>
          <Link href="/about" className={`text-action ${styles.headingLink}`}>
            {cn ? "关于我" : "About me"}
            <Icon name="arrow-up-right" size="control" />
          </Link>
        </h3>
        <button
          type="button"
          className={`text-action ${styles.switchView}`}
          aria-controls={cardId}
          onClick={() => setFlipped((value) => !value)}
        >
          <Icon name="arrow-left-right" />
          {cn ? (flipped ? "看性格" : "看背景") : (flipped ? "Personality" : "Background")}
        </button>
      </div>
      <div id={cardId} className={styles.story} aria-live="polite">
        <div className={styles.frame}>
          <Image src="/about/aspen-avatar.png" alt="Aspen" fill sizes="192px" aria-hidden={flipped} />
          <Image src="/about/designing-pals-1.png" alt={cn ? "桌上的设计草图和模型" : "Sketches and models on a workbench"} fill sizes="192px" aria-hidden={!flipped} />
        </div>
        <div className={styles.face} aria-hidden={flipped}>
          <h4>
            <span className="sr-only">{cn ? "自我描述，" : "Self-described "}</span>
            INFJ<span>-A</span>
          </h4>
          <p>{cn ? "我很好奇，人们说的和做的为什么常常不一样。" : "I’m curious about the gap between what people say and what they do."}</p>
        </div>
        <div className={styles.face} aria-hidden={!flipped}>
          <h4>Georgia Tech</h4>
          <p>{cn ? "工业设计与心理学" : "Industrial design and psychology"}</p>
        </div>
      </div>
    </div>
  );
}

function TeamMilestones({ cn }: { cn: boolean }) {
  return (
    <div id="milestones" className={styles.card}>
      <h3>
        <Link href="/work/axel" className={`text-action ${styles.headingLink}`}>
          <span className={styles.axel} aria-hidden="true" />
          {cn ? "Axel 团队里程碑" : "Axel team milestones"}
          <Icon name="arrow-up-right" size="control" />
        </Link>
      </h3>
      <div className={styles.readout}>
        <dl className={styles.figures}>
          <div><dt>{cn ? "交易总额" : "GMV"}</dt><dd>30M</dd></div>
          <div><dt>{cn ? "用户" : "Users"}</dt><dd>150K</dd></div>
        </dl>
        <div className={styles.visual}><AxelGlobe /></div>
      </div>
      <p className={styles.detail}>
        <TrendingUp {...outlineProps("inline")} />
        {cn ? "营收增长中" : "Revenue rising"}
        <span className="sr-only">{cn ? "，团队交易额和用户数均从零起步。" : ". GMV and user count both grew from zero."}</span>
      </p>
    </div>
  );
}

export function Workshop() {
  const cn = useLocale() === "cn";

  return (
    <section id="workshop" className={`container-fluid ${styles.workshop}`} aria-labelledby="workshop-title">
      <h2 id="workshop-title" className={`type-section type-editorial ${styles.title}`}>{cn ? "工坊" : "Workshop"}</h2>
      <Reveal amount="some">
        <p className={styles.intro}>
          {cn
            ? "作为 Axel 的创始设计工程师，我负责产品设计、前端开发、品牌和邮件体验。"
            : "As Axel’s founding design engineer, I work across product design, frontend, brand and email."}
        </p>
        <CapabilityRadar />
      </Reveal>
      <Reveal amount="some" className={`${styles.columns} ${styles.activity}`}>
        <TeamMilestones cn={cn} />
        <CommitCard title={cn ? "代码提交" : "Code activity"} link="GitHub" />
      </Reveal>
      <Reveal amount="some" className={`${styles.columns} ${styles.personal}`}>
        <PersonalityCard cn={cn} />
        <PersonalArtifacts />
      </Reveal>
    </section>
  );
}
