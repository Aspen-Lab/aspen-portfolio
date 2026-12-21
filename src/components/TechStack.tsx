"use client";

import { useEffect, useId, useRef, useState } from "react";
import type { KeyboardEvent } from "react";
import { useLocale, useTranslations } from "next-intl";
import { useInView, useReducedMotion } from "motion/react";
import { Icon } from "./Icon";
import { stack } from "@/lib/work";
import type { StackIcon } from "@/lib/work";
import { Reveal } from "./Reveal";
import dynamic from "next/dynamic";
const BuildScene = dynamic(() => import("./stack/BuildScenes").then((m) => m.BuildScene));
const ExploreScene = dynamic(() => import("./stack/ExploreScenes").then((m) => m.ExploreScene));
import { StackCategoryIcon, StackToolIcon } from "./stack/StackIcons";
import { STACK_CN, TOOL_ROLES } from "./stack/stack-copy";
import styles from "./TechStack.module.css";

const SCENES: Record<StackIcon, { en: [string, string]; cn: [string, string] }> = {
  design: {
    en: ["Paths & type", "The Aspen logo with Bézier points on the leaf and alignment guides for the lettering."],
    cn: ["矢量路径与字形", "Aspen 标志中，叶片上的贝塞尔控制点和字标的对齐辅助线。"],
  },
  frontend: {
    en: ["Component preview", "A travel card rendered from a React component."],
    cn: ["组件预览", "React 组件渲染出的旅行卡片。"],
  },
  email: {
    en: ["Email template", "Liquid uses the name in an event to personalize the greeting."],
    cn: ["邮件模板", "Liquid 使用事件数据中的姓名生成个性化问候语。"],
  },
  backend: {
    en: ["Data pipeline", "A Python pipeline collects, normalizes, deduplicates and stores research papers."],
    cn: ["数据处理流程", "Python 流程采集论文，统一格式后去重并存储。"],
  },
  ai: {
    en: ["Model routing", "The router selects a local model over rules or a cloud model for this task."],
    cn: ["模型路由", "在规则、本地模型和云端模型中，当前任务选用了本地模型。"],
  },
  game: {
    en: ["Motion & states", "The character jumps onto a platform and returns to idle."],
    cn: ["动作与状态", "角色跳上平台，回到待机状态。"],
  },
  tooling: {
    en: ["MCP workflow", "MCP connects the editor to Figma, Unity and Customer.io for a pull request preview."],
    cn: ["MCP 工作流", "编辑器通过 MCP 连接 Figma、Unity 和 Customer.io，生成 PR 预览。"],
  },
};

