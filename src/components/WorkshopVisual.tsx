import { useId, useState } from "react";
import Image from "next/image";
import {
  ArrowUp, Check, CircleCheck, GitPullRequest, LockKeyhole,
  Plane, PlaneTakeoff, ScanLine,
} from "lucide-react";
import { siClaude, siCursor, siGithub } from "simple-icons";
import { Defs, Night } from "./AxelNight";
import styles from "./WorkshopVisual.module.css";

export type Study = "product" | "frontend" | "brand" | "email" | "ai" | "research";

function Route() {
  return (
    <div className={styles.route}>
      SEA
      <svg viewBox="0 0 150 38" fill="none">
        <path d="M4 30 Q75 -5 146 30" stroke="currentColor" strokeDasharray="2 5" />
        <circle cx="4" cy="30" r="3" fill="currentColor" />
        <circle cx="146" cy="30" r="3" fill="currentColor" />
        <Plane width="22" height="22" x="64" y="2" transform="rotate(45 75 13)" fill="currentColor" strokeWidth="1.5" />
      </svg>
      LAX
    </div>
  );
}

// A search and its selected result on the design canvas.
function Product({ cn }: { cn: boolean }) {
  return (
    <div className={styles.product}>
      <div className={styles.query}>
        <div className={styles.symbol} />
        Seattle to LA, Friday morning
        <ArrowUp />
      </div>
      <div className={styles.selection}>
        <i /><i /><i /><i />
        <div className={styles.result}>
          <span><PlaneTakeoff />{cn ? "阿拉斯加航空" : "Alaska Airlines"}</span>
          <Route />
          <div className={styles.times}>
            <span>7:05 AM</span><span>{cn ? "2 小时 47 分" : "2h 47m"}</span><span>9:52 AM</span>
          </div>
        </div>
        <div className={styles.pointer}>
          <svg viewBox="0 0 36 42"><path d="M3 2l30 21-14 2-8 14z" fill="white" stroke="#111" strokeLinejoin="round" strokeWidth="2" /></svg>
          <span>Aspen</span>
        </div>
      </div>
    </div>
  );
}

function Preview({ cn }: { cn: boolean }) {
  return (
    <div className={styles.preview}>
      <div className={styles.browser}>
        <div className={styles.chrome}>
          <i /><span><LockKeyhole />helloaxel.com</span>
        </div>
        <Image src="/work/axel-home.webp" width={2000} height={1333} sizes="(max-width: 699px) 80vw, 470px" alt="" />
      </div>
      <div className={styles.pull}>
        <svg viewBox="0 0 24 24" fill="currentColor"><path d={siGithub.path} /></svg>
        <div>
          <strong>{cn ? "预览已就绪" : "Preview ready"}</strong>
          <span><GitPullRequest />&lt;FlightCard /&gt;</span>
        </div>
        <CircleCheck />
      </div>
    </div>
  );
}

function Brand() {
  const id = useId();
  const box = { x: 0, y: 0, w: 260, h: 166 };
  return (
    <div className={styles.brand}>
      <div className={styles.proof}>
        <div className={styles.markGrid}><div className={styles.symbol} /></div>
        <div className={styles.swatches}><i /><i /><i /><i /></div>
      </div>
      <div className={styles.poster}>
        <svg viewBox="0 0 260 166">
          <Defs id={id} clip={{ ...box, r: 0 }} />
          <Night id={id} box={box} moon={[213, 34, 14]} amp={[49, 28]} seed={7} clouds={[[189, 50, 40], [13, 94, 36]]} />
        </svg>
        <div className={styles.lockup} />
      </div>
    </div>
  );
}

// Let the visitor try the same missing destination as the Axel case study.
function Confirmation({ cn }: { cn: boolean }) {
  const [missing, setMissing] = useState(false);
  const city = cn ? (missing ? "下一趟" : "洛杉矶") : (missing ? "next" : "Los Angeles");
  return (
    <div className={styles.mail}>
      <div className={styles.letters}>
        <div className={styles.message}>
          <div className={styles.letterhead} aria-hidden>
            <div className={styles.lockup} />
            <span><Check />{cn ? "已确认" : "Confirmed"}</span>
          </div>
          <div aria-live="polite" aria-atomic="true" className={styles.subject}>
            {cn ? "你的" : "Your "}<b key={city}>{city}</b>{cn ? "航班已订好" : " flight is booked"}
          </div>
          <div aria-hidden className={styles.itinerary}>
            <Route />
            <div className={styles.times}><span>7:05 AM</span><span>9:52 AM</span></div>
          </div>
        </div>
      </div>
      <button type="button" role="switch" className={styles.toggle} aria-checked={missing} onClick={() => setMissing(!missing)}>
        {cn ? "缺少城市名称" : "Missing city name"}<i aria-hidden />
      </button>
    </div>
  );
}

function Review({ cn }: { cn: boolean }) {
  const items = cn ? ["代码改动", "交互状态", "测试结果"] : ["Code changes", "Interactions", "Test results"];
  return (
    <div className={styles.review}>
      <svg viewBox="0 0 500 262" className={styles.connectors} stroke="#686868" fill="none">
        <path d="M70 53H130C205 53 135 131 211 131H251M70 209H130C205 209 135 131 211 131H251" />
        <path d="M70 53H130C205 53 135 131 211 131H251M70 209H130C205 209 135 131 211 131H251"
          stroke="white" strokeWidth="2" strokeDasharray="14 210" />
        <circle cx="200" cy="131" r="6" fill="#181818" stroke="#bbb" strokeWidth="2" />
      </svg>
      {[siClaude, siCursor].map(({ title, path }) => (
        <div key={title} className={styles.key}><svg viewBox="0 0 24 24" fill="currentColor"><path d={path} /></svg></div>
      ))}
      <div className={styles.checklist}>
        <strong><ScanLine />{cn ? "人工检查" : "My review"}</strong>
        {items.map(item => <div key={item}><i /><span>{item}</span><Check /></div>)}
      </div>
    </div>
  );
}

function Research({ cn }: { cn: boolean }) {
  // Two photographs on the same study board, one from each test setting.
  return (
    <div className={styles.prints}>
      {[cn ? "实车测试" : "On the road", cn ? "驾驶模拟器" : "Simulator"].map(label => (
        <div key={label} className={styles.print}>
          <div>
            <Image src="/work/hyundai/05-0xdgD29FFB4fkF1yq9QCiy3TUSo.png" width={1997} height={967}
              sizes="(max-width: 699px) 145vw, 940px" alt="" />
          </div>
          <span>{label}</span>
        </div>
      ))}
    </div>
  );
}

const studies = { product: Product, frontend: Preview, brand: Brand, email: Confirmation, ai: Review, research: Research };

export function WorkshopVisual({ kind, cn }: { kind: Study; cn: boolean }) {
  const Scene = studies[kind];
  return (
    <div className={styles.art} aria-hidden={kind === "email" ? undefined : true}>
      <Scene cn={cn} />
    </div>
  );
}
