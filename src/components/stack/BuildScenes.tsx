import type { CSSProperties } from "react";
import styles from "./BuildScenes.module.css";

type SceneProps = { cn: boolean; compact?: boolean };

type BuildSceneProps = SceneProps & {
  kind: "frontend" | "email" | "backend";
  playing: boolean;
};

function Flow({ d, delay = 0 }: { d: string; delay?: number }) {
  return (
    <g fill="none">
      <path d={d} className={styles.connection} />
      <path d={d} pathLength="100" className={styles.packet} style={{ "--delay": delay + "ms" } as CSSProperties} />
    </g>
  );
}

function TripSource() {
  const code = ["export function TripCard() {", "  return (", "    <article>", "      <h2>A place to go.</h2>", "      <Button>Explore</Button>", "    </article>", "  );", "}"];
  return (
    <>
      <g className={styles.input}>
        <rect x="4" y="17" width="312" height="226" rx="8" className={styles.surface} />
        <path d="M4 44H316" className={styles.rule} />
        <path d="m20 28-3 3 3 3m5-6 3 3-3 3" className={styles.glyph} />
        <text x="38" y="36" className={styles.filename}>TripCard.tsx</text>
        <path d="M292 31h9" className={styles.rule} />
        <rect x="35" y="143" width="276" height="20" className={styles.codeHighlight} />
        {code.map((line, i) => (
          <g key={line}>
            <text x="22" y={78 + i * 20} className={styles.lineNumber}>{i + 1}</text>
            <text x="38" y={78 + i * 20} xmlSpace="preserve" className={i === 4 ? styles.codeBright : styles.code}>{line}</text>
          </g>
        ))}
      </g>
      <Flow d="M316 130H337" delay={350} />
      <path d="m331 126 5 4-5 4" className={styles.glyph} />
    </>
  );
}

function FrontendScene({ cn, compact }: SceneProps) {
  return (
    <>
      {!compact && <TripSource />}
      <g transform={compact ? "translate(-325 0)" : undefined}>
        <rect x="343" y="17" width="284" height="226" rx="8" className={styles.surface} />
        <path d="M343 44H627" className={styles.rule} />
        <circle cx="356" cy="31" r="2" className={styles.dimFill} />
        <circle cx="364" cy="31" r="2" className={styles.dimFill} />
        <circle cx="372" cy="31" r="2" className={styles.dimFill} />
        <text x="485" y="36" textAnchor="middle" className={compact ? styles.filename : styles.micro}>
          {compact ? "<TripCard />" : cn ? "组件预览" : "Component preview"}
        </text>
        <g className={styles.frontendResult}>
          <rect x="359" y="58" width="252" height="93" rx="2" fill="var(--color-soft)" />
          <circle cx="565" cy="84" r="14" fill="var(--color-ink)" />
          <path d="M359 118 398 90 410 95 437 78 453 95 463 92 487 112 511 96 553 121 568 115 611 139V151H359Z" fill="var(--grey-3)" />
          <path d="M359 107 382 113 412 106 461 123 502 116 530 96 540 101 553 99 585 112 611 106V151H359Z" fill="var(--color-line)" />
          <path d="M359 122 399 129 431 126 456 134 475 133 511 141 555 121 574 124 611 118V151H359Z" fill="var(--color-paper)" />
          <text x="359" y="184" className={styles.previewHeading}>{cn ? "下一站，出发。" : "A place to go."}</text>
          <path d="M359 198h126" className={styles.placeholder} />
          <path d="M359 209h87" className={styles.placeholder} />
          <g className={styles.buttonReveal}>
            <rect x="522" y="179" width="89" height="36" rx="3" fill="var(--color-ink)" />
            <text x="531" y="202" className={styles.buttonText}>{cn ? "探索" : "Explore"}</text>
            <path d="M588 197h11m-4-4 4 4-4 4" fill="none" stroke="var(--color-on-action)" strokeWidth="1.25" />
          </g>
        </g>
      </g>
    </>
  );
}

