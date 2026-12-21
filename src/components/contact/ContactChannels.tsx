"use client";

import { useEffect, useRef, useState } from "react";
import { Icon } from "@/components/Icon";
import { contactEmail as email, mailto, socials } from "@/lib/contact";
import styles from "./ContactChannels.module.css";

const profiles = socials.filter((item) => item.href && item.platform !== "Email");
const at = email.indexOf("@");

type CopyStatus = "idle" | "copied" | "selected" | "unavailable";

export function ContactChannels({ cn, subject, inline = false }: {
  cn: boolean;
  subject?: string;
  inline?: boolean;
}) {
  const addressRef = useRef<HTMLAnchorElement>(null);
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
        <div className={styles.row}>
          <a ref={addressRef} className={`text-action ${styles.address}`} href={mailto(subject)}>
            {email.slice(0, at)}<wbr />{email.slice(at)}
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
            <a className="text-action" href={item.href} title={item.handle} target="_blank" rel="noreferrer">
              {item.platform}
              <Icon name="arrow-up-right" />
              <span className="sr-only">{cn ? "（在新标签页打开）" : " (opens in a new tab)"}</span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
