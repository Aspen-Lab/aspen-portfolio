import { useId } from "react";
import Image from "next/image";
import { Plane } from "lucide-react";
import { siClaude, siCursor } from "simple-icons";
import { Icon, outlineProps } from "./Icon";
import { Defs, Night } from "./AxelNight";
import styles from "./WorkshopVisual.module.css";

export type Study = "product" | "frontend" | "brand" | "email" | "ai" | "research";

function Brand() {
  const id = useId();
  const box = { x: 0, y: 0, w: 300, h: 200 };
  return (
    <>
      <svg className={styles.sky} viewBox="0 0 300 200" preserveAspectRatio="none">
        <Defs id={id} clip={{ ...box, r: 0 }} />
        <Night id={id} box={box} moon={[232, 40, 14]} amp={[56, 36]} seed={7} clouds={[[208, 52, 42], [34, 132, 32]]} />
      </svg>
      <div className={styles.lockup} />
    </>
  );
}

function Confirmation({ cn }: { cn: boolean }) {
  return (
    <div className={styles.envelope}>
      <div className={styles.letter}>
        <div className={styles.lockup} />
        <span>{cn ? "你的洛杉矶航班已订好" : "Your Los Angeles flight is booked"}</span>
        <div className={styles.route}>
          SEA <i /><Plane {...outlineProps("control")} /><i /> LAX
        </div>
      </div>
    </div>
  );
}

function Review({ cn }: { cn: boolean }) {
  return (
    <div className={styles.review}>
      <div className={styles.track}>
        <svg viewBox="0 0 100 120" preserveAspectRatio="none">
          <path d="M0 10 C64 10 30 60 80 60 H100 M0 110 C64 110 30 60 80 60" />
        </svg>
      </div>
      {[siClaude, siCursor].map(({ title, path }) => (
        <div key={title} className={styles.app}><svg viewBox="0 0 24 24"><path d={path} /></svg></div>
      ))}
      <div className={styles.checklist}>
        <span><Icon name="code" /> {cn ? "人工检查" : "My review"}</span>
        {(cn ? ["代码改动", "交互状态", "测试结果"] : ["Code changes", "Interactions", "Test results"]).map(item => (
          <div key={item}><Icon name="check" size="compact" /> {item}</div>
        ))}
      </div>
    </div>
  );
}

// Images are illustrations of the adjacent case links, never a second set of controls.
export function WorkshopVisual({ kind, cn }: { kind: Study; cn: boolean }) {
  return (
    <div className={styles.art} key={kind} data-study={kind} aria-hidden="true">
      {kind === "product" && (
        <Image src="/work/axel/search-iphone.webp" fill className={styles.photo} sizes="(max-width: 699px) 100vw, 560px" alt="" />
      )}
      {kind === "frontend" && (
        <div className={styles.window}>
          <div className={styles.bar}>helloaxel.com</div>
          <Image src="/work/axel-home.webp" width={2000} height={1333} sizes="(max-width: 699px) 86vw, 410px" alt="" />
        </div>
      )}
      {kind === "brand" && <Brand />}
      {kind === "email" && <Confirmation cn={cn} />}
      {kind === "ai" && <Review cn={cn} />}
      {kind === "research" && (
        <Image src="/work/hyundai/40-87uEUPs8PzUhntr9n1wPYjuPUQ.jpg" fill className={styles.photo} sizes="(max-width: 699px) 100vw, 560px" alt="" />
      )}
    </div>
  );
}
