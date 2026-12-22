import Image from "next/image";
import styles from "./PlayCover.module.css";

const cross = "M-16-48H16V-16H48V16H16V48H-16V16H-48V-16H-16Z";

export function PlayCover({ src, sizes }: { src: string; sizes: string }) {
  return (
    <span className={styles.stage} aria-hidden="true">
      <span className={styles.shell}>
        <svg viewBox="0 0 800 376" className={styles.controls} fill="none">
          <rect x="156" y="28" width="488" height="324" rx="23" fill="#fafafa" />
          <rect x="156" y="24" width="488" height="325" rx="23" fill="#777" />
          <rect x="158" y="28" width="484" height="320" rx="21" fill="#111" stroke="#292929" strokeWidth="3" />
          <g transform="translate(84 169)" strokeLinejoin="round">
            <circle r="61" cy="3" fill="#f5f5f5" />
            <circle r="61" fill="#aaa" />
            <circle r="59" cy="2" fill="#c6c6c6" />
            <path d={cross} stroke="#191919" fill="#191919" strokeWidth="10" transform="translate(0 3)" />
            <path d={cross} stroke="#575757" fill="#353535" strokeWidth="6" transform="translate(0 -4)" />
            <circle r="11" cy="-4" fill="#242424" stroke="#4f4f4f" strokeWidth="2" />
            <path d="M-8-35l8-8 8 8M31-12l8 8-8 8M8 27l-8 8-8-8M-31 4l-8-8 8-8" fill="#898989" />
          </g>
          <g transform="translate(716 169) rotate(-34)">
            <rect x="-73" y="-34" width="146" height="74" rx="37" fill="#fafafa" />
            <rect x="-73" y="-37" width="146" height="74" rx="37" fill="#aaa" />
            <rect x="-71" y="-34" width="142" height="70" rx="35" fill="#bbb" />
            {[-36, 36].map((x) => (
              <g key={x} transform={`translate(${x} 0) rotate(34)`}>
                <circle r="29" fill="#101010" cy="3" />
                <circle r="28" fill="#636363" cy="-4" />
                <circle r="27" fill="#323232" cy="-2" />
                <circle r="22" stroke="#414141" cy="-2" />
              </g>
            ))}
          </g>
          <g strokeLinecap="round">
            <path d="M49 297h22m22 0h22" stroke="#f8f8f8" strokeWidth="15" />
            <path d="M49 294h22m22 0h22" stroke="#353535" strokeWidth="14" />
            <path d="M49 291h22m22 0h22" stroke="#666" strokeWidth="10" />
            {[0, 1, 2, 3, 4].map((i) => (
              <g key={i} transform={`translate(${688 + i * 14} 295) rotate(22)`}>
                <path d="M0-12V16" stroke="#fff" strokeWidth="7" />
                <path d="M0-14V14" stroke="#555" strokeWidth="7" />
              </g>
            ))}
          </g>
          <circle cx="116" cy="49" r="7" fill="#999" />
          <circle cx="116" cy="49" r="5" fill="#fff" />
        </svg>
        <span className={styles.screen}>
          <Image src={src} alt="" fill sizes={sizes} />
        </span>
      </span>
    </span>
  );
}
