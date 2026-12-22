import { Plane, PlaneTakeoff } from "lucide-react";
import s from "./AxelCover.module.css";

const marks = Array.from({ length: 180 }, (_, i) => {
  const theta = i * Math.PI / 90;
  const point = (r: number) => [Math.sin(theta) * r, Math.cos(theta) * r].map(n => n.toFixed(1)).join(" ");
  return `M${point(260)}L${point(i % 15 === 0 ? 246 : i % 5 === 0 ? 251 : 255)}`;
}).join("");

function Bearings() {
  return (
    <svg className={s.compass} viewBox="-500 -281.25 1000 562.5" fill="none">
      <g stroke="#393c41">
        <circle r="327" strokeDasharray="3 7" />
        <circle r="271" />
        <circle r="220" strokeDasharray="2 6" />
        <path d="M0-281V281M-390 0H390M-286-286L286 286M-286 286L286-286" strokeDasharray="4 7" />
        <path d={marks} strokeWidth="2" stroke="#85888c" />
      </g>
      <g transform="rotate(-24)">
        <ellipse rx="447" ry="139" stroke="#5d6268" strokeWidth="1.5" />
        <path d="M-345 88A447 139 0 0 0 447 0" stroke="#d9dbdb" strokeDasharray="2 9" strokeWidth="2.5" strokeLinecap="round" />
        <circle cx="-447" r="7" fill="#101012" stroke="#f0f0ef" strokeWidth="2" />
        <circle cx="-447" r="16" stroke="#a9a9ae" />
      </g>
      <g className={s.aircraft}>
        <g transform="translate(314 -221) rotate(94) scale(.82)">
          <path d="M0-43Q6-42 6-22V-9L39 11V17L6 8L4 29L15 37V42L0 38L-15 42V37L-4 29L-6 8L-39 17V11L-6-9V-22Q-6-42 0-43" fill="#fff" stroke="#0c0d10" strokeWidth="12" paintOrder="stroke" strokeLinejoin="round" />
        </g>
      </g>
      <g stroke="#aaa" strokeWidth="1.8">
        <path d="M-412-103h12m-6-6v12M391 182h19m-9-9v18M-296 242h16m-8-8v16M-238-202h12m-6-6v12" />
      </g>
    </svg>
  );
}

export function AxelCover({ cn }: { cn: boolean }) {
  return (
    <div className={s.search}>
      <Bearings />
      <div className={s.ticket}>
        <svg className={s.paper} viewBox="0 0 720 296" fill="none">
          <path fill="#f5f5f1" d="M22 0H502a16 16 0 0 0 32 0H698q22 0 22 22v252q0 22-22 22H534a16 16 0 0 0-32 0H22q-22 0-22-22V22Q0 0 22 0Z" />
          <path d="M518 19V277" stroke="#a0a09e" strokeWidth="2" strokeDasharray="5 6" />
          <path d="M34 84H484" stroke="#c9c9c3" strokeWidth="1.5" />
          <path d="M551 236H687" stroke="#181818" strokeWidth="48" strokeDasharray="3 3 2 3 7 4 1 2 3 4 2 4 5 2 1 3" />
        </svg>
        <div className={s.trip}>
          <div className={s.head}>
            <PlaneTakeoff />{cn ? "阿拉斯加航空" : "Alaska Airlines"}
            <span>{cn ? "直飞" : "Nonstop"}</span>
          </div>
          <div className={s.route}>
            <b>SEA</b>
            <div className={s.path}><Plane /></div>
            <b>LAX</b>
            <span>7:05 AM</span>
            <span>{cn ? "2 小时 47 分" : "2h 47m"}</span>
            <span>9:52 AM</span>
          </div>
        </div>
        <div className={s.fare}>
          <s>$189</s>
          <b>$149</b>
          <span>{cn ? "省 $40" : "$40 less"}</span>
        </div>
      </div>
    </div>
  );
}
