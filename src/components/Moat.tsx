"use client";

import { memo, useRef, useState, type CSSProperties, type KeyboardEvent, type ReactNode } from "react";
import { useLocale } from "next-intl";
import { useInView } from "motion/react";
import { combos, type Combo, type Project } from "@/lib/work";
import { axelProject, axelProjectCn } from "@/lib/axel";
import styles from "./Moat.module.css";

const COMBOS_CN: Combo[] = [
  {
    index: "01",
    title: "供应商接入",
    proof: "周期缩短约 40%",
    body: "我为 TikTok Pay 编写了供应商接入指南，帮助越南、马来西亚和印度尼西亚的团队统一接入流程和验收标准。",
  },
  {
    index: "02",
    title: "身份验证",
    proof: "70% → 90%",
    body: "我们在 TikTok Pay 的身份验证流程中显示当前进度，也让用户在证件识别出错时可以纠正。越南新用户的完成率随之提升。",
  },
  {
    index: "03",
    title: "Axel",
    proof: "从设计到代码",
    body: "作为 Axel 的创始设计工程师，我把自己设计的界面写成前端代码，提交给团队评审。我也负责品牌、广告和邮件体验。",
  },
  {
    index: "04",
    title: "设计奖项",
    proof: "2025 年获得三项设计奖",
    body: "获奖作品包括为视障人士设计的手杖 Field of Vision，以及为 CDC NWSS 实验室设计的包装系统 CryoSave。",
  },
  {
    index: "05",
    title: "XING Art",
    proof: "$300K · 1K+ 用户",
    body: "我联合创办了 XING Art，参与产品设计。2025 年，我们获得了 MiraclePlus 的种子前轮投资。后来我转为股东和顾问。",
  },
  {
    index: "06",
    title: "个人投资",
    proof: "年化收益 200%+",
    body: "这是我个人投资组合的年化收益。我会比较一项投资的长期增长潜力和当前价格所反映的市场预期。",
  },
];

const AWARDS = [
  { name: "iF Design Award", project: "Field of Vision" },
  { name: "Red Dot Design Award", project: "Field of Vision" },
  { name: "IDEA Student Award", project: "CryoSave · CDC NWSS" },
];

const v = (vars: Record<string, string | number>) => vars as CSSProperties;

function hexagon(r: number) {
  return Array.from({ length: 6 }, (_, k) => {
    const a = (Math.PI / 3) * k - Math.PI / 2;
    return `${(r * Math.cos(a)).toFixed(2)},${(r * Math.sin(a)).toFixed(2)}`;
  }).join(" ");
}

/* ─── The focus ───────────────────────────────────────────────────────
   A zero-size anchor on the point it marks: the dot, the dashed hexagon
   around it, a dashed leader and the boxed tag at its end. The tag hangs
   centred, or flush to the anchor's side when the point is near an edge
   of the sheet. */

function Focus({
  tag,
  dir = "down",
  align = "center",
  style,
}: {
  tag: string;
  dir?: "down" | "up";
  align?: "center" | "end";
  style?: CSSProperties;
}) {
  return (
    <span className={styles.focus} data-dir={dir} data-align={align} style={style}>
      <svg aria-hidden viewBox="-22 -22 44 44" className={styles.mark}>
        <polygon points={hexagon(17)} className={styles.hex} />
        <circle r="6" className={styles.dot} />
      </svg>
      <span aria-hidden className={styles.leader} />
      <span className={styles.tag}>{tag}</span>
    </span>
  );
}

/* The bright section of a bar shows the change. The dimmer tail shows
   time saved or an open-ended value. */

type Row = {
  label: string;
  value?: string;
  to: number;
  from?: number;
  ghost?: [number, number];
  focus?: boolean;
};

