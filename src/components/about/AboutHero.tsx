"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { Icon } from "@/components/Icon";
import { AboutFacts } from "./AboutFacts";
import { DitherPortrait } from "./DitherPortrait";
import styles from "./AboutHero.module.css";

const portrait = "/about/aspen-avatar.png";

function LocalTime({ cn }: { cn: boolean }) {
  const [time, setTime] = useState("");
  useEffect(() => {
    const formatter = new Intl.DateTimeFormat(cn ? "zh-CN" : "en-US", {
      hour: "numeric", minute: "2-digit", timeZone: "America/Los_Angeles",
    });
    const update = () => setTime(formatter.format(new Date()));
    update();
    const timer = setInterval(update, 15000);
    return () => clearInterval(timer);
  }, [cn]);
  return (
    <span title={cn ? "贝尔维尤当地时间" : "Local time in Bellevue"}>
      <Icon name="clock" size="compact" />{time || "—"} PT
    </span>
  );
}

function PortraitCompare({ cn }: { cn: boolean }) {
  const [split, setSplit] = useState(64);
  return (
    <div className={styles.compare} data-spec="portrait" style={{ "--split": split + "%" } as CSSProperties}>
      <Image src={portrait} unoptimized loading="eager" alt={cn ? "Aspen 的黑白肖像" : "Aspen in black and white"} fill />
      <DitherPortrait
        src={portrait}
        label={cn ? "Aspen 的点阵肖像" : "Dithered portrait of Aspen"}
        className={styles.canvas}
      />
      <span className={styles.divider} aria-hidden />
      <span className={styles.handle} aria-hidden><Icon name="move-horizontal" size="control" /></span>
      <input
        className={styles.range}
        type="range"
        min={0}
        max={100}
        value={split}
        aria-label={cn ? "对比原始照片和点阵肖像" : "Compare the photo and dithered portrait"}
        aria-valuetext={cn ? `原图 ${split}%，点阵 ${100 - split}%` : `${split}% photo, ${100 - split}% dither`}
        onChange={event => setSplit(event.currentTarget.valueAsNumber)}
      />
    </div>
  );
}

type Specs = { name: string; role: string; portrait: string };

export function AboutHero({ cn }: { cn: boolean }) {
  const [inspect, setInspect] = useState(false);
  const [specs, setSpecs] = useState<Specs>({ name: "", role: "", portrait: "" });
  const hero = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!inspect || !hero.current) return;
    const observer = new ResizeObserver(entries => {
      const next: Partial<Specs> = {};
      for (const { target, contentRect } of entries) {
        const key = target.getAttribute("data-spec") as keyof Specs;
        const { fontSize, lineHeight } = getComputedStyle(target);
        next[key] = key === "portrait"
          ? `${Math.round(contentRect.width)} × ${Math.round(contentRect.height)} px`
          : `${Math.round(parseFloat(fontSize))} / ${Math.round(parseFloat(lineHeight))} px`;
      }
      setSpecs(current => ({ ...current, ...next }));
    });
    hero.current.querySelectorAll("[data-spec]").forEach(element => observer.observe(element));
    return () => observer.disconnect();
  }, [inspect]);

  return (
    <section ref={hero} className={styles.hero} data-inspect={inspect} aria-labelledby="about-title">
      <div className={styles.identity}>
        <h1 className="type-display type-editorial" lang="en" id="about-title" data-spec="name">Aspen W.</h1>
        <p className={styles.role} data-spec="role">{cn ? "Axel 创始设计工程师" : "Founding Design Engineer at Axel"}</p>
        <p className={styles.place}>
          <span><Icon name="location" size="compact" />{cn ? "华盛顿州贝尔维尤" : "Bellevue, Washington"}</span>
          <LocalTime cn={cn} />
        </p>
      </div>
      <figure className={styles.portrait}>
        <PortraitCompare cn={cn} />
        <figcaption className={styles.caption}>
          <span>{cn ? "拖动滑块对比原图" : "Drag to compare"}</span>
          <button
            className={`text-action ${styles.inspect}`}
            type="button"
            onClick={() => setInspect(value => !value)}
            aria-expanded={inspect}
            aria-controls="about-specs"
          >
            <Icon name={inspect ? "x" : "scan"} size="inline" />
            {inspect ? (cn ? "隐藏标注" : "Hide specs") : (cn ? "查看尺寸" : "Inspect layout")}
          </button>
        </figcaption>
        <div id="about-specs" className={styles.specs} hidden={!inspect}>
          <p>{cn ? "字号 / 行高" : "Type size / line height"}</p>
          <dl>
            <dt>{cn ? "姓名" : "Name"}</dt><dd>{specs.name}</dd>
            <dt>{cn ? "职位" : "Role"}</dt><dd>{specs.role}</dd>
            <dt>{cn ? "肖像尺寸" : "Portrait size"}</dt><dd>{specs.portrait}</dd>
          </dl>
        </div>
      </figure>
      <AboutFacts cn={cn} />
    </section>
  );
}
