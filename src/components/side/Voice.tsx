import styles from "./SideCover.module.css";

// A section of the ring twists as it travels around Juno's voice.
const sections = Array.from({ length: 112 }, (_, i) => {
  const a = (2 * Math.PI * i) / 112;
  const radius = 113 + 8 * Math.sin(3 * a + .6) + 3 * Math.cos(2 * a);
  const tilt = 47 * Math.sin(2 * a + .8) + 28;
  return `rotate(${i * 360 / 112}) translate(${radius.toFixed(2)}) rotate(${tilt.toFixed(2)})`;
});

// A quieter line on either side of the voice, at the cadence of the call.
const signal = Array.from({ length: 120 }, (_, i) => {
  const x = i * 6;
  const d = Math.abs(360 - x);
  if (d < 178 || x < 8) return "";
  const level = Math.sin((d - 178) / 182 * Math.PI) ** 2;
  const y = 3 + level * (10 + 53 * Math.cos(x * .042) ** 4 + 22 * Math.sin(i * 23) ** 6);
  return `M${x} ${(200 - y).toFixed(1)}V${(200 + y).toFixed(1)}`;
}).join("");

export function Voice() {
  return (
    <svg className={styles.voice} viewBox="0 0 720 400" fill="none" stroke="white">
      <path d={signal} strokeLinecap="round" strokeWidth="2" strokeDasharray=".1 4" opacity=".52" />
      <g className={styles.orb}>
        <g transform="translate(360 200)" strokeWidth=".95">
          {sections.map((transform, i) => (
            <ellipse key={i} rx="57" ry="28" transform={transform} opacity={i % 4 ? ".62" : "1"} />
          ))}
        </g>
      </g>
      <g strokeLinecap="round" strokeWidth="6">
        <path d="M332 196v8M346 186v28M360 176v48M374 190v20M388 195v10" />
      </g>
    </svg>
  );
}
