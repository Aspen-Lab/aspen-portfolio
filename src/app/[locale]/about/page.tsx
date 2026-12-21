import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Icon } from "@/components/Icon";
import { moreWork, awards } from "@/lib/work";
import type { Locale } from "@/i18n/routing";
import { pageMeta } from "@/lib/seo";
import { TrustBadges } from "@/components/TrustBadges";
import { PhotoReel } from "@/components/PhotoReel";
import { Moat } from "@/components/Moat";

import { Experience } from "@/components/about/Experience";
import { AboutHero } from "@/components/about/AboutHero";
import { CapabilityCards } from "@/components/about/CapabilityCards";
import { AwardCards } from "@/components/about/AwardCards";
import { PastWorkCards } from "@/components/about/PastWorkCards";
import styles from "./about.module.css";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const cn = locale === "cn";

  return pageMeta(locale, "/about", {
    title: cn ? "关于 — Aspen W." : "About — Aspen W.",
    description: cn
      ? "Aspen W. 是 Axel（Gordian，YC W19）的创始设计工程师，负责产品设计、前端开发和品牌视觉。毕业于佐治亚理工学院工业设计专业，也曾在该校学习心理学。"
      : "Founding Design Engineer at Axel (YC W19). I ship frontend PRs and connect design, engineering, brand, and growth. Georgia Tech design and psychology background.",
  });
}

/* ─── Data ─────────────────────────────────────────────────────────── */

type Bi = { en: string; cn: string };
type CapIcon = "design" | "code" | "brand" | "research";

const CAPABILITIES: ReadonlyArray<{ name: Bi; desc: Bi; icon: CapIcon }> = [
  {
    icon: "design",
    name: { en: "Product design", cn: "产品设计" },
    desc: {
      en: "I’ve designed identity checks for TikTok Pay and driver assistance displays for Hyundai.",
      cn: "我为 TikTok Pay 设计了身份验证流程，也为现代汽车设计过驾驶辅助界面。",
    },
  },
  {
    icon: "code",
    name: { en: "Design engineering", cn: "设计工程" },
    desc: {
      en: "At Axel, I turn prototypes into React components and test how they behave as data loads.",
      cn: "在 Axel，我把原型写成 React 组件，测试数据加载时界面的变化。",
    },
  },
  {
    icon: "brand",
    name: { en: "Brand & typography", cn: "品牌与字体" },
    desc: {
      en: "I carry Axel’s visual identity from the product into ad campaigns and booking emails.",
      cn: "从产品到广告和预订邮件，我负责让 Axel 的视觉语言保持一致。",
    },
  },
  {
    icon: "research",
    name: { en: "Research & psychology", cn: "研究与心理学" },
    desc: {
      en: "Studying psychology made me curious about the gap between what people say and what they do.",
      cn: "学心理学时，我开始好奇，为什么人们说的和实际做的常常不一样。",
    },
  },
];

const AWARDS_CN = [
  { title: "iF Design Award", project: "Field of Vision", year: "2025" },
  { title: "Red Dot Design Award", project: "Field of Vision", year: "2025" },
  { title: "IDEA Student Award", project: "CryoSave · CDC NWSS", year: "2025" },
  { title: "Bredendieck Award", project: "Georgia Tech（两次）", year: "" },
  { title: "Humanitarian Award", project: "", year: "" },
  { title: "Atlanta Design Festival", project: "入选", year: "" },
];

const MORE_WORK_CN = [
  { client: "Vulcan Engineering Solutions", role: "UX 设计师 · 结构工程工作流", period: "2025.01 — 05" },
  { client: "Edison Bike", role: "产品设计师 · Piedmont Park Mammoth 电动货运车", period: "2024.01 — 05" },
  { client: "Refracted Lab", role: "自由设计师 · Web3 界面", period: "2024.06 — 08" },
  { client: "上海交通大学", role: "设计研究员 · AI 船舶识别", period: "2024.06 — 08" },
  { client: "CDC NWSS Lab", role: "产品设计师 · CryoSave 包装系统（IDEA 奖）", period: "2023.08 — 12" },
  { client: "XING Art", role: "联合创始人兼产品设计师 · 奇绩创坛投资 30 万美元，用户超千人", period: "2022.12 — 2025.09" },
];

