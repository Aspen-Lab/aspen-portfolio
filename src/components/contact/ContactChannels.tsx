"use client";

import { useEffect, useRef, useState } from "react";
import { siGithub } from "simple-icons";
import { Icon } from "@/components/Icon";
import { contactEmail as email, mailto, socials } from "@/lib/contact";
import styles from "./ContactChannels.module.css";

const profiles = socials.filter((item) => item.href && item.platform !== "Email");
const at = email.indexOf("@");

function ProfileIcon({ platform }: { platform: string }) {
  if (platform !== "LinkedIn" && platform !== "GitHub") return platform;
  return (
    <svg width="19" height="19" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      {platform === "GitHub" ? <path d={siGithub.path} /> : (
        <path fillRule="evenodd" d="M3 1h18a2 2 0 0 1 2 2v18a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V3a2 2 0 0 1 2-2ZM4.3 9.4v10.3h3.2V9.4ZM4 6a1.9 1.9 0 1 0 3.8 0A1.9 1.9 0 1 0 4 6Zm5.7 3.4v10.3h3.2v-5.1c0-1.36.26-2.72 2-2.72 1.72 0 1.72 1.6 1.72 2.8v5.02h3.2v-5.65c0-2.78-.6-4.9-3.84-4.9-1.51 0-2.56.8-3.01 1.6h-.1V9.4Z" />
      )}
    </svg>
  );
}

type CopyStatus = "idle" | "copied" | "selected" | "unavailable";

export function ContactChannels({ cn, subject, inline = false }: {
  cn: boolean;
  subject?: string;
  inline?: boolean;
}) {
  const addressRef = useRef<HTMLSpanElement>(null);
  const [status, setStatus] = useState<CopyStatus>("idle");
  const [copying, setCopying] = useState(false);
  const copyLabel = cn ? "复制邮箱地址" : "Copy email address";
  const feedback = {
    idle: "",
    copied: cn ? "已复制" : "Copied",
    selected: cn ? "已选中邮箱，请手动复制。" : "Address selected. Copy it manually.",
    unavailable: cn ? "请选中邮箱后手动复制。" : "Select the address to copy it manually.",
  };

  useEffect(() => {
    if (status === "idle") return;
    const timer = window.setTimeout(() => setStatus("idle"), status === "copied" ? 2000 : 6000);
    return () => window.clearTimeout(timer);
  }, [status]);

  async function copyAddress() {
    setCopying(true);
    try {
      await navigator.clipboard.writeText(email);
      setStatus("copied");
    } catch {
      // Leave the address selected for manual copy if clipboard access is blocked.
      const selection = window.getSelection();
      const address = addressRef.current;
      if (selection && address) {
        const range = document.createRange();
        range.selectNodeContents(address);
        selection.removeAllRanges();
        selection.addRange(range);
        setStatus("selected");
      } else {
        setStatus("unavailable");
      }
    } finally {
      setCopying(false);
    }
  }

  return (
    <div className={`${styles.channels} ${inline ? styles.inline : ""}`}>
      <div className={styles.email}>
        <div className={styles.row} data-status={status}>
          <a className={`${inline ? "action-icon" : "text-action"} ${styles.address}`} href={mailto(subject)}>
            {inline && <Icon name="mail" size="control" />}
            <span ref={addressRef}>{email.slice(0, at)}<wbr />{email.slice(at)}</span>
          </a>
          <button type="button" className={`action-icon ${styles.copy}`} aria-label={copyLabel} title={copyLabel} onClick={copyAddress} disabled={copying}>
            <Icon name={status === "copied" ? "check" : "copy"} size="control" />
          </button>
          <span className={styles.feedback} role="status" aria-atomic="true">{feedback[status]}</span>
        </div>
      </div>
      <ul className={styles.profiles}>
        {profiles.map((item) => (
          <li key={item.platform}>
            <a className={inline ? "action-icon" : "text-action"} href={item.href}
              title={inline ? item.platform : item.handle} target="_blank" rel="noreferrer">
              {inline ? (
                <>
                  <ProfileIcon platform={item.platform} />
                  <span className="sr-only">{item.platform}</span>
                </>
              ) : <>{item.platform}<Icon name="arrow-up-right" /></>}
              <span className="sr-only">{cn ? "（在新标签页打开）" : " (opens in a new tab)"}</span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
