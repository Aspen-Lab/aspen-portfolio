import { GameScene } from "./GameScene";
import { ModelScene } from "./ModelScene";
import { ToolingScene } from "./ToolingScene";
import styles from "./ExploreScenes.module.css";

type ExploreKind = "ai" | "game" | "design" | "tooling";
type SceneProps = { cn: boolean; compact: boolean };

// Use the paths from the navigation lockup. All handles and metrics below
// are in that SVG’s own coordinates, before the leaf's optical adjustment.
const lockup = "/logos/aspen-lockup-white.svg";
const anchors = [[75.8, 0], [87.6, 55.3], [51.7, 87.5], [1, 110.2], [7.5, 44.9], [44.1, 13.9]];
const handles = [[90.2, 34], [85.3, 74.6], [5.9, 59.6], [9.6, 25.3], [24.7, 16.1], [59.9, 12.1]];

function DesignScene({ compact, guides }: { compact: boolean; guides: boolean }) {
  return (
    <g className={styles.study} data-guides={guides} transform={compact ? "translate(19 91) scale(.60)" : "translate(84 65)"}>
      <g className={styles.construction}>
        <path className={styles.metrics} d="M-21 -2H490M-21 100H490M0 -36V161M93.4 -36V161M470.9 -36V161" />
        <path className={styles.secondaryMetrics} d="M-21 32.2H490M-21 132H490" />
        {[-2, 100].map((y) => [0, 93.4, 470.9].map((x) => (
          <path key={x + "-" + y} className={styles.cross} d={`M${x - 4} ${y}h8m-4-4v8`} />
        )))}
      </g>
      <use href={lockup + "#wordmark"} className={styles.wordmark} fillRule="evenodd" />
      <use href={lockup + "#leaf"} className={styles.leaf} />
      <g className={styles.construction} transform="translate(0 6) scale(.89)">
        <g className={styles.nodes}>
          <path d="M90.2 34 87.6 55.3 85.3 74.6M5.9 59.6 7.5 44.9 9.6 25.3M24.7 16.1 44.1 13.9 59.9 12.1" />
          {handles.map(([x, y]) => <circle key={x} cx={x} cy={y} r={compact ? 3 : 2.25} />)}
          {anchors.map(([x, y]) => (
            <rect key={x} x={x - 3} y={y - 3} width="6" height="6" />
          ))}
        </g>
        <path d="M2 114l-1 25 7-7 10 1Z" className={styles.designCursor} />
      </g>
    </g>
  );
}

type ExploreProps = SceneProps & {
  kind: ExploreKind;
  playing: boolean;
  tool: number | null;
  guides: boolean;
};

export function ExploreScene({ kind, cn, playing, compact, guides, tool }: ExploreProps) {
  return (
    <svg viewBox={compact ? "0 0 320 260" : "0 0 640 260"} className={styles.scene} data-playing={playing} aria-hidden={kind === "ai" ? undefined : true} focusable="false">
      {kind === "ai" && <ModelScene cn={cn} compact={compact} tool={tool} />}
      {kind === "game" && <GameScene cn={cn} compact={compact} playing={playing} />}
      {kind === "design" && <DesignScene compact={compact} guides={guides} />}
      {kind === "tooling" && <ToolingScene cn={cn} compact={compact} tool={tool} />}
    </svg>
  );
}