export function TechStack() {
  const cn = useLocale() === "cn";
  const t = useTranslations("TechStack");
  const reduce = useReducedMotion();
  const id = useId();
  const [active, setActive] = useState(0);
  const [guides, setGuides] = useState(true);
  const [compact, setCompact] = useState(false);
  const [replay, setReplay] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const sceneViewport = useRef<HTMLDivElement>(null);
  const entered = useInView(sceneViewport, { once: true, amount: 0.5 });
  const loadScene = useInView(sceneViewport, { once: true, margin: "400px 0px" });

  // A compact drawing keeps labels legible when the canvas is narrow.
  useEffect(() => {
    const viewport = sceneViewport.current;
    if (!viewport) return;
    const observer = new ResizeObserver(([entry]) => setCompact(entry.contentRect.width < 560));
    observer.observe(viewport);
    return () => observer.disconnect();
  }, []);

  const localizedStack = stack.map((item) => {
    const copy = cn ? STACK_CN[item.icon] : undefined;
    return {
      ...item,
      label: copy?.label ?? item.label,
      note: copy?.note ?? item.note,
      link: item.link && copy?.linkLabel ? { ...item.link, label: copy.linkLabel } : item.link,
    };
  });
  const cat = localizedStack[active];
  const { icon: kind, label: name } = cat;
  const [title, description] = SCENES[kind][cn ? "cn" : "en"];
  const sceneProps = { cn, compact, playing: entered && !reduce };

  function moveTab(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    let next: number;
    switch (event.key) {
      case "ArrowRight": case "ArrowDown": next = (index + 1) % stack.length; break;
      case "ArrowLeft": case "ArrowUp": next = (index - 1 + stack.length) % stack.length; break;
      case "Home": next = 0; break;
      case "End": next = stack.length - 1; break;
      default: return;
    }
    event.preventDefault();
    tabs.current[next]?.focus();
  }

  return (
    <section className="container-fluid">
      <Reveal>
        <p className={styles.intro}>{t("intro")}</p>
        {compact ? (
          <div className={styles.picker}>
            <label className={styles.select}>
              <span aria-live="polite">{name}</span>
              <Icon name="chevron-right" size="compact" />
              <select
                aria-label={t("categories")}
                aria-controls={`${id}-panel`}
                value={active}
                onChange={(event) => setActive(Number(event.target.value))}
              >
                {localizedStack.map((item, i) => <option key={item.icon} value={i}>{item.label}</option>)}
              </select>
            </label>
            <span aria-hidden="true" className={styles.count}>{active + 1} / {stack.length}</span>
            <button
              type="button"
              className="action-icon"
              aria-label={cn ? "上一分类" : "Previous category"}
              onClick={() => setActive((active + stack.length - 1) % stack.length)}
            >
              <Icon name="chevron-left" />
            </button>
            <button
              type="button"
              className="action-icon"
              aria-label={cn ? "下一分类" : "Next category"}
              onClick={() => setActive((active + 1) % stack.length)}
            >
              <Icon name="chevron-right" />
            </button>
          </div>
        ) : (
          <div className={styles.tabs} role="tablist" aria-label={t("categories")}>
            {localizedStack.map((category, i) => (
              <button
                key={category.icon}
                ref={(node) => { tabs.current[i] = node; }}
                type="button"
                role="tab"
                id={`${id}-tab-${i}`}
                aria-selected={i === active}
                aria-controls={`${id}-panel`}
                tabIndex={i === active ? 0 : -1}
                onFocus={() => setActive(i)}
                onClick={() => setActive(i)}
                onKeyDown={(event) => moveTab(event, i)}
                className={`tab-line ${styles.tab}`}
              >
                {category.label}
              </button>
            ))}
          </div>
        )}
      </Reveal>

      <Reveal delay={0.08}>
        <div
          className={styles.panel}
          id={`${id}-panel`}
          role={compact ? "group" : "tabpanel"}
          aria-label={compact ? name : undefined}
          aria-labelledby={compact ? undefined : `${id}-tab-${active}`}
        >
          <figure className={styles.figure}>
            <div className={styles.stage} data-guides={kind !== "design" || guides}>
              <div className={styles.toolbar}>
                <span className={styles.title}>
                  <StackCategoryIcon kind={kind} />
                  {title}
                </span>
                {kind === "design" && (
                  <button
                    type="button"
                    className={styles.guides}
                    role="switch"
                    aria-checked={guides}
                    onClick={() => setGuides(!guides)}
                  >
                    {cn ? "辅助线" : "Guides"}
                    <span aria-hidden="true" />
                  </button>
                )}
                <button
                  className={styles.replay}
                  type="button"
                  onClick={() => setReplay((value) => value + 1)}
                  aria-label={cn ? `重播${name}演示` : `Replay ${name} demo`}
                >
                  <Icon name="rotate-ccw" size="compact" />
                  <span>{cn ? "重播" : "Replay"}</span>
                </button>
              </div>
              <div
                ref={sceneViewport}
                className={styles.sceneViewport}
                role="img"
                aria-label={kind === "design" && !guides ? (cn ? "Aspen 标志" : "Aspen logo") : description}
              >
                <div key={`${kind}-${replay}`} className={styles.scene}>
                  {loadScene && (
                    kind === "frontend" || kind === "email" || kind === "backend"
                      ? <BuildScene kind={kind} {...sceneProps} />
                      : <ExploreScene kind={kind} guides={guides} {...sceneProps} />
                  )}
                </div>
              </div>
            </div>
            <figcaption className={styles.caption}>
              {cat.note}
              {cat.link && (
                <a href={cat.link.href} target="_blank" rel="noreferrer" className={`text-action ${styles.caseLink}`}>
                  {cat.link.label}<Icon name="arrow-up-right" />
                </a>
              )}
            </figcaption>
          </figure>

          <ul key={kind} className={styles.tools} aria-label={cn ? `${name}工具` : `${name} tools`}>
            {cat.items.map((item, index) => (
              <li key={item} className={styles.tool}>
                <span className={styles.mark}><StackToolIcon kind={kind} index={index} /></span>
                <div>
                  <span>{item}</span>
                  <p>{TOOL_ROLES[kind][cn ? "cn" : "en"][index]}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </Reveal>
    </section>
  );
}
