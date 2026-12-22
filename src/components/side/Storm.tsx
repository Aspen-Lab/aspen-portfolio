import { useId } from "react";
import { Plane } from "lucide-react";
import s from "./SideCover.module.css";

// Coastline and track simplified from the day-12 map in its 1600 × 1000
// coordinate space. The spirals are graphic accents, not wind data.
const land = `M-20 0H951L927 24 939 58 898 93 880 153 866 157 888 239 878 263 821 320
  791 324 801 279 778 241 799 231 765 201 744 191 737 170 759 132
  719 117 683 133 641 153 663 112 644 82 583 132 570 146 526 161 537 190
  567 195 567 211 610 211 647 184 667 200 674 230 628 251 572 297 615 322
  635 391 655 416 653 438 666 481 624 520 608 576 559 619 555 645 492 668 462 712
  428 731 387 747 336 757 321 791 305 794 300 772 268 754 246 775 232 803
  212 831 235 843 206 875 184 868 154 937 159 987 182 1000H-20Z
  M645 660L628 707 610 737 599 704 605 685 626 661Z
  M265 852L292 829 318 821 305 853 280 870Z
  M1237 0L1294 20 1294 89 1278 116 1252 181 1235 194 1192 294 1157 314
  1083 317 1057 338 1026 324 981 349 967 368 958 344 943 341 956 374
  927 409 919 442 892 422 880 364 924 337 951 344 966 295 1034 273 1064 283
  1095 236 1119 247 1162 207 1188 141 1182 95 1206 58 1224 81 1239 68 1218 38Z`;

export function Storm() {
  const id = useId();
  return (
    <svg className={s.chart} viewBox="0 0 1320 825" fill="none">
      <defs>
        <pattern id={id} width="12" height="12" patternUnits="userSpaceOnUse">
          <circle cx="6" cy="6" r="1.7" fill="#151515" opacity=".38" />
        </pattern>
        <g id={id + "band"}>
          {Array.from({ length: 7 }, (_, i) => (
            <path key={i} d="M-2-45C67-50 100 14 91 78S6 202-141 198"
              transform={`rotate(${i * 6}) scale(${1 + i * .08})`}
              strokeDasharray={i % 3 ? "28 8 3 7" : "60 5 12 5"} />
          ))}
        </g>
      </defs>
      <g transform="translate(16 -122)">
        <path d={land} fill="#d2d2d2" stroke="#aaa" strokeWidth="2" />
        <path className={s.detail} d={land} fill={`url(#${id})`} />
        <path className={s.detail} d="M6 113H1400M6 476H1400M6 803H1400M304 0V1000M600 0V1000M896 0V1000M1192 0V1000"
          stroke="#888" opacity=".5" strokeWidth="1.8" strokeDasharray="5 7" />
        <g stroke="#333">
          <path d="M920 881L846 801 751 676 631 553 526 411 544 311 645 216 704 95" strokeWidth="5" strokeDasharray="12 10" />
          <g fill="#333">
            <circle cx="920" cy="881" r="10" /><circle cx="846" cy="801" r="10" />
            <circle cx="751" cy="676" r="10" /><circle cx="526" cy="411" r="10" />
            <circle cx="544" cy="311" r="10" /><circle cx="645" cy="216" r="10" />
          </g>
          <g transform="translate(631 553)">
            <g className={s.cyclone} strokeWidth="2.5" opacity=".72">
              {[0, 60, 120, 180, 240, 300].map((a) => (
                <use key={a} href={`#${id}band`} transform={`rotate(${a})`} />
              ))}
            </g>
            <circle r="27" fill="#171717" stroke="white" strokeWidth="5" />
            <circle r="8" fill="white" />
          </g>
        </g>
        <path stroke="white" strokeWidth="21" d="M428 731L653 438" />
        <path stroke="#111" strokeWidth="10" d="M428 731L653 438" />
        <g fill="#111" stroke="white" strokeWidth="5">
          <circle cx="428" cy="731" r="16" /><circle cx="653" cy="438" r="16" />
        </g>
        <g transform="translate(512 622) rotate(-7)">
          <Plane x="-52" y="-52" width="104" height="104" className={s.plane} fill="#111" stroke="white" strokeWidth="1" />
        </g>
        <g className={s.detail} fontFamily="var(--font-mono)" fontWeight="600" fontSize="49" fill="#111" stroke="#eee" strokeWidth="11" paintOrder="stroke">
          <text x="305" y="750">HKG</text>
          <text x="682" y="448">SHA</text>
        </g>
      </g>
    </svg>
  );
}
