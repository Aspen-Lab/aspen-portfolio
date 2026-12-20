"use client";

import { useEffect, useRef, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { ArrowUpRight, Pause, Play } from "lucide-react";
import { aspenGuide } from "@/lib/work";
import { animateLeaf } from "./asciiLeaf";
import { Reveal } from "./Reveal";
import styles from "./DesignSystem.module.css";

export function DesignSystem() {
  const locale = useLocale() === "cn" ? "cn" : "en";
  const t = useTranslations("DesignSystem");
  const canvas = useRef<HTMLCanvasElement>(null);
  const link = useRef<HTMLAnchorElement>(null);
  const player = useRef<ReturnType<typeof animateLeaf>>(undefined);
  const [paused, setPaused] = useState(false);
  const label = t(paused ? "play" : "pause");

  useEffect(() => {
    if (!canvas.current || !link.current) return;
    const animation = animateLeaf(canvas.current, link.current);
    player.current = animation;
    return () => animation?.destroy();
  }, []);

  useEffect(() => { player.current?.pause(paused); }, [paused]);

  return (
    <Reveal className="container-fluid">
      <section className={styles.grid} aria-labelledby="aspen-title">
        <div className={styles.art}>
          <div className={styles.leaf}>
            <canvas ref={canvas} aria-hidden="true" />
            <button
              type="button"
              className={styles.toggle}
              aria-label={label}
              title={label}
              onClick={() => setPaused((value) => !value)}
            >
              {paused ? <Play size={15} fill="currentColor" /> : <Pause size={15} fill="currentColor" />}
            </button>
          </div>
        </div>
        <div className={styles.copy}>
          <h2 id="aspen-title">{aspenGuide.name}</h2>
          <p className={styles.tagline}>{aspenGuide.tagline[locale]}</p>
          <a
            ref={link}
            href={aspenGuide.href}
            target="_blank"
            rel="noreferrer"
            aria-label={`${t("open")} · ${aspenGuide.name}`}
            className={styles.enterLink}
          >
            <span>{t("open")}</span>
            <ArrowUpRight size={16} strokeWidth={1.6} aria-hidden />
          </a>
        </div>
      </section>
    </Reveal>
  );
}