type Photo = { src: string; alt: string; w: number; h: number; caption: Bi };

const ALBUMS: ReadonlyArray<{ key: string; title: Bi; frames: Photo[] }> = [
  {
    key: "life",
    title: { en: "Everyday", cn: "日常" },
    frames: [
      { src: "/about/car-georgia-tech.jpg", w: 1080, h: 1440, alt: "Aspen with a first car at 18, downtown Atlanta at night",
        caption: { en: "My first car, freshman year at Georgia Tech", cn: "大一那年，我有了第一辆车" } },
      { src: "/about/nvidia-line.png", w: 1080, h: 1553, alt: "A tabby cat with white belly, looking up at the camera",
        caption: { en: "My cat, looking up at me", cn: "抬头看我的猫" } },
      { src: "/about/bronze-studio-1.png", w: 1080, h: 1620, alt: "An acoustic guitar on the carpet",
        caption: { en: "My acoustic guitar", cn: "我的木吉他" } },
      { src: "/about/rat-apartment.png", w: 1440, h: 1080, alt: "Two plates of steak with asparagus, potatoes, and sauce",
        caption: { en: "Dinner for my girlfriend and me", cn: "给我和女朋友做的晚餐" } },
      { src: "/about/neuroscience-1.png", w: 1620, h: 1080, alt: "Three friends in silhouette jumping against a sunset sky",
        caption: { en: "One last jump at sunset", cn: "日落前再跳一次" } },
      { src: "/about/neuroscience-2.png", w: 1620, h: 1080, alt: "Portrait of three young men in golden-hour light with mountains behind",
        caption: { en: "Before my friends left for their PhDs", cn: "朋友们出发读博前的最后一天" } },
      { src: "/about/miku-switch.png", w: 1440, h: 1080, alt: "A small mouse inside a clear plastic terrarium with moss, near a window screen",
        caption: { en: "A tiny visitor in my apartment", cn: "公寓里的小访客" } },
    ],
  },
  {
    key: "film",
    title: { en: "Photography", cn: "摄影" },
    frames: [
      { src: "/about/drawing-1.jpg", w: 1184, h: 1776, alt: "Black-and-white photograph of a parking garage alley with trees",
        caption: { en: "An alley beside the parking garage", cn: "停车场旁的小巷" } },
      { src: "/about/sketching-bw.png", w: 1184, h: 1776, alt: "Black-and-white photograph of a brutalist tower against cloudy sky",
        caption: { en: "A tower against the clouds", cn: "云层下的高楼" } },
      { src: "/about/bronze-studio-2.png", w: 1680, h: 1080, alt: "A friend at home holding a Sony camera, taking a photo",
        caption: { en: "There’s always a camera in the room", cn: "屋里总有人带着相机" } },
      { src: "/about/film-washing-1.png", w: 1080, h: 1620, alt: "Close-up black-and-white photo of someone holding a vintage Edixa Reflex 1000 film camera",
        caption: { en: "An Edixa Reflex 1000", cn: "Edixa Reflex 1000 胶片相机" } },
      { src: "/about/film-washing-3.png", w: 1080, h: 1440, alt: "Gloved hand holding a film reel under sink water during developing",
        caption: { en: "Developing film by hand", cn: "自己冲洗胶片" } },
      { src: "/about/film-washing-4.png", w: 1080, h: 1483, alt: "Black-and-white film print of a SUV parked in front of an old brick building",
        caption: { en: "The finished print", cn: "洗出来的照片" } },
    ],
  },
  {
    key: "drawing",
    title: { en: "Sketchbook", cn: "手绘与雕塑" },
    frames: [
      { src: "/about/sketching-2.png", w: 1080, h: 1440, alt: "Charcoal sketch of an eye in progress",
        caption: { en: "Study of an eye in charcoal", cn: "炭笔画的眼睛" } },
      { src: "/about/cool-stuff-roommate.png", w: 2010, h: 1084, alt: "Multiple charcoal sketches of faces and hands on paper",
        caption: { en: "Faces and hands from my sketchbook", cn: "速写本里的脸和手" } },
      { src: "/about/film-washing-2.png", w: 1920, h: 1080, alt: "Drawing class with laptop and projector showing arm sketch references on the wall",
        caption: { en: "An evening in drawing class", cn: "晚上的素描课" } },
      { src: "/about/designing-pals-2.png", w: 1080, h: 1620, alt: "Three bronze-and-clay monk sculptures in a workshop with pegboard wall",
        caption: { en: "At the bronze studio", cn: "在青铜工作室" } },
      { src: "/about/designing-pals-1.png", w: 1620, h: 1080, alt: "Wooden desk with iPad of horse-anatomy refs, sketchbook drawings, sculpted clay animals",
        caption: { en: "From a sketch to a clay model", cn: "从速写到泥稿" } },
      { src: "/about/drawing-app.png", w: 1080, h: 1440, alt: "Nintendo Switch Lite with hand-drawn Hatsune Miku in marker on the back",
        caption: { en: "A hand-drawn Christmas gift for her", cn: "给她的手绘圣诞礼物" } },
      { src: "/about/xing-art-cat.png", w: 1547, h: 1080, alt: "iPad screen showing a stylized anime elf girl in progress in a drawing app",
        caption: { en: "Drawing in the app I designed", cn: "用自己设计的 App 画画" } },
    ],
  },
  {
    key: "desk",
    title: { en: "Workbench", cn: "工作台" },
    frames: [
      { src: "/about/workspace-2.png", w: 1776, h: 1184, alt: "Aspen's desk with dual monitors showing a flip clock and solar system",
        caption: { en: "My desk at home", cn: "家里的工作台" } },
      { src: "/about/cooking.png", w: 2163, h: 1080, alt: "Jupyter notebook with PSYC 3803 brain-science course materials and downsampling visualization",
        caption: { en: "Notes from my neuroscience class", cn: "神经科学课上的笔记" } },
      { src: "/about/illuminated-dice-1.png", w: 1080, h: 1620, alt: "Electronics workbench with soldering iron, microphone, mixed cups and wires",
        caption: { en: "Building a game with my roommate", cn: "和室友一起做桌游" } },
      { src: "/about/illuminated-dice-2.png", w: 1080, h: 1002, alt: "Two glowing dice on a dice tray",
        caption: { en: "Testing the glow", cn: "试试骰子的亮度" } },
      { src: "/about/workspace-1.png", w: 1620, h: 1080, alt: "LiPo battery and circuit board feeding a glowing die in a tray, next to a Polaroid",
        caption: { en: "Our wireless light-up dice", cn: "给桌游做的无线发光骰子" } },
    ],
  },
  {
    key: "summer",
    title: { en: "Summer", cn: "夏天" },
    frames: [
      { src: "/about/gtc-1.png", w: 1080, h: 1080, alt: "Crowd of attendees in winter coats lined up at night outside a convention center",
        caption: { en: "In line at 4 a.m. for a 5090", cn: "凌晨四点排队等 5090" } },
      { src: "/about/jensen-sign.png", w: 1080, h: 1440, alt: "Young man at NVIDIA GTC with conference lanyard, holding a tablet",
        caption: { en: "NVIDIA GTC 2025", cn: "在 NVIDIA GTC 2025" } },
      { src: "/about/if-award-miracleplus.png", w: 1440, h: 1079, alt: "A PC tower at NVIDIA GTC 2025 signed Jensen was here by Jensen Huang",
        caption: { en: "Jensen Huang signed my PC", cn: "黄仁勋在我的电脑上签了名" } },
      { src: "/about/pitching-2.png", w: 1080, h: 1258, alt: "iF Design Award page for Field of Vision — cane for the blind",
        caption: { en: "Field of Vision at the iF Design Award", cn: "Field of Vision 获得 iF 设计奖" } },
      { src: "/about/pitching-1.png", w: 1621, h: 1080, alt: "MiraclePlus 2025 Spring closing ceremony group photo on stage",
        caption: { en: "MiraclePlus, spring 2025 closing ceremony", cn: "奇绩创坛 2025 春季结营" } },
      { src: "/about/tiktok-intern.png", w: 1331, h: 1080, alt: "XING Art booth at trade show — three young men with iPad showing in-progress anime drawing",
        caption: { en: "Testing XING Art with our first users", cn: "XING Art 第一次线下测试" } },
      { src: "/about/closing-1.png", w: 1448, h: 1080, alt: "Group of friends at a restaurant table with burgers, salsa decorations on the wall",
        caption: { en: "My TikTok internship crew", cn: "在 TikTok 实习的伙伴们" } },
      { src: "/about/closing-2.png", w: 1080, h: 1302, alt: "Holding ID badge in front of tall modern office buildings, ByteDance / Volcano Engine",
        caption: { en: "My first day at ByteDance in Shanghai", cn: "在字节跳动上海的第一天" } },
    ],
  },
];

