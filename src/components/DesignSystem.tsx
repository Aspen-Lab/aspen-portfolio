"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { Download, Folder, Heart, Star } from "lucide-react";
import { designSystem } from "@/lib/work";
import { animateLeaf } from "./asciiLeaf";
import { Icon, outlineProps } from "./Icon";
import { Reveal } from "./Reveal";
import styles from "./DesignSystem.module.css";

const modes = ["ascii", "symbol", "logo"] as const;
const guides = ["typography", "color", "spacing", "icons"] as const;

function Specimen({ kind }: { kind: (typeof guides)[number] }) {
  switch (kind) {
    case "typography":
      return <span className={styles.typeSample}>Aa</span>;
    case "color":
      return <span className={styles.swatches}><i /><i /><i /><i /></span>;
    case "spacing":
      return <span className={styles.spacing}><i /></span>;
    case "icons":
      return <span className={styles.icons}><Folder {...outlineProps("inline")} /><Heart {...outlineProps("inline")} /><Star {...outlineProps("inline")} /></span>;
  }
}

export function DesignSystem({ title }: { title: string }) {
  const t = useTranslations("DesignSystem");
  const [mode, setMode] = useState<(typeof modes)[number]>("ascii");
  const [paused, setPaused] = useState(false);
  const canvas = useRef<HTMLCanvasElement>(null);
  const guide = useRef<HTMLAnchorElement>(null);
  const player = useRef<ReturnType<typeof animateLeaf>>(undefined);
  const action = t(paused ? "play" : "pause");

  useEffect(() => {
    if (!canvas.current || !guide.current) return;
    const animation = animateLeaf(canvas.current, guide.current);
    player.current = animation;
    return () => animation?.destroy();
  }, []);

  useEffect(() => {
    player.current?.pause(paused || mode !== "ascii");
  }, [paused, mode]);

  return (
    <section id="system" className={`container-fluid ${styles.section}`} aria-labelledby="system-title">
      <div className={styles.heading}>
        <h2 id="system-title" className="type-section type-editorial">{title}</h2>
        <div className={styles.actions}>
          <a className={`text-action ${styles.download}`} href={`${designSystem}kit/Aspen-UI-Kit.zip`}>
            <Download {...outlineProps("inline")} />
            {t("kit")}
          </a>
          <a ref={guide} href={designSystem} target="_blank" rel="noreferrer" className={`action-primary ${styles.open}`}>
            {t("open")}
            <Icon name="arrow-up-right" />
          </a>
        </div>
      </div>

      <Reveal amount="some" className={styles.showcase}>
        <div className={styles.stage} data-mode={mode}>
          <div className={styles.preview} aria-hidden="true">
            <canvas ref={canvas} />
            {mode !== "ascii" && <div key={mode} className={styles.vector} />}
          </div>
          <div className={styles.controls} role="group" aria-label={t("preview")}>
            {modes.map((option) => (
              <button type="button" key={option} onClick={() => setMode(option)} aria-pressed={mode === option}>
                {t(option)}
              </button>
            ))}
          </div>
          {mode === "ascii" && (
            <button
              type="button"
              className={`action-icon ${styles.pause}`}
              aria-label={action}
              title={action}
              onClick={() => setPaused(!paused)}
            >
              <Icon name={paused ? "play" : "pause"} size="compact" />
            </button>
          )}
        </div>

        <nav className={styles.guides} aria-label={t("foundations")}>
          {guides.map((kind) => (
            <a key={kind} href={`${designSystem}#${kind}`} target="_blank" rel="noreferrer" className={styles.row}>
              <span className={styles.specimen} aria-hidden="true"><Specimen kind={kind} /></span>
              <span className={styles.label}>
                <span>{t(kind)}</span>
                <span>{t(`${kind}Detail`)}</span>
              </span>
              <Icon name="arrow-up-right" size="control" />
            </a>
          ))}
        </nav>
      </Reveal>
    </section>
  );
}
