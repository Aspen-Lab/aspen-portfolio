"use client";

import Image from "next/image";
import { useId, useRef, useState, type KeyboardEvent } from "react";
import { Icon } from "@/components/Icon";
import { WorkIllustration } from "./WorkIllustrations";
import styles from "./AboutFacts.module.css";

function AtWork({ cn }: { cn: boolean }) {
  const steps = [
    { key: "booking", label: cn ? "预订界面" : "Booking flow" },
    { key: "frontend", label: cn ? "React 前端" : "React frontend" },
    { key: "email", label: cn ? "邮件模板" : "Email templates" },
  ] as const;
  return (
    <>
      <p className={styles.story}>{cn
        ? "我在 Axel 设计行程预订界面，用 React 实现交互，还做了 79 套邮件模板，涵盖注册、预订确认和取消等场景。"
        : "I design and code Axel’s booking flow. I also built 79 email templates for everything from sign-up to trip cancellations."}</p>
      <ol className={styles.flow} aria-label={cn ? "我在 Axel 的工作" : "My work at Axel"}>
        {steps.map(({ key, label }, index) => (
          <li key={key}>
            <div className={styles.art}><WorkIllustration step={key} /></div>
            {index < steps.length - 1 && <span className={styles.connector} aria-hidden />}
            {label}
          </li>
        ))}
      </ol>
    </>
  );
}

function AfterHours({ cn }: { cn: boolean }) {
  const shots = [
    { file: "film-washing-1", label: cn ? "胶片摄影" : "Film photography" },
    { file: "sketching-2", label: cn ? "炭笔画" : "Charcoal studies" },
    { file: "illuminated-dice-2", label: cn ? "发光骰子" : "Light-up dice" },
  ];
  return (
    <>
      <p className={styles.story}>{cn
        ? "我是 INFJ-A，喜欢自己冲胶片、画炭笔画和在家做饭。我还和室友一起给桌游做了会发光的无线骰子。"
        : "I’m an INFJ-A. I develop film, sketch in charcoal and cook at home. My roommate and I built light-up dice for game night."}</p>
      <ul className={styles.shots}>
        {shots.map(({ file, label }) => (
          <li key={file}>
            <div className={styles.art}>
              <Image src={`/about/${file}.png`} fill sizes="(max-width: 600px) 30vw, 170px" alt="" />
            </div>
            {label}
          </li>
        ))}
      </ul>
    </>
  );
}

export function AboutFacts({ cn }: { cn: boolean }) {
  const [active, setActive] = useState(0);
  const id = useId();
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const stories = [
    { title: cn ? "工作中" : "At work", icon: "briefcase", Content: AtWork },
    { title: cn ? "工作之外" : "After hours", icon: "camera", Content: AfterHours },
  ] as const;

  function onKey(event: KeyboardEvent<HTMLButtonElement>) {
    let next: number;
    if (event.key === "ArrowLeft" || event.key === "ArrowRight") next = 1 - active;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = 1;
    else return;
    event.preventDefault();
    setActive(next);
    tabs.current[next]?.focus();
  }

  return (
    <div className={styles.facts}>
      <div className={styles.tabs} role="tablist" aria-label={cn ? "认识 Aspen" : "Meet Aspen"}>
        {stories.map(({ title, icon }, index) => (
          <button
            key={icon}
            ref={(node) => { tabs.current[index] = node; }}
            type="button"
            role="tab"
            id={`${id}-tab-${index}`}
            aria-selected={active === index}
            aria-controls={`${id}-panel-${index}`}
            tabIndex={active === index ? 0 : -1}
            onClick={() => setActive(index)}
            onKeyDown={onKey}
            className={styles.tab}
          >
            <Icon name={icon} />
            {title}
          </button>
        ))}
      </div>
      <div className={styles.panels}>
        {stories.map(({ icon, Content }, index) => (
          <div key={icon} role="tabpanel" id={`${id}-panel-${index}`} aria-labelledby={`${id}-tab-${index}`} aria-hidden={active !== index} tabIndex={active === index ? 0 : -1}>
            <Content cn={cn} />
          </div>
        ))}
      </div>
    </div>
  );
}