function EmailSource({ cn, compact }: SceneProps) {
  if (compact) {
    return (
      <g textAnchor="middle">
        <g className={styles.input}>
          <rect x="8" y="51" width="102" height="64" rx="7" className={styles.surface} />
          <text x="59" y="76" className={styles.filename}>{cn ? "事件数据" : "event.json"}</text>
          <text x="59" y="99" className={styles.codeBright}>{'"Traveler"'}</text>
        </g>
        <Flow d="M59 115V145" delay={200} />
        <rect x="8" y="145" width="102" height="64" rx="7" className={styles.surface} />
        <text x="59" y="170" className={styles.filename}>Liquid</text>
        <text x="59" y="193" className={styles.codeBright}>{"{{ name }}"}</text>
        <Flow d="M110 177H131" delay={600} />
        <path d="m55 136 4 4 4-4M122 173l4 4-4 4" className={styles.glyph} />
      </g>
    );
  }

  return (
    <>
      <g className={styles.input}>
        <path d="M4 56h142l12 12v136H4Z" className={styles.surface} />
        <path d="M146 56v12h12M4 88h154" className={styles.rule} />
        <text x="16" y="77" className={styles.filename}>{cn ? "事件数据" : "event.json"}</text>
        <text x="16" y="114" className={styles.codeBright}>{"{"}</text>
        <text x="28" y="136" className={styles.code}>{'"name":'}</text>
        <text x="40" y="158" className={styles.codeBright}>{'"Traveler"'}</text>
        <text x="16" y="182" className={styles.codeBright}>{"}"}</text>
      </g>
      <Flow d="M158 130H178" delay={200} />
      <path d="M173 126l5 4-5 4" className={styles.glyph} />
      <g>
        <rect x="184" y="28" width="248" height="204" rx="8" className={styles.surface} />
        <path d="M184 58H432" className={styles.rule} />
        <text x="198" y="48" className={styles.filename}>welcome.liquid</text>
        <rect x="194" y="118" width="228" height="22" rx="1" className={styles.templateHighlight} />
        <text x="198" y="90" className={styles.code}>{"{% if customer.name %}"}</text>
        <text x="198" y="112" className={styles.codeBright}>Hello,</text>
        <text x="198" y="134" className={styles.codeBright}>{"{{ customer.name }}"}</text>
        <text x="198" y="160" className={styles.code}>{"{% else %}"}</text>
        <text x="198" y="182" className={styles.codeBright}>Hello, traveler</text>
        <text x="198" y="208" className={styles.code}>{"{% endif %}"}</text>
      </g>
      <Flow d="M432 130H445" delay={600} />
      <path d="M440 126l5 4-5 4" className={styles.glyph} />
      <text x="81" y="228" textAnchor="middle" className={styles.micro}>{cn ? "示例数据" : "Sample payload"}</text>
    </>
  );
}

function EmailScene({ cn, compact }: SceneProps) {
  return (
    <>
      <EmailSource cn={cn} compact={compact} />
      <g transform={compact ? "translate(-319 0)" : undefined}>
        <g className={styles.emailResult}>
          <rect x="450" y="17" width="177" height="227" rx="7" fill="var(--color-ink)" />
          <path d="M464 39h24" fill="none" stroke="var(--color-on-action)" strokeWidth="2" />
          <text x="613" y="44" textAnchor="end" className={styles.paperMicro}>{cn ? "收件箱" : "Inbox"}</text>
          <path d="M464 54h149" fill="none" stroke="var(--color-soft)" />
          <text x="464" y="82" className={styles.emailGreeting}>{cn ? "你好，Traveler。" : "Hello, Traveler."}</text>
          <path d="M465 97h125m-125 9h102" stroke="var(--color-soft)" strokeWidth="2" />
          <rect x="464" y="123" width="149" height="61" fill="var(--grey-3)" />
          <path d="m473 173 129-34m-64 17-7-20 10 3 11 13m-3 5-3 15 7-2 10-18" fill="none" stroke="var(--color-ink)" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="464" y="197" width="149" height="28" rx="2" fill="var(--color-on-action)" />
          <text x="538" y="216" textAnchor="middle" className={styles.emailButton}>{cn ? "查看详情" : "View details"}</text>
        </g>
      </g>
    </>
  );
}

