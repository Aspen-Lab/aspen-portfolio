import { BookUser, Check, ChevronDown, ChevronLeft, CircleHelp, IdCard } from "lucide-react";
import type { ReactNode } from "react";
import s from "./TiktokCover.module.css";

function Screen({ title, step, children }: { title: string; step: number; children: ReactNode }) {
  return (
    <div className={s.sheet}>
      <div className={s.nav}><ChevronLeft />{title}<CircleHelp /></div>
      <div className={s.progress}>
        {[1, 2, 3, 4].map(n => <i key={n} data-done={n <= step} />)}
        <span>{step} / 4</span>
      </div>
      {children}
    </div>
  );
}

// A sample document with no personal details, using the same shapes at every width.
function DocumentCheck() {
  return (
    <div className={s.document}>
      <svg viewBox="0 0 224 130" fill="none">
        <g stroke="#818ca7" strokeWidth=".6" opacity=".34">
          {Array.from({ length: 27 }, (_, i) => (
            <path key={i} d={`M-8 ${87 + 2 * i} C70 ${146 + i},133 ${168 - 5 * i},236 ${44 + 3.6 * i}`} />
          ))}
        </g>
        <rect x="18" y="22" width="60" height="73" rx="8" fill="#fff" opacity=".82" />
        <g fill="#929fb5">
          <circle cx="48" cy="47" r="13"/>
          <path d="M24 84Q25 66 48 66T72 84V87H24Z"/>
        </g>
        <path d="M96 35H159" stroke="#4a5267" strokeWidth="8" strokeLinecap="round"/>
        <path d="M96 56H198M96 72H177M96 88H145" stroke="#939bb1" strokeWidth="6" strokeLinecap="round" />
      </svg>
      <span><Check /></span>
    </div>
  );
}

export function TiktokCover({ cn }: { cn: boolean }) {
  return (
    <div className={s.kyc}>
      <Screen title={cn ? "选择证件" : "Select ID"} step={2}>
        <div className={s.form}>
          <div>{cn ? "签发国家或地区" : "Issuing country/region"}</div>
          <div className={s.field}>
            <svg viewBox="0 0 30 20">
              <rect width="30" height="20" fill="#da251d" rx="2" />
              <path fill="#ff0" d="M15 4 16.4 8.2H21L17.3 11 18.7 15.5 15 12.8 11.3 15.5 12.7 11 9 8.2H13.6Z"/>
            </svg>
            {cn ? "越南" : "Vietnam"}<ChevronDown />
          </div>
          <div>{cn ? "证件类型" : "ID type"}</div>
          <div className={s.option} data-selected>
            <IdCard />{cn ? "身份证" : "ID card"}<span>{cn ? "推荐" : "Recommended"}</span>
          </div>
          <div className={s.option}><BookUser />{cn ? "护照" : "Passport"}</div>
        </div>
      </Screen>
      <Screen title={cn ? "验证身份" : "Verify identity"} step={3}>
        <div className={s.review}>
          <DocumentCheck />
          <div className={s.confirm}>{cn ? "确认" : "Confirm"}</div>
          <div className={s.change}>{cn ? "这不是我的证件" : "Not my ID"}</div>
        </div>
      </Screen>
    </div>
  );
}
