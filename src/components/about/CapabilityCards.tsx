"use client";

import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";
import { Check, LoaderCircle, Play, RotateCcw } from "lucide-react";
import { siReact } from "simple-icons";
import { Icon } from "@/components/Icon";
import { Fuji } from "@/components/stack/Fuji";
import { revealTransition } from "@/lib/motion";
import styles from "./CapabilityCards.module.css";

type StudyKind = "design" | "code" | "brand" | "research";
type CapabilityItem = { icon: StudyKind; name: string; desc: string };
type CapabilityCardsProps = { cn: boolean; items: ReadonlyArray<CapabilityItem> };

const cx = (...names: string[]) => names.join(" ");

// Type labels stay in HTML so they keep a readable minimum size as the drawing scales.
const VW = 400;
const VH = 192;
const pin = (x: number, y: number) => ({ left: `${(x / VW) * 100}%`, top: `${(y / VH) * 100}%` });

function Choice({ active, onClick, children, label }: { active: boolean; onClick: () => void; children: ReactNode; label?: string }) {
  return <button type="button" aria-pressed={active} aria-label={label} onClick={onClick} className={styles.choice}>{children}</button>;
}

const documents = [
  { en: "ID card", cn: "身份证" },
  { en: "Passport", cn: "护照" },
  { en: "License", cn: "驾照" },
] as const;

function DocumentIcon({ index }: { index: number }) {
  return (
    <svg viewBox="0 0 60 48" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden>
      {index === 1 ? (
        <>
          <rect x="12" y="2" width="36" height="44" rx="4" />
          <path d="M17 3V45M28 38H37" />
          <circle cx="32" cy="21" r="10" />
          <ellipse cx="32" cy="21" rx="4.5" ry="10" />
          <path d="M22 21H42" />
        </>
      ) : (
        <>
          <rect x="3" y="6" width="54" height="36" rx="5" />
          {index === 0 ? (
            <>
              <circle cx="19" cy="20" r="5" fill="currentColor" />
              <path d="M10 33Q11 26 19 26Q27 26 28 33Z" fill="currentColor" />
              <path d="M34 18H48M34 24H43M34 30H46" />
            </>
          ) : (
            <>
              <path d="M3 15H57M34 24H48M34 30H42M10 32V27L13 21H24L27 27V32ZM10 27H27M13 33V35M24 33V35" />
            </>
          )}
        </>
      )}
    </svg>
  );
}

// Change the arrangement while retaining the selection and keyboard focus.
function LayoutStudy({ cn }: { cn: boolean }) {
  const [columns, setColumns] = useState(false);
  const [selected, select] = useState(0);
  const reduceMotion = useReducedMotion();
  const transition = reduceMotion ? { duration: 0 } : revealTransition;
  return (
    <>
      <div className={styles.layouts} role="group" aria-label={cn ? "选择证件类型" : "Choose a document"} data-columns={columns}>
        {documents.map((doc, i) => (
          <motion.button key={doc.en} type="button" layout transition={transition}
            aria-pressed={selected === i} onClick={() => select(i)}>
            <motion.span layout="position" transition={transition} className={styles.document}><DocumentIcon index={i} /></motion.span>
            <motion.span layout="position" transition={transition}>{cn ? doc.cn : doc.en}</motion.span>
            <motion.span layout="position" transition={transition} className={styles.indicator}>
              {selected === i && <Check strokeWidth={3} aria-hidden />}
            </motion.span>
          </motion.button>
        ))}
      </div>
      <div className={styles.controls} role="group" aria-label={cn ? "证件布局" : "Document layout"}>
        <Choice active={!columns} onClick={() => setColumns(false)}><Icon name="rows-3" />{cn ? "行布局" : "Rows"}</Choice>
        <Choice active={columns} onClick={() => setColumns(true)}><Icon name="columns-3" />{cn ? "列布局" : "Columns"}</Choice>
      </div>
    </>
  );
}

const states = ["idle", "loading", "done"] as const;
type State = typeof states[number];

function StateStudy({ cn }: { cn: boolean }) {
  const [state, setState] = useState<State>("idle");
  const [running, setRunning] = useState(false);
  const labels = cn ? ["待机", "加载", "完成"] : ["Idle", "Loading", "Done"];
  const buttonText = cn ? { idle: "运行预览", loading: "构建中", done: "重新运行" }
    : { idle: "Run preview", loading: "Building…", done: "Run again" };
  const Glyph = state === "idle" ? Play : state === "loading" ? LoaderCircle : RotateCcw;

  // The button plays a complete cycle. The inspector below can hold any single frame.
  useEffect(() => {
    if (!running) return;
    const timer = window.setTimeout(() => {
      setState("done");
      setRunning(false);
    }, 1400);
    return () => window.clearTimeout(timer);
  }, [running]);

  return (
    <>
      <div className={styles.window} data-state={state} data-running={running}>
        <div className={styles.editor}>
          <svg viewBox="0 0 24 24" aria-hidden fill="currentColor"><path d={siReact.path} /></svg>
          <code>&lt;<b>Button</b> state=<b>&quot;{state}&quot;</b> /&gt;</code>
        </div>
        <div className={styles.output}>
          <button type="button" className={styles.run} aria-disabled={state === "loading"}
            onClick={() => { if (state !== "loading") { setRunning(true); setState("loading"); } }}>
            <Glyph size={16} strokeWidth={2} aria-hidden />{buttonText[state]}
          </button>
          <span className={styles.state} role="status">
            {state === "done" && <Check size={15} aria-hidden />}
            {labels[states.indexOf(state)]}
          </span>
        </div>
        <div className={styles.progress} aria-hidden />
      </div>
      <div className={styles.controls} role="group" aria-label={cn ? "组件状态" : "Component state"}>
        {states.map((value, i) => (
          <Choice key={value} active={state === value} onClick={() => { setRunning(false); setState(value); }}>{labels[i]}</Choice>
        ))}
      </div>
    </>
  );
}

