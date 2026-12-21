"use client";

import { useId, useRef, useState, type KeyboardEvent } from "react";
import { useLocale } from "next-intl";
import { Link } from "@/i18n/navigation";
import { Icon, type IconName } from "./Icon";
import { WorkshopVisual, type Study } from "./WorkshopVisual";
import styles from "./CapabilityRadar.module.css";

type Bilingual = { en: string; cn: string };
type Discipline = {
  key: Study;
  icon: IconName;
  label: Bilingual;
  title: Bilingual;
  body: Bilingual;
  tools: Bilingual;
  links: { href: string; label: string }[];
};

// Each Axel link opens the chapter that shows this part of the work.
const disciplines: Discipline[] = [
  {
    key: "product",
    icon: "layers",
    label: { en: "Product design", cn: "产品设计" },
    title: { en: "A flight in one sentence", cn: "用一句话搜航班" },
    body: {
      en: "I design how Axel turns “Seattle to LA, Friday morning” into flights you can compare and book.",
      cn: "我设计了 Axel 的对话式搜索。说一句「周五早上从西雅图去洛杉矶」，就能比较航班并预订。",
    },
    tools: { en: "Figma · User flows · Prototypes", cn: "Figma · 用户流程 · 交互原型" },
    links: [{ href: "/work/axel#s-02", label: "Axel" }],
  },
  {
    key: "frontend",
    icon: "code",
    label: { en: "Frontend", cn: "前端开发" },
    title: { en: "A preview with every PR", cn: "每次提交，都能预览" },
    body: {
      en: "I build responsive components and motion, then share a working preview so the team can try each change.",
      cn: "我写组件、做响应式布局和动效，提交 PR 时附上可交互的预览，方便团队评审。",
    },
    tools: { en: "React · Next.js · TypeScript", cn: "React · Next.js · TypeScript" },
    links: [{ href: "/work/axel#s-01", label: "Axel" }],
  },
  {
    key: "brand",
    icon: "pen",
    label: { en: "Brand", cn: "品牌设计" },
    title: { en: "From ad to product", cn: "从广告到产品" },
    body: {
      en: "I carry Axel’s pixel moon and mountain skyline from the first ad a traveler sees to the screens they book on.",
      cn: "从旅客看到的第一则广告，到最终预订的界面，我用像素月亮和山脉串起 Axel 的品牌视觉。",
    },
    tools: { en: "Identity · Campaigns · Landing pages", cn: "品牌视觉 · 广告创意 · 落地页" },
    links: [{ href: "/work/axel#s-03", label: "Axel" }],
  },
  {
    key: "email",
    icon: "mail",
    label: { en: "Email", cn: "邮件体验" },
    title: { en: "79 email templates", cn: "79 套邮件模板" },
    body: {
      en: "I design and code Axel’s emails, from signup to cancellation. I test how they read when booking details are missing.",
      cn: "从注册到取消预订，我设计并开发 Axel 的邮件模板，逐项检查预订信息缺失时的显示效果。",
    },
    tools: { en: "Customer.io · Liquid · Render tests", cn: "Customer.io · Liquid · 渲染测试" },
    links: [{ href: "/work/axel#s-04", label: "Axel" }],
  },
  {
    key: "ai",
    icon: "spark",
    label: { en: "AI workflow", cn: "AI 工作流" },
    title: { en: "From prototype to review", cn: "从原型到代码评审" },
    body: {
      en: "I use AI to prototype ideas and write code. I review the changes and test the interactions myself.",
      cn: "我用 AI 工具探索方案、编写代码，再亲自审查改动，测试交互效果。",
    },
    tools: { en: "Claude Code · Cursor · QA", cn: "Claude Code · Cursor · 测试" },
    links: [{ href: "/work/axel#s-05", label: "Axel" }],
  },
  {
    key: "research",
    icon: "compass",
    label: { en: "Research", cn: "用户研究" },
    title: { en: "Designing for trust", cn: "为信任而设计" },
    body: {
      en: "I study what helps drivers trust an assistive display and what people need to know before verifying their identity.",
      cn: "我研究哪些信息能让驾驶者信任辅助驾驶界面，以及用户在验证身份前需要了解什么。",
    },
    tools: { en: "Usability studies · HMI · KYC", cn: "可用性研究 · 人机界面 · 身份验证" },
    links: [{ href: "/work/hyundai", label: "Hyundai" }, { href: "/work/tiktok", label: "TikTok Pay" }],
  },
];

export function CapabilityRadar() {
  const locale = useLocale() === "cn" ? "cn" : "en";
  const id = useId();
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const [active, setActive] = useState(0);
  const current = disciplines[active];

  function navigate(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const count = disciplines.length;
    const columns = Number(getComputedStyle(event.currentTarget).getPropertyValue("--columns"));
    let next: number;
    switch (event.key) {
      case "ArrowRight": next = (index + 1) % count; break;
      case "ArrowLeft": next = (index + count - 1) % count; break;
      case "ArrowDown": next = (index + columns) % count; break;
      case "ArrowUp": next = (index + count - columns) % count; break;
      case "Home": next = 0; break;
      case "End": next = count - 1; break;
      default: return;
    }
    event.preventDefault();
    refs.current[next]?.focus();
  }

  return (
    <div className={styles.disciplines}>
      <div role="tablist" aria-label={locale === "cn" ? "工作领域" : "Disciplines"} aria-orientation="vertical" className={styles.tabs}>
        {disciplines.map(({ key, icon, label }, i) => (
          <button
            key={key}
            ref={(element) => { refs.current[i] = element; }}
            type="button"
            role="tab"
            id={`${id}-tab-${i}`}
            aria-controls={`${id}-study`}
            aria-selected={active === i}
            tabIndex={active === i ? 0 : -1}
            onFocus={() => setActive(i)}
            onClick={() => setActive(i)}
            onKeyDown={(event) => navigate(event, i)}
          >
            <Icon name={icon} size="control" />
            {label[locale]}
            <Icon name="chevron-right" size="compact" />
          </button>
        ))}
      </div>
      <div className={styles.panel} role="tabpanel" id={`${id}-study`} aria-labelledby={`${id}-tab-${active}`}>
        <WorkshopVisual kind={current.key} cn={locale === "cn"} />
        {/* Shared grid cell reserves the tallest translation as tabs change. */}
        {disciplines.map((item, i) => (
          <div className={styles.copy} key={item.key} aria-hidden={active !== i}>
            <h3>{item.title[locale]}</h3>
            <p>{item.body[locale]}</p>
            <p className={styles.tools}>{item.tools[locale]}</p>
            <div className={styles.links}>
              {item.links.map(({ href, label }) => (
                <Link key={href} href={href} className="text-action">
                  {label}{locale === "cn" ? " 案例" : item.links.length === 1 ? " case study" : ""}
                  <Icon name="arrow-up-right" />
                </Link>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
