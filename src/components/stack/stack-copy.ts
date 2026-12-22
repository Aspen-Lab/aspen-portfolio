import type { StackIcon } from "@/lib/work";

type Copy = {
  label: string;
  note: string;
  linkLabel?: string;
};

// Key copy by discipline so display order never changes its meaning.
export const STACK_CN: Record<StackIcon, Copy> = {
  design: { label: "设计", note: "我在 Figma 里推敲字形和布局，再用原型验证交互。" },
  frontend: { label: "前端", note: "helloaxel.com、Lumen、Pado 和这个作品集都用了这套技术栈。", linkLabel: "看 Lumen" },
  email: { label: "邮件", note: "Axel 的 79 个交易类邮件模板，从入门引导到取消服务。" },
  backend: { label: "后端", note: "Peer 开源论文晨报与 Pado。", linkLabel: "看 Peer" },
  ai: { label: "AI", note: "Peer 按任务选择规则、本地模型或云端模型。", linkLabel: "查看 Peer" },
  game: { label: "游戏", note: "和 Skyler 一起制作 2D Metroidvania，每天投入 1–2 小时。" },
  tooling: { label: "工具链", note: "我通过 MCP 连接 Figma、Unity 和 Customer.io，再用 Vercel 预览和团队一起评审。" },
};

// Short labels and descriptions follow each category’s tool order in lib/work.ts.
export const TOOL_ROLES: Record<StackIcon, { labels: string[]; en: string[]; cn: string[] }> = {
  design: {
    labels: ["Figma", "Framer", "Rhino", "Adobe"],
    en: ["UI, prototypes & design context", "Interactive websites", "3D form & material studies", "Visual assets & finishing"],
    cn: ["界面、原型与设计上下文", "交互网站", "三维形态与材质研究", "视觉素材与后期"],
  },
  frontend: {
    labels: ["Next.js", "React", "Tailwind", "Motion", "Lucide"],
    en: ["Routes, rendering & page structure", "Typed, reusable UI", "Responsive styling", "Interaction & transitions", "Code highlighting & interface icons"],
    cn: ["路由、渲染与页面结构", "有类型的可复用界面", "响应式样式", "交互与过渡", "代码高亮与界面图标"],
  },
  email: {
    labels: ["Customer.io", "Liquid", "Checks", "MJML"],
    en: ["Event-driven delivery", "Personalized content", "Show only the data that exists", "Layouts that survive email clients"],
    cn: ["事件驱动的发送流程", "个性化内容", "只展示真实存在的数据", "适配邮件客户端的布局"],
  },
  backend: {
    labels: ["Python", "SQLite", "Docker", "Postgres"],
    en: ["Concurrent collection & processing", "Local storage & configuration", "Repeatable service environments", "Product data & persistence"],
    cn: ["并发采集与处理", "本地存储与配置", "可复现的服务环境", "产品数据与持久化"],
  },
  ai: {
    labels: ["Anthropic", "Google GenAI", "Ollama", "TF-IDF"],
    en: ["Cloud model integration", "Cloud model integration", "On-device inference", "Deterministic relevance scoring"],
    cn: ["云端模型接入", "云端模型接入", "设备端推理", "确定性的相关性评分"],
  },
  game: {
    labels: ["Unity", "PlayMaker", "2D"],
    en: ["Scenes, collisions & gameplay", "Explicit states & transitions", "2D movement & combat references"],
    cn: ["场景、碰撞与玩法", "明确的状态与切换", "二维移动与战斗参考"],
  },
  tooling: {
    labels: ["Cursor", "Claude", "Unity", "Customer.io", "PptxGenJS"],
    en: ["Implementation in the editor", "Repository-aware build workflows", "Connected game-development tools", "Connected email workflows", "Presentation generation"],
    cn: ["编辑器内的实现工作", "结合仓库上下文的构建流程", "连接游戏开发工具", "连接邮件工作流", "演示文稿生成"],
  },
};
