import { useId } from "react";
import { siTiktok } from "simple-icons";
import s from "./TiktokCover.module.css";

// A fictional security engraving, independent of any person's biometric data.
// Offset the ridge endings along the arch so the breaks don't form a seam.
const ridges = Array.from({ length: 17 }, (_, i) => {
  const r = 7 * (i + 1);
  return {
    path: `M${-r - 55} 140 C${-r + 7} 65 ${-r} 40 ${-r} 0
      C${-r} ${-1.47 * r} ${r} ${-1.47 * r} ${r} 0
      C${r} 60 ${r - 10} 97 ${r - 52} 148`,
    offset: (47 * i + 13 * i * i) % 132,
  };
});

function SecurityPrint() {
  const id = useId();
  return (
    <g transform="translate(282 196) rotate(17)">
      <clipPath id={id}>
        <path d="M-92 6C-92-71-53-111 0-111C59-111 92-64 92 6S67 108 0 108S-92 72-92 6Z" />
      </clipPath>
      <g clipPath={`url(#${id})`} stroke="#202129" strokeLinecap="round" strokeWidth="3.7">
        {ridges.map(({ path, offset }) => (
          <path key={path} d={path} strokeDasharray="83 8 216 6 63 10" strokeDashoffset={offset} />
        ))}
        <path d="M0-1C0 35 1 68-18 103" strokeDasharray="44 7 67" />
      </g>
    </g>
  );
}

// Fine guilloche lines wrap around the lower edge of the document.
const engraving = Array.from({ length: 29 }, (_, i) =>
  `M174 ${358 - 2 * i} C276 ${267 + i * 3} 406 ${459 - i * 3} 486 ${323 - i * 1.6}
    S577 ${208 + i * 4} 640 ${200 + i * 4}`
).join("");

function Document({ cn }: { cn: boolean }) {
  return (
    <g className={s.card}>
      <rect x="157" y="65" width="484" height="298" rx="24" fill="#85858a" />
      <rect x="157" y="62" width="484" height="298" rx="24" fill="#e9e9ea" stroke="#fff" strokeWidth="1.4" />
      <path d={engraving} stroke="#777886" strokeWidth=".9" opacity=".45" />
      <SecurityPrint />
      <g transform="translate(401 110)">
        <path d={siTiktok.path} fill="#16171c" transform="scale(1.6)" />
        <text x="49" y="33" fill="#16171c" fontSize="36" fontWeight="650" letterSpacing="-1.4">
          {cn ? "身份证" : "ID card"}
        </text>
        <path d="M5 73H49M78 73H122M151 73H195" stroke="#383840" strokeWidth="8" strokeDasharray=".1 14" strokeLinecap="round" />
        <path d="M4 107H172M4 132H110" stroke="#888992" strokeWidth="10" strokeLinecap="round" />
        <path d="M0 178H181" stroke="#35363b" strokeWidth="32" strokeDasharray="2 2 6 3 1 2 3 2 1 3 5 2 3 4 1 2" />
      </g>
    </g>
  );
}

export function TiktokCover({ cn }: { cn: boolean }) {
  return (
    <svg className={s.kyc} viewBox="0 0 800 450" fill="none" aria-hidden focusable="false">
      <g stroke="#77777d" strokeWidth="2">
        <path d="M89 86V341 M711 86V341" strokeDasharray="1 9" />
        <path d="M76 86H89M76 216H89M76 336H89 M711 86H724M711 216H724M711 336H724" />
      </g>
      <g strokeLinecap="round" strokeWidth="4">
        <path d="M131 92V64Q131 36 159 36H189 M131 330V358Q131 386 159 386H189" stroke="#25f4ee" />
        <path d="M667 92V64Q667 36 639 36H609 M667 330V358Q667 386 639 386H609" stroke="#fe2c55" />
      </g>
      <Document cn={cn} />
      <svg x="0" y="47" width="800" height="328" overflow="hidden">
        <g className={s.scan}>
          <path d="M90 0H710" stroke="#fe2c55" strokeWidth="3" />
          <path d="M78-5L88 0L78 5ZM722-5L712 0L722 5Z" fill="#fe2c55" />
        </g>
      </svg>
      <g className={s.confirmed}>
        <rect x="285" y="322" width="228" height="78" rx="39" fill="#18181d" stroke="#53535a" strokeWidth="1.5" />
        <circle cx="332" cy="361" r="21" fill="#25f4ee" />
        <path d="M322 361L329 368L342 354" stroke="#16171c" strokeWidth="4.4" strokeLinecap="round" strokeLinejoin="round" />
        <text x="425" y="362" textAnchor="middle" dominantBaseline="central" fill="white" fontSize="30" fontWeight="550" letterSpacing="-.8">
          {cn ? "验证通过" : "Verified"}
        </text>
      </g>
    </svg>
  );
}
