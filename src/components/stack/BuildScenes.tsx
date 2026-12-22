import { useId } from "react";
import { Bookmark, Check, MapPin, Plane } from "lucide-react";
import { siReact } from "simple-icons";
import { BackendScene } from "./BackendScene";
import { Fuji } from "./Fuji";
import styles from "./BuildScenes.module.css";

type SceneProps = { cn: boolean; compact: boolean };

function FrontendScene({ cn, compact }: SceneProps) {
  const id = useId();
  const place = cn ? "富士山" : "Mount Fuji";
  const region = cn ? "日本，山梨县" : "Yamanashi, Japan";

  return (
    <>
      <defs>
        <g id={id}><Fuji /></g>
        <clipPath id={id + "-card"}><rect width="320" height="216" rx="14" /></clipPath>
        <clipPath id={id + "-phone"}><rect width="114" height="190" rx="16" /></clipPath>
      </defs>
      {!compact && (
        <g transform="translate(12 48)">
          <g fill="currentColor">
            <rect width="248" height="164" rx="12" fill="#1b1b1b" stroke="#505050" />
            <path d="M0 36H241M34 48V148" stroke="#3e3e3e" />
            <path d={siReact.path} transform="translate(13 10) scale(.7)" />
            <text x="39" y="23" className={styles.mono}>TripCard.tsx</text>
            <g textAnchor="end" className={styles.mono} fill="var(--color-disabled)">
              {[1, 2, 3, 4].map(n => <text key={n} x="22" y={67 + 23 * (n - 1)}>{n}</text>)}
            </g>
            <g className={styles.code}>
              <text x="49" y="67">&lt;TripCard</text>
              <text x="67" y="90"><tspan fill="#aaa">name=</tspan>&quot;{place}&quot;</text>
              <text x="67" y="113"><tspan fill="#aaa">image=</tspan>{"{fuji}"}</text>
              <text x="49" y="136">/&gt;</text>
              <path className={styles.caret} d="M71 123v16" stroke="currentColor" strokeWidth="1.5" />
            </g>
          </g>
        </g>
      )}
      <g transform={compact ? "translate(7 48) scale(.85)" : "translate(234 14)"}>
        <g className={styles.preview}>
          <g clipPath={`url(#${id}-card)`}>
            <rect width="320" height="216" fill="#222" />
            <use href={"#" + id} />
          </g>
          <rect width="320" height="216" rx="14" fill="none" stroke="#666" />
          <text className={styles.title} x="16" y="179">{place}</text>
          <MapPin x="16" y="189" size={14} strokeWidth="1.65" />
          <text x="35" y="201" fontSize={compact ? 16 : 14} fill="#ccc">{region}</text>
          {!compact && <Bookmark x="206" y="173" size={19} strokeWidth="1.5" />}
        </g>
      </g>
      <g transform={compact ? "translate(203 80) scale(.88)" : "translate(494 54)"}>
        <g className={styles.phone}>
          <rect x="-5" y="-5" width="124" height="200" rx="21" fill="#111" stroke="#888" />
          <g clipPath={`url(#${id}-phone)`}>
            <rect width="114" height="190" fill="#242424" />
            <use href={"#" + id} transform="translate(-101 -2) scale(.93)" />
            <rect x="41" y="6" width="32" height="7" rx="4" fill="#111" />
          </g>
          <text x="10" y="161" fontSize={compact ? 17 : 15} fontWeight="500">{place}</text>
          <path d="M40 183h34" stroke="#ccc" strokeWidth="2" strokeLinecap="round" />
        </g>
      </g>
      {compact && (
        <g transform="translate(12 16)">
          <path d={siReact.path} transform="scale(.8)" />
          <text x="28" y="15" fontFamily="var(--font-mono)" fontSize="15">{"<TripCard />"}</text>
        </g>
      )}
    </>
  );
}

// The recipient is a template variable until the pass slides out of the envelope.
function EmailScene({ cn, compact }: SceneProps) {
  return (
    <g transform={compact ? "translate(160 26) scale(.81)" : "translate(320 0)"}>
      <path d="M-187 136 -12 9Q0 2 12 9L187 136V233H-187Z" fill="#292929" stroke="#626262" />
      <path d="M-168 134-6 17Q0 13 6 17L168 134" fill="none" stroke="#525252" strokeDasharray="3 4" />
      <g className={styles.ticket}>
        <path fill="#f4f4f4" d="M-161 38H105a8 8 0 0 0 16 0H161q10 0 10 10V206H-171V48q0-10 10-10Z" />
        <path d="M113 51V197" stroke="#a5a5a5" strokeDasharray="3 4" />
        <image href="/logos/axel.svg" width="329" height="83" transform="translate(-151 55) scale(.205)" />
        <g fill="#161616" fontSize={compact ? 17 : 15} fontWeight="500" textAnchor="end">
          <text className={styles.variable} x="91" y="69">{cn ? "你好，{{ name }}" : "Hi, {{ name }}"}</text>
          <text className={styles.recipient} x="91" y="69">{cn ? "你好，Aspen" : "Hi, Aspen"}</text>
        </g>
        <path d="M-151 85H92" stroke="#c2c2c2" />
        <g fill="#191919" fontSize="34" letterSpacing="-1.5" fontWeight="550">
          <text x="-152" y="126">SEA</text>
          <text x="92" y="126" textAnchor="end">LAX</text>
        </g>
        <path d="M-74 116Q-30 91 14 116" stroke="#555" strokeDasharray="2 3" fill="none" />
        <g className={styles.flight} color="#191919">
          <Plane x="-41" y="94" size={22} transform="rotate(45 -30 105)" fill="currentColor" strokeWidth="1.1" />
        </g>
        <g fill="#494949" fontFamily="var(--font-mono)" fontSize={compact ? 17 : 14}>
          <text x="-151" y="145">07:05</text><text x="92" y="145" textAnchor="end">09:52</text>
        </g>
        <path d="M141 53V177" stroke="#202020" strokeWidth="26" strokeDasharray="2 2 1 1 4 3 2 1 2 3 1 3 3 2 1 1 1 2" />
      </g>
      <path d="M-187 137-26 214H26L187 137V233q0 10-10 10H-177q-10 0-10-10Z" fill="#333" stroke="#666" />
      <path d="M-184 240-42 171Q0 151 42 171L184 240q-2 4-10 4H-174q-8 0-10-4Z" fill="#3c3c3c" stroke="#666" />
      <g transform="translate(0 204)">
        <g className={styles.seal}>
          <circle r="21" fill="#eee" stroke="#242424" strokeWidth="2" />
          <circle r="16" stroke="#b5b5b5" fill="none" />
          <Check x="-10" y="-10" size={20} color="#191919" strokeWidth="2.25" />
        </g>
      </g>
    </g>
  );
}

type BuildSceneProps = SceneProps & {
  kind: "frontend" | "email" | "backend";
  playing: boolean;
};

export function BuildScene({ kind, cn, playing, compact }: BuildSceneProps) {
  return (
    <svg className={styles.scene} viewBox={compact ? "0 0 320 260" : "0 0 640 260"} data-playing={playing} aria-hidden="true" focusable="false">
      {kind === "frontend" && <FrontendScene cn={cn} compact={compact} />}
      {kind === "email" && <EmailScene cn={cn} compact={compact} />}
      {kind === "backend" && <BackendScene cn={cn} compact={compact} playing={playing} />}
    </svg>
  );
}