const SPECIMEN = { size: 140, x: 200, baseline: 134, bracket: 164 };
const GUIDE = 4;
/* Initial proportions until the browser can measure the chosen face. */
const ASCENT = { serif: { cap: 0.725, x: 0.5215 }, sans: { cap: 0.71, x: 0.543 } };
type Face = keyof typeof ASCENT;

/** Brand & visual · a specimen on its metrics, with brackets that measure its live width. */
function TypeStudy({ cn }: { cn: boolean }) {
  const [serif, setSerif] = useState(true);
  const [spaced, setSpaced] = useState(false);
  const specimen = useRef<SVGTextElement>(null);
  const [span, setSpan] = useState<{ x: number; w: number } | null>(null);
  const [ascent, setAscent] = useState(ASCENT);
  const face: Face = serif ? "serif" : "sans";

  useEffect(() => {
    const measure = () => {
      const node = specimen.current;
      if (!node) return;
      const keep = (x: number, w: number) => setSpan((prev) => (prev && Math.abs(prev.x - x) < 0.05 && Math.abs(prev.w - w) < 0.05 ? prev : { x, w }));
      // getBBox only knows the em box and the tracking after the last
      // letter; the ink comes from a canvas set in the same face, weight
      // and size, placed at each letter's laid-out origin.
      const style = getComputedStyle(node);
      const pen = document.createElement("canvas").getContext("2d");
      if (pen) pen.font = `${style.fontWeight} ${SPECIMEN.size}px ${style.fontFamily}`;
      if (!pen || !pen.font.includes(`${SPECIMEN.size}px`)) {
        const box = node.getBBox();
        if (box.width) keep(box.x, box.width);
        return;
      }
      const upper = pen.measureText("A");
      const lower = pen.measureText("a");
      try {
        const left = node.getStartPositionOfChar(0).x - upper.actualBoundingBoxLeft;
        const right = node.getStartPositionOfChar(1).x + lower.actualBoundingBoxRight;
        if (right > left) keep(left, right - left);
      } catch {
        const box = node.getBBox();
        if (box.width) keep(box.x, box.width);
      }
      const cap = upper.actualBoundingBoxAscent / SPECIMEN.size;
      const x = lower.actualBoundingBoxAscent / SPECIMEN.size;
      if (!(cap > 0.4 && cap < 1 && x > 0.2 && x < cap)) return;
      setAscent((prev) => (Math.abs(prev[face].cap - cap) < 0.002 && Math.abs(prev[face].x - x) < 0.002 ? prev : { ...prev, [face]: { cap, x } }));
    };
    measure();
    // letter-spacing eases over 300ms; read the settled width after it.
    const timer = window.setTimeout(measure, 340);
    document.fonts?.ready.then(measure);
    return () => window.clearTimeout(timer);
  }, [face, spaced]);

  const capY = SPECIMEN.baseline - ascent[face].cap * SPECIMEN.size;
  const xY = SPECIMEN.baseline - ascent[face].x * SPECIMEN.size;
  const labels = (
    <>
      <span className={styles.metricLabel} style={pin(GUIDE, capY)}>{cn ? "大写高度" : "Cap height"}</span>
      {/* x-height reads from the line's right end, so on a small phone it
          never stacks on the cap-height label just above it */}
      <span className={cx(styles.metricLabel, styles.metricLabelEnd)} style={pin(VW - GUIDE, xY)}>{cn ? "x 字高" : "x-height"}</span>
      <span className={styles.metricLabel} style={pin(GUIDE, SPECIMEN.baseline)}>{cn ? "基线" : "Baseline"}</span>
      {span && <span key={face + String(spaced)} className={cx(styles.readout, styles.appear)} style={pin(span.x + span.w / 2, SPECIMEN.bracket)}>{Math.round(span.w)}</span>}
    </>
  );
  return (
    <>
      <div className={styles.spec} aria-hidden>
        {labels}
        <svg viewBox="0 0 400 192" className={styles.visual}>
          <path d={`M${GUIDE} ${capY}H${VW - GUIDE}`} className={cx(styles.guide, styles.metric)} />
          <path d={`M${GUIDE} ${xY}H${VW - GUIDE}`} className={cx(styles.guide, styles.dashed, styles.metric)} />
          <path d={`M${GUIDE} ${SPECIMEN.baseline}H${VW - GUIDE}`} className={styles.axis} />
          <text
            ref={specimen}
            x={SPECIMEN.x}
            y={SPECIMEN.baseline}
            textAnchor="middle"
            className={styles.specimen}
            style={{ fontSize: SPECIMEN.size, fontFamily: serif ? '"Study Serif", Georgia, serif' : "var(--font-geist-sans), var(--font-sans)", letterSpacing: spaced ? "0.16em" : "-0.045em" }}
          >Aa</text>
          {span && (
            <g className={styles.measure}>
              <path d={`M${span.x} 14V148M${span.x + span.w} 14V148`} className={styles.guide} />
              <path d={`M${span.x} ${SPECIMEN.bracket - 6}v12M${span.x + span.w} ${SPECIMEN.bracket - 6}v12`} className={styles.brightLine} />
              <path d={`M${span.x} ${SPECIMEN.bracket}H${span.x + span.w}`} className={styles.contentLine} />
            </g>
          )}
        </svg>
      </div>
      <div className={styles.controls} role="group" aria-label={cn ? "调整字形与字距" : "Typeface and spacing"}>
        <Choice active={serif} onClick={() => setSerif(true)}>{cn ? "衬线" : "Serif"}</Choice>
        <Choice active={!serif} onClick={() => setSerif(false)}>{cn ? "无衬线" : "Sans"}</Choice>
        <Choice active={spaced} onClick={() => setSpaced((value) => !value)} label={cn ? "加宽字距" : "Space — widen letter spacing"}><Icon name="move-horizontal" />{cn ? "字距" : "Space"}</Choice>
      </div>
    </>
  );
}

