"use client";

import { Fragment, useEffect, useId, useRef, useState } from "react";
import type { KeyboardEvent } from "react";
import { useLocale, useTranslations } from "next-intl";
import { motion, useInView, useReducedMotion } from "motion/react";
import { VectorSquare } from "lucide-react";
import { Icon, outlineProps } from "./Icon";
import { switchTransition } from "@/lib/motion";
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
    en: ["Component preview", "A single React component renders a Mount Fuji travel card on desktop and mobile."],
    cn: ["组件预览", "同一个 React 组件在桌面和手机上呈现富士山旅行卡片。"],
  },
  email: {
    en: ["Email template", "An Axel flight confirmation slides out of an envelope. Liquid fills in the traveler’s name."],
    cn: ["邮件模板", "Axel 航班确认单从信封中滑出，Liquid 填入旅客姓名。"],
  },
  backend: {
    en: ["Data pipeline", "A Python pipeline collects, normalizes, deduplicates and stores research papers."],
    cn: ["数据处理流程", "Python 流程采集论文，统一格式后去重并存储。"],
  },
  ai: {
    en: ["Model routing", "Model routing between rules, local inference and cloud models. Choose a tool below to highlight its route."],
    cn: ["模型路由", "任务可分配给规则、本地模型或云端模型。选择下方工具可查看对应的路径。"],
  },
  game: {
    en: ["Motion & states", "The character jumps onto a platform and returns to idle."],
    cn: ["动作与状态", "角色跳上平台，回到待机状态。"],
  },
  tooling: {
    en: ["MCP workflow", "A keypad for the MCP workflow, from Cursor and Claude to a Vercel pull request preview."],
    cn: ["MCP 工作流", "键盘依次展示 MCP 工作流中的工具，从 Cursor 和 Claude 到 Vercel 的 PR 预览。"],
  },
};

function ToolDock({ kind, items, name, cn, tip, setTip }: {
  tip: number | null;
  setTip: (index: number | null) => void;
  kind: StackIcon;
  items: string[];
  name: string;
  cn: boolean;
}) {
  const id = useId();
  const tools = TOOL_ROLES[kind];
  return (
    <div className={styles.dock} role="group" aria-label={cn ? `${name}工具` : `${name} tools`}>
      {items.map((item, i) => (
        <Fragment key={item}>
          <button
            type="button"
            className={styles.tool}
            aria-describedby={`${id}-tip-${i}`}
            aria-label={item.includes(tools.labels[i]) ? item : `${tools.labels[i]} · ${item}`}
            data-active={tip === i}
            onPointerEnter={(e) => { if (e.pointerType === "mouse") setTip(i); }}
            onPointerLeave={(e) => { if (e.pointerType === "mouse") setTip(null); }}
            onFocus={(e) => { if (e.currentTarget.matches(":focus-visible")) setTip(i); }}
            onBlur={() => setTip(null)}
            onClick={(e) => {
              e.currentTarget.focus({ preventScroll: true });
              // A second tap dismisses the details without moving focus.
              const hover = window.matchMedia("(hover: hover)").matches;
              setTip(!hover && tip === i ? null : i);
            }}
            onKeyDown={(e) => { if (e.key === "Escape") setTip(null); }}
          >
            <StackToolIcon kind={kind} index={i} />
            <span>{tools.labels[i]}</span>
          </button>
          <span className={styles.tip} id={`${id}-tip-${i}`} role="tooltip" hidden={tip !== i}>
            <strong>{item}</strong>
            {" "}{tools[cn ? "cn" : "en"][i]}
          </span>
        </Fragment>
      ))}
    </div>
  );
}

export function TechStack({ title }: { title: string }) {
  const cn = useLocale() === "cn";
  const t = useTranslations("TechStack");
  const reduce = useReducedMotion();
  const id = useId();
  const [active, setActive] = useState(0);
  const [tip, setTip] = useState<number | null>(null);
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
  const [sceneTitle, description] = SCENES[kind][cn ? "cn" : "en"];
  const sceneProps = { cn, compact, playing: entered && !reduce };

  function selectTab(index: number) {
    setTip(null);
    setActive(index);
  }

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
    tabs.current[next]?.focus({ preventScroll: true });
  }

  const guideLabel = cn ? "辅助线" : "Guides";
  const replayLabel = cn ? `重播${name}演示` : `Replay ${name} demo`;

  return (
    <section id="stack" className={`container-fluid ${styles.stack}`} aria-labelledby={`${id}-heading`}>
      <header className={styles.header}>
        <h2 id={`${id}-heading`} className="type-section type-editorial">{title}</h2>
        <span className={styles.current} aria-hidden>{name}</span>
        <div className={styles.tabs} role="tablist" aria-label={t("categories")}>
          {localizedStack.map((category, i) => (
            <button
              key={category.icon}
              ref={(node) => { tabs.current[i] = node; }}
              type="button"
              role="tab"
              id={`${id}-tab-${i}`}
              aria-label={category.label}
              aria-selected={i === active}
              aria-controls={`${id}-panel`}
              tabIndex={i === active ? 0 : -1}
              onFocus={() => selectTab(i)}
              onClick={() => selectTab(i)}
              onKeyDown={(event) => moveTab(event, i)}
              className={styles.tab}
              title={category.label}
            >
              {i === active && (
                <motion.span
                  aria-hidden="true"
                  className={styles.selection}
                  layoutId={`${id}-selected`}
                  transition={reduce ? { duration: 0 } : switchTransition}
                />
              )}
              <StackCategoryIcon kind={category.icon} />
              <span className={styles.tabName}>{category.label}</span>
            </button>
          ))}
        </div>
      </header>
      <Reveal>
        <div
          className={styles.stage}
          data-category={kind}
          data-guides={kind !== "design" || guides}
          id={`${id}-panel`}
          role="tabpanel"
          aria-labelledby={`${id}-tab-${active}`}
        >
          <div className={styles.toolbar}>
            {cat.link && (
              <a href={cat.link.href} target="_blank" rel="noreferrer" className={`text-action ${styles.caseLink}`}>
                {cat.link.label}<Icon name="arrow-up-right" size="compact" />
              </a>
            )}
            {kind === "design" && (
              <button
                type="button"
                className={styles.control}
                role="switch"
                aria-label={guideLabel}
                title={guideLabel}
                aria-checked={guides}
                onClick={() => setGuides(!guides)}
              >
                <VectorSquare {...outlineProps("inline")} />
              </button>
            )}
            <button
              className={styles.control}
              type="button"
              onClick={() => setReplay((value) => value + 1)}
              aria-label={replayLabel}
              title={replayLabel}
              hidden={!!reduce}
            >
              <Icon name="rotate-ccw" />
            </button>
          </div>
          <div
            ref={sceneViewport}
            className={styles.sceneViewport}
            data-compact={compact}
            role={kind === "ai" ? "group" : "img"}
            aria-label={kind === "design" && !guides ? (cn ? "Aspen 标志" : "Aspen logo") : description}
          >
            <div key={`${kind}-${replay}`} className={styles.scene}>
              {loadScene && (
                kind === "frontend" || kind === "email" || kind === "backend"
                  ? <BuildScene kind={kind} {...sceneProps} />
                  : <ExploreScene kind={kind} tool={tip} guides={guides} {...sceneProps} />
              )}
            </div>
          </div>
          <p className="sr-only">{sceneTitle}{cn ? "。" : ". "}{cat.note}</p>
          <ToolDock key={kind} tip={tip} setTip={setTip} kind={kind} name={name} items={cat.items} cn={cn} />
        </div>
      </Reveal>
    </section>
  );
}