function Bars({
  rows,
  max,
  ticks,
  tag,
}: {
  rows: Row[];
  max: number;
  ticks: { at: number; label?: string }[];
  tag: string;
}) {
  const pct = (n: number) => `${(n / max) * 100}%`;

  return (
    <div className={styles.bars}>
      <div aria-hidden className={styles.gridlines}>
        {ticks.map((t) => (
          <span key={t.at} style={{ left: pct(t.at) }} data-axis={t.at === 0} />
        ))}
      </div>

      {rows.map((r, i) => (
        <div key={r.label} className={styles.row} data-focus={!!r.focus} style={v({ "--i": i })}>
          <p className={styles.rowHead}>
            <span>{r.label}</span>
            {r.value && <span className={styles.rowValue}>{r.value}</span>}
          </p>
          <div className={styles.track}>
            {r.ghost && (
              <span
                aria-hidden
                className={styles.ghost}
                style={{ left: pct(r.ghost[0]), width: pct(r.ghost[1] - r.ghost[0]) }}
              />
            )}
            <span aria-hidden className={styles.fill} data-split={r.from !== undefined} style={{ width: pct(r.to) }}>
              {r.from !== undefined && (
                <span className={styles.gain} style={{ left: `${(r.from / r.to) * 100}%` }} />
              )}
            </span>
            {r.focus && (
              <Focus tag={tag} align={r.to / max > 0.72 ? "end" : "center"} style={{ left: pct(r.to) }} />
            )}
          </div>
        </div>
      ))}

      <div aria-hidden className={styles.axis}>
        {ticks.map((t) => (
          <span
            key={t.at}
            className={styles.tick}
            style={{ left: pct(t.at) }}
            data-edge={t.at === 0 ? "start" : t.at === max ? "end" : undefined}
          >
            {t.label}
          </span>
        ))}
      </div>
    </div>
  );
}

/* ─── A chain of stations ─────────────────────────────────────────────
   Left to right on one hairline, the way the work moves; the line draws
   through and each station lights as it is reached. The last one is the
   handoff, so it is the focus. */