const SECTIONS = {
  "about-trajectory": { en: "Experience", cn: "经历与教育" },
  combo: { en: "Highlights", cn: "工作亮点" },
  "about-capabilities": { en: "What I do", cn: "我的专长" },
  "about-awards": { en: "Awards", cn: "奖项与认可" },
  "about-projects": { en: "Past work", cn: "过往项目" },
  "about-life": { en: "Off the clock", cn: "生活相册" },
};

function Block({ id, locale, children }: {
  id: keyof typeof SECTIONS;
  locale: Locale;
  children: ReactNode;
}) {
  return (
    <section id={id} className={styles.section} aria-labelledby={id + "-title"}>
      <header className={styles.heading}>
        <h2 className="type-section type-editorial" id={id + "-title"}>{SECTIONS[id][locale]}</h2>
        {id === "about-trajectory" && (
          <p>{locale === "cn" ? "选择一段经历，查看对应的作品和成果。" : "Select an entry to see the work behind it."}</p>
        )}
      </header>
      {children}
    </section>
  );
}

export default async function About({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const cn = locale === "cn";

  return (
    <article className={`container-fluid ${styles.page}`}>
      <AboutHero cn={cn} />
      <nav className={styles.jumpNav} aria-label={cn ? "页面目录" : "On this page"}>
        <span className={styles.jumpLabel}>
          <Icon name="arrow-down" size="compact" />{cn ? "跳转至" : "Jump to"}
        </span>
        {Object.entries(SECTIONS).map(([id, title]) => (
          <a key={id} className="text-action" href={`#${id}`}>{title[locale]}</a>
        ))}
      </nav>

      <Block id="about-trajectory" locale={locale}>
        <Experience cn={cn} />
        <p className={styles.badgeLabel}>{cn ? "合作与认可" : "Worked with and recognized by"}</p>
        <TrustBadges label={cn ? "合作与认可" : "Worked with and recognized by"} />
      </Block>

      <Block id="combo" locale={locale}>
        <Moat inPage />
      </Block>

      <Block id="about-capabilities" locale={locale}>
        <p className={styles.note}>
          {cn
            ? "这些是我在工作之余用虚构界面做的交互练习。"
            : "I made these interactive studies outside work, using sample interfaces."}
        </p>
        <CapabilityCards cn={cn} items={CAPABILITIES.map((item) => ({
          icon: item.icon, name: item.name[locale], desc: item.desc[locale],
        }))} />
      </Block>

      <Block id="about-awards" locale={locale}>
        <p className={styles.note}>
          {cn ? "每个奖项旁都是我自己画的抽象图形，点击可以换个角度看。" : "I drew these shapes to mark each award. Select one to rotate it."}
        </p>
        <AwardCards cn={cn} items={cn ? AWARDS_CN : awards} />
      </Block>

      <Block id="about-projects" locale={locale}>
        <PastWorkCards cn={cn} items={cn ? MORE_WORK_CN : moreWork} />
      </Block>

      <Block id="about-life" locale={locale}>
        <PhotoReel cn={cn} albums={ALBUMS.map((album) => ({
          key: album.key,
          label: album.title[locale],
          frames: album.frames.map((photo) => ({ ...photo, caption: photo.caption[locale] })),
        }))} />
      </Block>
    </article>
  );
}
