export type ExperienceEntry = {
  id: "axel" | "tiktok" | "hyundai" | "xing" | "cdc" | "gt";
  org: string;
  role: string;
  period: string;
  title: string;
  detail: string;
  src: string | null;
  href: string | null;
};

export function experience(cn: boolean): ExperienceEntry[] {
  return [
    {
      id: "axel",
      org: "Axel · Gordian (YC W19)",
      role: cn ? "创始设计工程师 · 全职" : "Founding Design Engineer · Full-time",
      period: cn ? "2025.12 – 至今" : "Dec 2025 – Present",
      title: cn ? "把预订流程写成代码" : "Building Axel’s booking flow",
      detail: cn
        ? "我把原型写成 React 组件，测试加载和交互状态。每次提交代码时，我会附上可操作的预览，方便团队直接试用。"
        : "I turn prototypes into React components and test the interactions. Each pull request includes a working preview the team can try.",
      src: "/work/axel-home.webp",
      href: "/work/axel",
    },
    {
      id: "tiktok",
      org: "TikTok · PIPO UED",
      role: cn ? "产品设计实习生 · TikTok Pay 身份验证" : "Product Design Intern · TikTok Pay KYC",
      period: cn ? "2025.06 – 09" : "Jun – Sep 2025",
      title: cn ? "改进身份验证流程" : "Identity verification",
      detail: cn
        ? "我参与改版身份验证流程，让用户看见进度、改进身份验证流程。越南新用户的完成率从 70% 升至 90%。"
        : "I helped add a progress indicator and a way to flag the wrong ID. In Vietnam, the share of new users completing verification rose from 70% to 90%.",
      src: "/work/tiktok.png",
      href: "/work/tiktok",
    },
    {
      id: "hyundai",
      org: "Hyundai · HATCI Lab",
      role: cn ? "HMI 设计师 · IONIQ 6 L2+" : "HMI Designer · IONIQ 6 L2+",
      period: cn ? "2025.01 – 05" : "Jan – May 2025",
      title: cn ? "驾驶辅助状态提示" : "Driver handoffs",
      detail: cn
        ? "我参与设计并测试了三套仪表盘界面，让驾驶员能分辨辅助驾驶何时生效、何时暂停，以及何时需要接管。"
        : "I helped design and test three dashboard layouts to show when driver assistance was active and when drivers needed to take over.",
      src: "/work/hyundai/40-87uEUPs8PzUhntr9n1wPYjuPUQ.jpg",
      href: "/work/hyundai",
    },
    {
      id: "xing",
      org: "XING Art",
      role: cn ? "联合创始人兼产品设计师" : "Co-founder & Product Designer",
      period: cn ? "2022.12 – 2025.09" : "Dec 2022 – Sep 2025",
      title: cn ? "和首批用户一起测试绘画工具" : "Testing a drawing app in person",
      detail: cn
        ? "我联合创办了 XING Art，参与产品设计，也和第一批用户一起试画。后来，用户超过了 1,000 人。"
        : "I co-founded XING Art, helped design the app and tested it with our first users. The app grew to over 1,000 users.",
      src: "/about/tiktok-intern.png",
      href: null,
    },
    {
      id: "cdc",
      org: "CDC · NWSS Lab",
      role: cn ? "产品设计师 · CryoSave" : "Product Designer · CryoSave",
      period: cn ? "2023.08 – 12" : "Aug – Dec 2023",
      title: cn ? "实验室样本的冷链包装" : "Keeping lab samples cold",
      detail: cn
        ? "我为 CDC 的 NWSS 实验室设计了样本保温箱 CryoSave。它在 2025 年获得了 IDEA 学生奖。"
        : "I designed CryoSave, an insulated case for sample vials at the CDC’s NWSS Lab. It won an IDEA Student Award in 2025.",
      src: null,
      href: null,
    },
    {
      id: "gt",
      org: "Georgia Tech",
      role: cn ? "工业设计学士" : "BS in Industrial Design",
      period: "2024",
      title: cn ? "工业设计与心理学" : "Industrial design and psychology",
      detail: cn
        ? "我于 2024 年取得工业设计学士学位。2023 年，我也开始学习心理学，后来为全职加入 Axel 暂停了心理学学业。"
        : "I earned my industrial design degree in 2024. I began studying psychology in 2023 and later paused those studies to join Axel full-time.",
      src: "/about/cooking.png",
      href: null,
    },
  ];
}
