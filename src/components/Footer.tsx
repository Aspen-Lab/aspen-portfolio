"use client";

import { useEffect, useState, type MouseEvent } from "react";
import { useLocale } from "next-intl";
import { Icon } from "./Icon";
import { Link, usePathname } from "@/i18n/navigation";
import { ContactChannels } from "./contact/ContactChannels";
import { NightLandscape } from "./NightLandscape";
import { Logo } from "./Logo";
import styles from "./Footer.module.css";

function BellevueTime({ cn }: { cn: boolean }) {
  const [time, setTime] = useState("");

  useEffect(() => {
    const localTime = new Intl.DateTimeFormat("en-GB", {
      timeZone: "America/Los_Angeles", hour: "2-digit", minute: "2-digit",
    });
    let timer: number;
    function update() {
      const now = new Date();
      setTime(localTime.format(now));
      timer = window.setTimeout(update, 60000 - now.getSeconds() * 1000 - now.getMilliseconds());
    }
    update();
    return () => window.clearTimeout(timer);
  }, []);

  const [hour, minute] = time.split(":").map(Number);
  return (
    <span className={styles.place}>
      <span>{cn ? "贝尔维尤" : "Bellevue"}</span>
      {time && (
        <>
          <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden>
            <circle cx="8" cy="8" r="7.5" fill="currentColor" />
            <g stroke="#121212" strokeWidth="1.3" strokeLinecap="round">
              <path d="M8 8V4.6" transform={`rotate(${hour * 30 + minute / 2} 8 8)`} />
              <path d="M8 8V2.6" transform={`rotate(${minute * 6} 8 8)`} />
            </g>
          </svg>
          <time dateTime={time}>{time}</time>
        </>
      )}
    </span>
  );
}

function backToTop() {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (window.location.hash) {
    window.history.replaceState(window.history.state, "", window.location.pathname + window.location.search);
  }
  document.querySelector<HTMLAnchorElement>("header a")?.focus({ preventScroll: true });
  window.scrollTo({ top: 0, behavior: reduce ? "instant" : "smooth" });
}

export function Footer() {
  const cn = useLocale() === "cn";
  const pathname = usePathname();
  const onContact = pathname === "/contact";
  const topLabel = cn ? "回到顶部" : "Back to top";
  const year = new Date().getFullYear();

  function onLogo(event: MouseEvent<HTMLAnchorElement>) {
    if (pathname !== "/" || event.button !== 0 || event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
    event.preventDefault();
    backToTop();
  }

  return (
    <footer id="footer" className={styles.footer} aria-label={cn ? "页脚" : "Footer"}>
      {!onContact && (
        <section id="contact" aria-labelledby="contact-title" className={styles.contact}>
          <NightLandscape variant="footer">
            <Link className={styles.signature} href="/" onClick={onLogo} aria-label={cn ? "Aspen 首页" : "Aspen home"}>
              <Logo />
            </Link>
            <div className={styles.intro}>
              <h2 id="contact-title">
                <Link href="/contact" className={styles.hello}>
                  {cn ? "聊聊吧" : "Let’s talk"}
                  <Icon name="arrow-up-right" />
                </Link>
              </h2>
              <ContactChannels cn={cn} inline />
            </div>
          </NightLandscape>
        </section>
      )}

      <div className={`container-fluid ${styles.bar}`}>
        <div className={styles.identity}>
          {onContact && <Link href="/"><Logo /></Link>}
          <span>© {year}<span className="sr-only"> Aspen W.</span></span>
        </div>
        <BellevueTime cn={cn} />
        {onContact ? (
          <Link className={`text-action ${styles.return}`} href="/#work">
            {cn ? "查看作品" : "View work"}
            <Icon name="arrow-up-right" size="compact" />
          </Link>
        ) : (
          <button className={`action-icon ${styles.return}`} type="button" onClick={backToTop}
            aria-label={topLabel} title={topLabel}>
            <Icon name="arrow-up" size="control" />
          </button>
        )}
      </div>
    </footer>
  );
}
