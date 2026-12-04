"use client";

import { useEffect, useId, useRef, useState } from "react";
import type { KeyboardEvent } from "react";
import { useLocale, useTranslations } from "next-intl";
import { useInView, useReducedMotion } from "motion/react";
import { ArrowUpRight, RotateCcw } from "lucide-react";
import { stack } from "@/lib/work";
import type { StackIcon } from "@/lib/work";
import { Reveal } from "./Reveal";
import dynamic from "next/dynamic";
const BuildScene = dynamic(() => import("./stack/BuildScenes").then((m) => m.BuildScene));
const ExploreScene = dynamic(() => import("./stack/ExploreScenes").then((m) => m.ExploreScene));
import { StackCategoryIcon, StackToolIcon } from "./stack/StackIcons";
import { STACK_CN, TOOL_ROLES } from "./stack/stack-copy";
import styles from "./TechStack.module.css";

function splitLabel(label: string) {
  return { name: label.split(" · ")[0] };
}

function StackScene({ kind, cn, playing }: { kind: StackIcon; cn: boolean; playing: boolean }) {
  return kind === "frontend" || kind === "email" || kind === "backend"
    ? <BuildScene kind={kind} cn={cn} playing={playing} />
    : <ExploreScene kind={kind} cn={cn} playing={playing} />;
}

export function TechStack() {
  const cn = useLocale() === "cn";
  const t = useTranslations("TechStack");
  const reduce = useReducedMotion();
  const id = useId();
  const [active, setActive] = useState(0);
  const [replay, setReplay] = useState(0);
  const [pageVisible, setPageVisible] = useState(true);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const scene = useRef<HTMLElement>(null);
  const sceneViewport = useRef<HTMLDivElement>(null);
  const inView = useInView(scene, { amount: 0.5 });
  const loadScene = useInView(scene, { once: true, margin: "400px 0px" });

  useEffect(() => {
    const update = () => setPageVisible(!document.hidden);
    update();
    document.addEventListener("visibilitychange", update);
    return () => document.removeEventListener("visibilitychange", update);
  }, []);

  const localizedStack = stack.map((item) => {
    const copy = cn ? STACK_CN[item.icon ?? "frontend"] : undefined;
    return {
      ...item,
      label: copy?.label ?? item.label,
      note: copy?.note ?? item.note,
      link: item.link && copy?.linkLabel ? { ...item.link, label: copy.linkLabel } : item.link,
    };
  });
  const cat = localizedStack[active];
  const kind = cat.icon ?? "frontend";
  const { name } = splitLabel(cat.label);
  const playing = inView && pageVisible && !reduce;

  function selectTab(index: number) {
    setActive(index);
    sceneViewport.current?.scrollTo({ left: 0 });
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
    selectTab(next);
    tabs.current[next]?.focus();
  }

  return (
    <section className={`container-fluid ${styles.section}`}>
      <Reveal>
        <p className={styles.intro}>
          {t("intro")}
        </p>
      </Reveal>

      <div className={styles.layout}>
        <Reveal>
          <div className={styles.tabs} role="tablist" aria-label={t("modules", { count: stack.length })}>
            {localizedStack.map((category, i) => {
              const label = splitLabel(category.label);
              const on = i === active;
              return (
                <button
                  key={category.icon}
                  ref={(node) => { tabs.current[i] = node; }}
                  type="button"
                  role="tab"
                  id={`${id}-tab-${i}`}
                  aria-label={label.name}
                  aria-selected={on}
                  aria-controls={`${id}-panel`}
                  tabIndex={on ? 0 : -1}
                  onFocus={() => selectTab(i)}
                  onClick={() => selectTab(i)}
                  onKeyDown={(event) => moveTab(event, i)}
                  className={styles.tab}
                >
                  <span className={styles.categoryIcon}><StackCategoryIcon kind={category.icon ?? "frontend"} size={20} /></span>
                  <span className={styles.tabCopy}>
                    <span className={styles.tabName}>{label.name}</span>
                  </span>
                </button>
              );
            })}
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <div className={styles.panel} role="tabpanel" id={`${id}-panel`} aria-labelledby={`${id}-tab-${active}`} tabIndex={0}>
            <div className={styles.panelHeading}>
              <h3 className={`type-display ${styles.title}`}>{name}</h3>
            </div>

            <figure ref={scene} className={styles.figure}>
              <div ref={sceneViewport} className={styles.sceneViewport} tabIndex={0} role="group" aria-label={cn ? `${name}工作流程示意，可横向滚动` : `${name} workflow illustration; scroll horizontally on small screens`}>
                <div key={`${kind}-${replay}`} className={styles.scene} data-type-art>
                  {loadScene && <StackScene kind={kind} cn={cn} playing={playing} />}
                </div>
              </div>
              <span className={styles.scrollHint} aria-hidden>{cn ? "横向滑动，查看完整流程" : "Swipe to explore the workflow"}</span>
              <figcaption className={styles.sceneFooter}>
                {/* Always rendered (the server cannot know the motion setting); CSS hides it for reduced motion */}
                {<button className={styles.replay} type="button" onClick={() => setReplay((value) => value + 1)} aria-label={cn ? `重播${name}演示` : `Replay ${name} demo`}><RotateCcw size={15} aria-hidden /><span>{cn ? "重播" : "Replay"}</span></button>}
              </figcaption>
            </figure>

            <ul className={styles.tools} key={kind} aria-label={cn ? `${name}工具` : `${name} tools`}>
              {cat.items.map((item, index) => (
                <li key={item} className={styles.tool}>
                  <span className={styles.toolIcon}><StackToolIcon kind={kind} index={index} /></span>
                  <span className={styles.toolCopy}><span>{item}</span><small>{TOOL_ROLES[kind][cn ? "cn" : "en"][index]}</small></span>
                </li>
              ))}
            </ul>
            {cat.note && kind !== "design" && <div className={styles.evidence}>
              <p className={styles.note}>{cat.note}</p>
              {cat.link && <a href={cat.link.href} target="_blank" rel="noreferrer" className={styles.caseLink}>{cat.link.label}<ArrowUpRight size={16} aria-hidden /></a>}
            </div>}
          </div>
        </Reveal>
      </div>

    </section>
  );
}
