import {
  ArrowLeftRight, Briefcase, Building2, Camera, Clock3, Columns3, Compass, Flag, Gauge, Globe,
  IdCard, MapPin, Merge, MoveHorizontal, Package, PenTool, Rotate3D, Rows3, Scale, Scan, Shuffle, Split,
  Workflow, type LucideIcon,
} from "lucide-react";

// 14px details, 16px copy, standalone controls or 20px titles, section headings.
export const iconSizes = { compact: 16, inline: 18, control: 20, heading: 24 } as const;
type IconSize = keyof typeof iconSizes;

// Aspen Design System outline paths (src/icons.json) and navigation symbols.
// Extra portfolio symbols use the same 24-unit grid.
const symbols = {
  check: "M3.5 12.25 9 17.75 20.5 6.25",
  copy: "M8 10.5A2.5 2.5 0 0 1 10.5 8H19a2.5 2.5 0 0 1 2.5 2.5V19a2.5 2.5 0 0 1-2.5 2.5h-8.5A2.5 2.5 0 0 1 8 19ZM15.5 5A2.5 2.5 0 0 0 13 2.5H5A2.5 2.5 0 0 0 2.5 5v8A2.5 2.5 0 0 0 5 15.5",
  plus: "M3.75 12h16.5M12 3.75v16.5",
  play: "M5.5 5a1.8 1.8 0 0 1 2.72-1.55l11.6 7a1.8 1.8 0 0 1 0 3.1l-11.6 7A1.8 1.8 0 0 1 5.5 19Z",
  pause: "M5 4.75q0-1.5 1.5-1.5H8q1.5 0 1.5 1.5v14.5q0 1.5-1.5 1.5H6.5Q5 20.75 5 19.25ZM14.5 4.75q0-1.5 1.5-1.5h1.5Q19 3.25 19 4.75v14.5q0 1.5-1.5 1.5H16q-1.5 0-1.5-1.5Z",
  mail: "M2.25 7A2.75 2.75 0 0 1 5 4.25h14A2.75 2.75 0 0 1 21.75 7v10A2.75 2.75 0 0 1 19 19.75H5A2.75 2.75 0 0 1 2.25 17Zm.5-1.5 7.4 6.38a2.8 2.8 0 0 0 3.7 0l7.4-6.38",
  layers: "M2.15 7.5 12 2.4l9.85 5.1L12 12.6ZM2.15 12 12 17.1l9.85-5.1M2.15 16.5 12 21.6l9.85-5.1",
  shield: "M12 2.25a24 24 0 0 0 8.5 3.5v5.4c0 4.65-3.7 8.35-8.5 10.6-4.8-2.25-8.5-5.95-8.5-10.6v-5.4a24 24 0 0 0 8.5-3.5ZM8.25 12l2.5 2.5 5-5",
  user: "M16.35 7a4.35 4.35 0 1 1-8.7 0 4.35 4.35 0 1 1 8.7 0ZM3.75 21.25c0-4.5 3.6-7.25 8.25-7.25s8.25 2.75 8.25 7.25",
  users: "M12.75 7.5a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 1 1 7.5 0ZM2 20c0-3.7 3.1-6.1 7-6.1s7 2.4 7 6.1M16 4a3.75 3.75 0 0 1 0 7.05M17.8 14.2C20.3 15.05 22 17 22 20",
  lock: "M4.5 12a2.5 2.5 0 0 1 2.5-2.5h10a2.5 2.5 0 0 1 2.5 2.5v7a2.5 2.5 0 0 1-2.5 2.5H7A2.5 2.5 0 0 1 4.5 19ZM7.5 9.5V7a4.5 4.5 0 1 1 9 0v2.5M12 14v3",
  eye: "M1.75 12S5.75 4.75 12 4.75 22.25 12 22.25 12 18.25 19.25 12 19.25 1.75 12 1.75 12ZM15.25 12a3.25 3.25 0 1 1-6.5 0 3.25 3.25 0 0 1 6.5 0Z",
  code: "M7 7l-5 5 5 5m10-10 5 5-5 5M14 3.5l-4 17",
  spark: "M10.25 3c1.07 6.72 2.53 8.18 9.25 9.25-6.72 1.07-8.18 2.53-9.25 9.25C9.18 14.78 7.72 13.32 1 12.25 7.72 11.18 9.18 9.72 10.25 3ZM19 2v5m-2.5-2.5h5",
  "arrow-up-right": "M5.5 18.5 18.5 5.5M6 5.5h12.5V18",
  "arrow-left": "M20 12H4m7-7-7 7 7 7",
  "arrow-right": "M4 12h16m-7-7 7 7-7 7",
  "arrow-up": "M12 20V4m-7 7 7-7 7 7",
  "arrow-down": "M12 4v16m-7-7 7 7 7-7",
  "chevron-left": "m15.25 5-7 7 7 7",
  "chevron-right": "m8.75 5 7 7-7 7",
  "rotate-ccw": "M3.7 10a8.4 8.4 0 1 1 .5 6.3M3.5 4v6h6",
  "rotate-cw": "M20.3 10a8.4 8.4 0 1 0-.5 6.3M20.5 4v6h-6",
  x: "m5 5 14 14M5 19 19 5",
  "arrow-left-right": ArrowLeftRight,
  "move-horizontal": MoveHorizontal,
  "rotate-3d": Rotate3D,
  "rows-3": Rows3,
  "columns-3": Columns3,
  scan: Scan,
  shuffle: Shuffle,
  globe: Globe,
  id: IdCard,
  briefcase: Briefcase,
  camera: Camera,
  clock: Clock3,
  location: MapPin,
  pen: PenTool,
  package: Package,
  gauge: Gauge,
  workflow: Workflow,
  building: Building2,
  compass: Compass,
  scale: Scale,
  split: Split,
  merge: Merge,
  loop: "M21 12a9 9 0 1 1-3-6.7M21 4v5h-5",
  flag: Flag,
} satisfies Record<string, string | LucideIcon>;

export type IconName = keyof typeof symbols;

// Use the same attributes for the specialist symbols in the tech stack.
export function outlineProps(size: IconSize) {
  return {
    width: iconSizes[size],
    height: iconSizes[size],
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.55,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": true,
    focusable: false,
    "data-icon-size": size,
  } as const;
}

type Props = { name: IconName; size?: IconSize; className?: string };

/** Decorative by default. The enclosing control supplies its accessible name. */
export function Icon({ name, size = "inline", className }: Props) {
  const Glyph = symbols[name];
  if (!Glyph) return null;
  const props = { ...outlineProps(size), className, "data-icon": name };
  return typeof Glyph === "string" ? (
    <svg {...props}><path d={Glyph} /></svg>
  ) : (
    <Glyph {...props} />
  );
}