// Illustrative fixation points on a sample interface, never observed user data.
function FocusStudy({ cn }: { cn: boolean }) {
  const [action, setAction] = useState(false);
  const clip = useId();
  const fixations = action
    ? [[184, 57], [240, 92], [283, 136], [298, 147]]
    : [[123, 82], [189, 42], [244, 58], [177, 103], [134, 119]];
  const scanpath = `M${fixations.map(([x, y]) => `${x} ${y}`).join("L")}`;
  return (
    <>
      <div className={styles.sample}>
        <svg viewBox="0 0 400 192" className={styles.visual} aria-hidden>
          <defs><clipPath id={clip}><rect x="62" y="5" width="276" height="182" rx="14" /></clipPath></defs>
          <g clipPath={`url(#${clip})`}>
            <rect x="62" y="5" width="276" height="182" fill="#262626" />
            <g transform="translate(62 5) scale(.8625)"><Fuji /></g>
            <text x="81" y="168" fontSize="20" fill="white">{cn ? "富士山" : "Mount Fuji"}</text>
            <circle cx="307" cy="160" r="17" fill="white" />
            <path d="M299 160h16m-7-7 7 7-7 7" stroke="#202020" strokeWidth="2" fill="none" />
          </g>
          <rect x="62" y="5" width="276" height="182" rx="14" fill="none" stroke="#555" />
          <g key={String(action)}>
            <path d={scanpath} fill="none" stroke="#111" strokeWidth="3" />
            <path d={scanpath} fill="none" stroke="white" strokeWidth="1.4" strokeDasharray="3 3" />
            {fixations.map(([x, y], index) => (
              <g key={index} transform={`translate(${x} ${y})`}>
                <circle r={index === fixations.length - 1 ? 21 : 10 + index} className={styles.fixation} style={{ animationDelay: `${index * 160}ms` }} />
                <circle r="4" fill="white" stroke="#111" strokeWidth="1.5" />
              </g>
            ))}
            <circle r="5" className={styles.gaze} style={{ offsetPath: `path("${scanpath}")` }} />
          </g>
        </svg>
      </div>
      <div className={styles.controls} role="group" aria-label={cn ? "观察焦点" : "Illustrative gaze path"}>
        <Choice active={!action} onClick={() => setAction(false)}><Icon name="eye" />{cn ? "内容" : "Content"}</Choice>
        <Choice active={action} onClick={() => setAction(true)}><Icon name="arrow-right" />{cn ? "操作" : "Action"}</Choice>
      </div>
    </>
  );
}

const studies = { design: LayoutStudy, code: StateStudy, brand: TypeStudy, research: FocusStudy };

export function CapabilityCards({ cn, items }: CapabilityCardsProps) {
  const id = useId();
  return (
    <div className={styles.grid}>
      {items.map(({ icon, name, desc }) => {
        const Study = studies[icon];
        return (
          <article key={icon} className={styles.card} aria-labelledby={id + "-" + icon}>
            <div className={styles.study}>
              <Study cn={cn} />
            </div>
            <h3 id={id + "-" + icon} className={styles.name}>{name}</h3>
            {desc && <p className={styles.description}>{desc}</p>}
          </article>
        );
      })}
    </div>
  );
}
