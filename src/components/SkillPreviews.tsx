import { useId } from "react";
import { GitPullRequest, Plane } from "lucide-react";
import { Defs, Night } from "./AxelNight";
import { panels } from "./heroMorph";
import styles from "./HeroPortrait.module.css";

// The canvas supplies the surfaces and edges. Keep type and precise UI
// details in vector form so they stay readable at small portrait sizes.
export function FlightPreview() {
  return (
    <>
      <path d="M31.5 2V110M176.5 2V110M12 17.5H196M12 94.5H196" stroke="var(--color-disabled)" strokeDasharray="1 3" strokeWidth=".5" />
      <g fill="currentColor" fontFamily="var(--font-geist-sans)" fontSize="18" fontWeight="550" letterSpacing="-.6">
        <text x="48" y="54">SEA</text>
        <text x="160" y="54" textAnchor="end">LAX</text>
      </g>
      <path d="M89 49Q104 34 119 49" stroke="var(--color-mute)" strokeDasharray="2 3" />
      <g className={styles.plane}>
        <Plane x="97" y="35" width="14" height="14" fill="currentColor" strokeWidth="1.25" transform="rotate(45 104 42)" />
      </g>
      <g fill="var(--color-mute)" fontSize="12" fontFamily="var(--font-mono)">
        <text x="48" y="73">7:05</text>
        <text x="160" y="73" textAnchor="end">9:52</text>
      </g>
      <g stroke="var(--color-mute)" strokeWidth=".65">
        <rect x="31.5" y="17.5" width="145" height="77" />
        <path fill="var(--color-paper)" d="M29 15h5v5h-5zM174 15h5v5h-5zM29 92h5v5h-5zM174 92h5v5h-5z" />
      </g>
      <path className={styles.pointer} d="m160 78 25 16-12 2-6 11z" fill="currentColor" stroke="var(--color-paper)" strokeLinejoin="round" strokeWidth="2" />
    </>
  );
}

export function CodePreview() {
  return (
    <>
      <path d="M31 34.5H177" stroke="var(--color-disabled)" strokeWidth=".5" />
      <g fill="var(--color-mute)">
        <circle cx="44" cy="24" r="2" />
        <circle cx="52" cy="24" r="2" />
        <circle cx="60" cy="24" r="2" />
      </g>
      <GitPullRequest x="155" y="18" width="12" height="12" stroke="var(--color-mute)" />
      <path d="M45 47h18m6 0h26M45 85h8m6 0h18" stroke="var(--color-disabled)" strokeWidth="2.5" strokeLinecap="round" />
      <text className={styles.code} x="51" y="70" fontFamily="var(--font-mono)" fontSize="12.5" fill="var(--color-mute)">&lt;<tspan fill="currentColor">FlightCard</tspan> /&gt;</text>
      <g className={styles.check}>
        <circle cx="172" cy="90" r="15" fill="currentColor" stroke="var(--color-paper)" strokeWidth="3" />
        <path d="m166.5 90 4 4 7-8" stroke="var(--color-paper)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </>
  );
}

function rotation({ angle, x, y, w, h }: typeof panels.poster) {
  return `rotate(${angle} ${x + w / 2} ${y + h / 2})`;
}

export function BrandPreview() {
  const id = useId();
  const { poster, logo, mail } = panels;
  return (
    <>
      <Defs id={id} clip={poster} />
      <clipPath id={`${id}-sides`}>
        <path d={`M0 0H${logo.x}V112H0Z M${logo.x + logo.w} 0H208V112H${logo.x + logo.w}Z`} />
      </clipPath>
      <g clipPath={`url(#${id}-sides)`}>
        <g transform={rotation(poster)}>
          <Night id={id} box={poster} moon={[45, 40, 10]} amp={[31, 20]} seed={7} />
        </g>
        <g transform={rotation(mail)}>
          <rect x="146" y="30" width="25" height="18" rx="3" stroke="var(--color-mute)" />
          <path d="m147 32 11.5 9L170 32" stroke="var(--color-mute)" />
          <path d="M144 62h26m-26 8h19m-19 8h24" stroke="var(--color-disabled)" strokeWidth="2" strokeLinecap="round" />
        </g>
      </g>
      <image className={styles.wordmark} href="/logos/axel.svg" x="73" y="48" width="62" height="16" />
    </>
  );
}
