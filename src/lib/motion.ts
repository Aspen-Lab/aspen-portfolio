import type { CSSProperties } from "react";

// Share the same timing across CSS, Motion (seconds) and Web Animations (ms).
const ease = [0.16, 1, 0.3, 1] as const;
const feedbackMs = 120;
export const switchMs = 220;
const revealMs = 320;

export const switchTransition = { duration: switchMs / 1000, ease };
export const revealTransition = { duration: revealMs / 1000, ease };

export const motionVars: CSSProperties & Record<`--${string}`, string> = {
  "--ease-arrive": `cubic-bezier(${ease.join(",")})`,
  "--t-feedback": `${feedbackMs}ms`,
  "--t-switch": `${switchMs}ms`,
  "--t-enter": `${revealMs}ms`,
};
