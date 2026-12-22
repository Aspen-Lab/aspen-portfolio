import { useId } from "react";
import styles from "./Workshop.module.css";

// An Atlantic view in the same dot grid as Axel's sky. The route is decorative.
export function AxelGlobe() {
  const dots = useId();
  return (
    <svg
      className={styles.globe}
      viewBox="0 0 220 156"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <pattern id={dots} width="3.6" height="3.6" patternUnits="userSpaceOnUse">
          <circle cx="1.8" cy="1.8" r="1.14" fill="var(--color-mute)" />
        </pattern>
      </defs>
      <g stroke="var(--color-raised)" strokeWidth=".8">
        <ellipse cx="110" cy="78" rx="110" ry="28" transform="rotate(-24 110 78)" />
        <circle cx="110" cy="78" r="68" fill="var(--activity-bg)" />
        <g stroke="var(--color-well)">
          <ellipse cx="110" cy="78" rx="38" ry="68" />
          <path d="M110 10V146M46 55Q110 91 174 55M43 89Q110 129 177 89M59 123Q110 146 161 123M65 27Q110 50 155 27" />
        </g>
      </g>
      <path
        fill={`url(#${dots})`}
        d="M47 53L53 43 63 30 74 25 84 26 90 21 98 24 96 31 88 35 84 32 79 39 81 45 89 37 94 40 95 47 89 50 97 52 89 55 82 54 77 59 68 64 69 71 65 69 63 65 58 63 54 71 57 76 61 72 63 75 59 79 64 89 60 91 55 82 49 74 46 64Z
           M61 91L70 88 80 95 86 96 92 107 110 114 107 124 100 131 91 134 86 141 80 137 73 122 61 107Z
           M101 22L110 19 116 24 115 31 108 37 104 42 99 34Z
           M115 36L119 32 123 35 121 39 116 39Z
           M124 45L128 38 132 43 132 48 123 49Z
           M132 65L132 57 138 55 133 51 139 45 142 39 145 40 144 34 136 31 137 39 132 40 129 28 135 23 135 17 146 22 158 32 166 41 173 56 175 68 166 59 160 54 153 52 157 58 146 49 151 57 143 52 143 58Z
           M131 66L143 61 149 59 153 64 159 60 164 61 174 74 177 72 176 86 172 101 164 117 155 127 158 114 156 104 151 97 135 100 129 91 127 80Z"
      />
      <g stroke="currentColor" strokeLinecap="round">
        <path d="M9.5 123C16 138 67 129 121 104S217 48 210.5 33" stroke="var(--activity-bg)" strokeWidth="4" />
        <path d="M9.5 123C16 138 67 129 121 104S217 48 210.5 33" strokeDasharray="2 5" strokeWidth="1.4" />
        <circle cx="48" cy="127" r="4" fill="var(--activity-bg)" strokeWidth="1.5" />
        <path d="M24 42h8m-4-4v8M187 118h6m-3-3v6M199 94h3m-1.5-1.5v3" stroke="var(--color-disabled)" />
      </g>
      <g className={styles.flight}>
        <path
          d="M16 0Q15 -2 10 -2H5L-3 -12H-6L-2 -2H-10L-13 -6H-15L-13 0L-15 6H-13L-10 2H-2L-6 12H-3L5 2H10Q15 2 16 0Z"
          fill="currentColor"
          transform="translate(166 80) rotate(-32)"
          stroke="var(--activity-bg)"
          strokeLinejoin="round"
          strokeWidth="4"
          paintOrder="stroke"
        />
      </g>
    </svg>
  );
}
