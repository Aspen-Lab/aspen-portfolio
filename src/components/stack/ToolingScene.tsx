import { CornerDownLeft, Mail, Presentation } from "lucide-react";
import { siClaude, siCursor, siFigma, siModelcontextprotocol, siUnity, siVercel } from "simple-icons";
import styles from "./ToolingScene.module.css";

type ToolingProps = { cn: boolean; compact: boolean; tool: number | null };

// A small programmable keypad. The two wide keys fold into the last row on mobile.
const keys = [
  { name: "Cursor", path: siCursor.path, tool: 0 },
  { name: "Claude", path: siClaude.path, tool: 1 },
  { name: "Figma", path: siFigma.path, tool: null },
  { name: "Unity", path: siUnity.path, tool: 2 },
  { name: "Customer.io", icon: Mail, tool: 3 },
  { name: "PptxGenJS", icon: Presentation, tool: 4 },
  { name: "MCP", path: siModelcontextprotocol.path, tool: null },
  { name: "Preview", path: siVercel.path, tool: null },
];

export function ToolingScene({ compact, cn, tool }: ToolingProps) {
  const stepX = compact ? 92 : 104;
  const stepY = compact ? 72 : 94;
  const columns = compact ? 3 : 5;
  const w = columns * stepX;
  const h = compact ? 216 : 188;

  return (
    <g className={styles.pad} transform={`translate(${((compact ? 320 : 640) - w) / 2} ${(260 - h) / 2 - 2})`}>
      <rect x="-14" y="-12" width={w+28} height={h+30} rx="23" fill="#222" stroke="#565656" />
      <rect x="-14" y="-15" width={w+28} height={h+28} rx="23" fill="#363636" stroke="#797979" />
      <rect x="-3" y="-4" width={w+6} height={h+6} rx="14" fill="#090909" stroke="#454545" />
      {keys.map(({ name, path, icon: Icon, tool: index }, i) => {
        const wide = i >= 6 && (!compact || i === 7);
        const width = stepX * (wide ? 2 : 1) - 6;
        const height = stepY - 16;
        const offset = !compact && i === 7 ? 8 : i;
        const raised = tool !== null && tool === index;
        const white = i === 6 || raised;
        const size = compact ? 20 : 26;
        const label = i === 7 ? (cn ? "预览 PR" : "PR preview") : name;
        const labelSize = wide ? 15 : compact && name.length < 8 ? 15 : 13;
        return (
          <g key={name} transform={`translate(${offset % columns * stepX + 3} ${Math.floor(offset/columns) * stepY + 2})`}>
            <g className={styles.cap} data-light={white} data-selected={raised} style={{ animationDelay: `${i * 210 + 220}ms` }}>
              <rect className={styles.base} y="3" width={width} height={height+6} rx="11" />
              <rect className={styles.top} width={width} height={height} rx="11" />
              <g transform={`translate(${wide ? 19 : (width-size)/2} ${(height-size)/2 - (wide ? 0 : 10)})`}>
                {Icon
                  ? <Icon size={size} strokeWidth="1.6" />
                  : <path d={path} fill="currentColor" transform={`scale(${size/24})`} />}
              </g>
              <text textAnchor={wide ? "start" : "middle"} x={wide ? size + 31 : width/2} y={wide ? height/2 + 5 : height - (compact ? 8 : 14)}
                fontSize={labelSize} fill="currentColor">{label}</text>
              {i === 7 && <CornerDownLeft size="17" x={width-34} y={height/2-9} strokeWidth="1.6" />}
              {wide && i === 6 && <g fill="#555">{[0, 1, 2].map(n =>
                <circle key={n} cx={width-41 + n*9} cy={height/2} r="2" />)}</g>}
            </g>
          </g>
        );
      })}
    </g>
  );
}