function BackendScene({ cn, compact }: SceneProps) {
  const sources = ["arXiv", "OpenAlex", "Semantic Scholar"];
  const stages = ["fetch()", "normalize()", "deduplicate()", "store()"];
  const step = compact ? 29 : 38;
  const result = cn ? "结构化存储" : "Indexed records";
  return (
    <>
      {compact ? (
        <g textAnchor="middle">
          <text x="160" y="24" className={styles.micro}>{sources.join(" · ")}</text>
          <Flow d="M160 34V54" delay={180} />
          <Flow d="M160 208V229" delay={950} />
          <path d="M156 44l4 4 4-4M156 219l4 4 4-4" className={styles.glyph} />
          <text x="160" y="247" className={`${styles.micro} ${styles.databaseResult}`}>{result}</text>
        </g>
      ) : (
        <>
          {sources.map((source, i) => (
            <g key={source} className={styles.source} style={{ "--i": i } as CSSProperties}>
              <path d={"M13 " + (37 + i * 67) + "h155l10 10v39H13Z"} className={styles.surface} />
              <path d={"M168 " + (37 + i * 67) + "v10h10"} className={styles.rule} />
              <path d={"M25 " + (51 + i * 67) + "h9m-9 5h9m-9 5h6"} className={styles.glyph} />
              <text x="44" y={61 + i * 67} className={styles.name}>{source}</text>
              <path d={"M44 " + (71 + i * 67) + "h" + (i === 2 ? 107 : 77)} className={styles.placeholder} />
            </g>
          ))}
          <Flow d="M178 62H192Q204 62 204 76V117Q204 130 217 130H232" delay={180} />
          <Flow d="M178 129H232" delay={340} />
          <Flow d="M178 196H192Q204 196 204 182V143Q204 130 217 130H232" delay={500} />
          <Flow d="M449 130H501" delay={950} />
          <path d="M227 126l5 4-5 4M496 126l5 4-5 4" className={styles.glyph} />
          <g className={styles.databaseResult}>
            <rect x="510" y="51" width="116" height="167" rx="8" className={styles.surface} />
            <path d="M510 80H626" className={styles.rule} />
            <path d="M521 63h8v8h-8Zm4 0v8m-4-4h8" className={styles.glyph} />
            <text x="537" y="71" className={styles.filename}>papers</text>
            <path d="M510 112H626M510 146H626M510 180H626" className={styles.rule} />
            {[0, 1, 2, 3].map((i) => <g key={i}><path d={"M522 " + (95 + i * 34) + "h" + (i % 2 === 0 ? 70 : 54)} className={styles.placeholder} /><path d={"M522 " + (103 + i * 34) + "h" + (i % 2 === 0 ? 38 : 60)} className={styles.placeholderQuiet} /></g>)}
          </g>
          <text x="568" y="246" textAnchor="middle" className={styles.micro}>{result}</text>
        </>
      )}
      <g transform={compact ? "translate(56 54)" : "translate(241 30)"}>
        <rect width="208" height={compact ? 154 : 204} rx="8" className={styles.surface} />
        <path d="M0 31H208" className={styles.rule} />
        <text x="15" y="21" className={styles.filename}>pipeline.py</text>
        <g transform={compact ? "translate(21 50)" : "translate(21 57)"}>
          <path d={`M0 0V${step * (stages.length - 1)}`} className={styles.rule} />
          {stages.map((stage, i) => (
            <g key={stage} transform={`translate(0 ${i * step})`}>
              <g className={styles.stage} style={{ "--i": i } as CSSProperties}>
                <circle r="3" fill="var(--color-ink)" />
                <text x="17" y="5" className={styles.codeBright}>{stage}</text>
                <path d="M164 -3l3 3 5-6" className={styles.stageCheck} />
              </g>
            </g>
          ))}
        </g>
      </g>
    </>
  );
}

export function BuildScene({ kind, cn, playing, compact }: BuildSceneProps) {
  return (
    <svg className={styles.scene} viewBox={compact ? "0 0 320 260" : "0 0 640 260"} data-playing={playing} aria-hidden="true" focusable="false">
      {kind === "frontend" && <FrontendScene cn={cn} compact={compact} />}
      {kind === "email" && <EmailScene cn={cn} compact={compact} />}
      {kind === "backend" && <BackendScene cn={cn} compact={compact} />}
    </svg>
  );
}