function Chain({ stops, tag }: { stops: string[]; tag: string }) {
  const n = stops.length;
  return (
    <div className={styles.chain} style={v({ "--n": n })}>
      <span aria-hidden className={styles.line}>
        <span className={styles.lineLit} />
      </span>
      {Array.from({ length: n - 1 }, (_, k) => (
        <svg
          key={k}
          aria-hidden
          viewBox="0 0 8 10"
          className={styles.chevron}
          style={v({ left: `${((k + 1) / n) * 100}%`, "--i": k })}
        >
          <path d="M2 1.5 L6 5 L2 8.5" />
        </svg>
      ))}
      <ol className={styles.stations}>
        {stops.map((s, i) => {
          const last = i === n - 1;
          return (
            <li key={s} className={styles.station} style={v({ "--i": i })}>
              <span className={styles.stationMark}>
                {last ? <Focus tag={tag} dir="up" align="end" /> : <span aria-hidden className={styles.node} />}
              </span>
              <span className={styles.stationLabel}>{s}</span>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

/* ─── A path down a rail ──────────────────────────────────────────────
   Stages in the order they happened; no dates, so no time axis. The
   focus stage reads its fact off a dashed leader into the boxed tag. */

function Path({ steps }: { steps: { label: string; tag?: string }[] }) {
  return (
    <ol className={styles.path}>
      {steps.map((s, i) => (
        <li key={s.label} className={styles.step} data-focus={!!s.tag} style={v({ "--i": i })}>
          <span aria-hidden className={styles.stepMark}>
            {s.tag ? (
              <svg viewBox="-22 -22 44 44" className={styles.mark}>
                <polygon points={hexagon(17)} className={styles.hex} />
                <circle r="6" className={styles.dot} />
              </svg>
            ) : (
              <span className={styles.node} />
            )}
          </span>
          <span className={styles.stepLabel}>{s.label}</span>
          {s.tag && (
            <>
              <span aria-hidden className={styles.stepLeader} />
              <span className={`${styles.tag} ${styles.stepTag}`}>{s.tag}</span>
            </>
          )}
        </li>
      ))}
    </ol>
  );
}

function Sheet({ kicker, foot, children }: { kicker: string; foot?: ReactNode; children: ReactNode }) {
  return (
    <figure className={styles.sheet}>
      <figcaption className={styles.kicker}>{kicker}</figcaption>
      <div className={styles.drawing}>{children}</div>
      {foot}
    </figure>
  );
}

/* A count drawn as what it counts: one cell per template, set in tens
   (five by two, like a counting frame) so the number reads at a glance:
   79 is seven full tens and one a cell short. The tens light in turn. */
function Count({ n, label }: { n: number; label: string }) {
  return (
    <div className={styles.count}>
      <p className={styles.figure}>{n}</p>
      <p className={styles.countLabel}>{label}</p>
      <span aria-hidden className={styles.cells}>
        {Array.from({ length: Math.ceil(n / 10) }, (_, t) => (
          <span key={t} className={styles.ten} style={v({ "--i": t })}>
            {Array.from({ length: Math.min(10, n - t * 10) }, (_, k) => (
              <span key={k} />
            ))}
          </span>
        ))}
      </span>
    </div>
  );
}

/* Keep a local fallback when the Axel case has no process diagram. */
const roleSpan = (p: Project) => p.sections?.find((s) => s.span)?.span;
const ROLE_KEPT = {
  en: { stages: ["Explore", "Design", "Build", "Test", "Ship"], total: "From discovery to launch" },
  cn: { stages: ["探索", "设计", "实现", "测试", "上线"], total: "从探索到上线" },
};
const ROLE = { en: roleSpan(axelProject) ?? ROLE_KEPT.en, cn: roleSpan(axelProjectCn) ?? ROLE_KEPT.cn };

function Widget({ index, cn }: { index: number; cn: boolean }) {
  switch (index) {
    case 0:
      // "Integration cycles cut ~40%": the standard cycle is the base (100),
      // the SOP cycle stops about 40% short of it.
      return (
        <Sheet kicker={cn ? "接入周期 · 原流程为 100" : "Integration time · baseline = 100"}>
          <Bars
            max={100}
            ticks={[{ at: 0, label: "0" }, { at: 25 }, { at: 50 }, { at: 75 }, { at: 100, label: "100" }]}
            tag={cn ? "约 −40%" : "≈ −40%"}
            rows={[
              { label: cn ? "原流程" : "Before", to: 100 },
              { label: cn ? "使用接入指南" : "With the guide", to: 60, ghost: [60, 100], focus: true },
            ]}
          />
        </Sheet>
      );

    case 1:
      return (
        <Sheet kicker={cn ? "越南新用户身份验证完成率" : "Identity check completion in Vietnam"}>
          <Bars
            max={100}
            ticks={[{ at: 0, label: "0" }, { at: 25 }, { at: 50, label: "50%" }, { at: 75 }, { at: 100, label: "100%" }]}
            tag={cn ? "提升 20 个百分点" : "+20 percentage points"}
            rows={[
              { label: cn ? "改版前" : "Before", value: "70%", to: 70 },
              { label: cn ? "改版后" : "After", value: "90%", to: 90, from: 70, focus: true },
            ]}
          />
        </Sheet>
      );

    case 2: {
      const role = cn ? ROLE.cn : ROLE.en;
      return (
        <Sheet
          kicker={role.total}
          foot={
            <Count
              n={79}
              label={cn ? "个交易类邮件模板，覆盖注册、取消等环节" : "Transactional email templates, from signup to cancellation"}
            />
          }
        >
          <Chain stops={role.stages} tag={cn ? "提交代码评审" : "Pull request"} />
        </Sheet>
      );
    }

    case 3:
      return (
        <Sheet kicker={cn ? "奖项与作品" : "Awards and projects"}>
          <ol className={styles.awards}>
            {AWARDS.map((a, i) => (
              <li key={a.name} className={styles.award} style={v({ "--i": i })}>
                <span className={styles.awardName}>{a.name}</span>
                <span className={styles.awardFor}>{a.project}</span>
              </li>
            ))}
          </ol>
        </Sheet>
      );

    case 4:
      return (
        <Sheet kicker={cn ? "XING Art 里程碑" : "XING Art milestones"}>
          <Path
            steps={[
              { label: cn ? "联合创办 XING Art" : "Co-founded XING Art" },
              { label: cn ? "$300K 种子前轮" : "$300K pre-seed", tag: "MiraclePlus '25" },
              { label: cn ? "用户达到 1K+" : "Reached 1K+ users" },
              { label: cn ? "转任股东和顾问" : "Shareholder and advisor" },
            ]}
          />
        </Sheet>
      );

    case 5:
      // The dimmer tail stands for the plus sign in 200%+.
      return (
        <Sheet kicker={cn ? "年化收益" : "Annualized return"}>
          <Bars
            max={250}
            ticks={[
              { at: 0, label: "0" },
              { at: 50 },
              { at: 100, label: "100%" },
              { at: 150 },
              { at: 200, label: "200%" },
              { at: 250 },
            ]}
            tag="200%+"
            rows={[{ label: cn ? "个人投资组合" : "Personal portfolio", to: 200, ghost: [200, 250], focus: true }]}
          />
        </Sheet>
      );

    default:
      return null;
  }
}

const Entry = memo(function Entry({ combo, index, cn, on }: { combo: Combo; index: number; cn: boolean; on: boolean }) {
  return (
    <div
      id={`combo-${combo.index}`}
      className={styles.entry}
      role="tabpanel"
      aria-labelledby={`combo-tab-${combo.index}`}
      aria-hidden={!on}
      tabIndex={on ? 0 : -1}
      inert={!on}
    >
      <div className={styles.copy}>
        <h3 className={styles.proof}>{combo.proof}</h3>
        <p className={styles.body}>{combo.body}</p>
      </div>
      <Widget index={index} cn={cn} />
    </div>
  );
});

export function Moat({ inPage = false }: { inPage?: boolean }) {
  const cn = useLocale() === "cn";
  const panel = useRef<HTMLDivElement>(null);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const inView = useInView(panel, { once: true, amount: "some" });
  const [active, setActive] = useState(0);
  const items = cn ? COMBOS_CN : combos;

  function select(index: number) {
    setActive(index);
    tabs.current[index]?.scrollIntoView({ block: "nearest", inline: "nearest" });
  }

  function navigate(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    let next: number;
    if (event.key === "ArrowRight") next = (index + 1) % items.length;
    else if (event.key === "ArrowLeft") next = (index + items.length - 1) % items.length;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = items.length - 1;
    else return;

    event.preventDefault();
    select(next);
    tabs.current[next]?.focus({ preventScroll: true });
  }

  return (
    <div id={inPage ? undefined : "combo"} className={inPage ? undefined : `container-fluid ${styles.section}`}>
      <div role="tablist" aria-label={cn ? "亮点主题" : "Highlight topics"} className={styles.tabs}>
        {items.map((item, i) => (
          <button
            key={item.index}
            ref={(button) => { tabs.current[i] = button; }}
            id={`combo-tab-${item.index}`}
            type="button"
            role="tab"
            className="tab-line"
            aria-selected={active === i}
            aria-controls={`combo-${item.index}`}
            tabIndex={active === i ? 0 : -1}
            onClick={() => select(i)}
            onKeyDown={(event) => navigate(event, i)}
          >
            {item.title}
          </button>
        ))}
      </div>
      <div ref={panel} className={styles.panel} data-run={inView}>
        {items.map((item, i) => (
          <Entry key={item.index} combo={item} index={i} cn={cn} on={active === i} />
        ))}
      </div>
    </div>
  );
}
