import {
  BrainCircuit,
  Braces,
  Database,
  Gamepad2,
  Network,
  PanelsTopLeft,
  PenTool,
  Presentation,
  TextSearch,
  Waves,
  type LucideIcon,
} from "lucide-react";
import {
  siAnthropic,
  siClaude,
  siCursor,
  siDocker,
  siFigma,
  siFramer,
  siGooglegemini,
  siLucide,
  siNextdotjs,
  siOllama,
  siPostgresql,
  siPython,
  siReact,
  siRhinoceros,
  siSqlite,
  siTailwindcss,
  siUnity,
} from "simple-icons";
import type { StackIcon } from "@/lib/work";
import { Icon, iconSizes, outlineProps, type IconName } from "../Icon";

type StackGlyph = LucideIcon | IconName;

const categoryIcons: Record<StackIcon, StackGlyph> = {
  frontend: PanelsTopLeft,
  email: "mail",
  backend: Database,
  ai: BrainCircuit,
  game: Gamepad2,
  design: PenTool,
  tooling: "workflow",
};

type ToolMark = { path: string } | { icon: StackGlyph };

// Keep each row aligned with its category's original items in lib/work.ts.
// Use a semantic outline symbol where a brand mark is unavailable.
const toolMarks: Record<StackIcon, readonly ToolMark[]> = {
  design: [
    { path: siFigma.path },
    { path: siFramer.path },
    { path: siRhinoceros.path },
    { path: "M0 2h9L0 22Zm15 0h9v20ZM12 9l5.7 13h-4l-1.6-4H8Z" },
  ],
  frontend: [
    { path: siNextdotjs.path },
    { path: siReact.path },
    { path: siTailwindcss.path },
    { icon: Waves },
    { path: siLucide.path },
  ],
  email: [
    { icon: "mail" },
    { icon: Braces },
    { icon: "shield" },
    { icon: "code" },
  ],
  backend: [
    { path: siPython.path },
    { path: siSqlite.path },
    { path: siDocker.path },
    { path: siPostgresql.path },
  ],
  ai: [
    { path: siAnthropic.path },
    { path: siGooglegemini.path },
    { path: siOllama.path },
    { icon: TextSearch },
  ],
  game: [
    { path: siUnity.path },
    { icon: Network },
    { icon: Gamepad2 },
  ],
  tooling: [
    { path: siCursor.path },
    { path: siClaude.path },
    { path: siUnity.path },
    { icon: "mail" },
    { icon: Presentation },
  ],
};

function StackSymbol({ glyph: Glyph, size }: { glyph: StackGlyph; size: "inline" | "control" }) {
  return typeof Glyph === "string"
    ? <Icon name={Glyph} size={size} />
    : <Glyph {...outlineProps(size)} />;
}

export function StackCategoryIcon({ kind }: { kind: StackIcon }) {
  return <StackSymbol glyph={categoryIcons[kind]} size="inline" />;
}

export function StackToolIcon({ kind, index }: { kind: StackIcon; index: number }) {
  const mark = toolMarks[kind][index] ?? { icon: categoryIcons[kind] };
  if ("icon" in mark) return <StackSymbol glyph={mark.icon} size="control" />;
  return (
    <svg width={iconSizes.control} height={iconSizes.control} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false">
      <path d={mark.path} />
    </svg>
  );
}
