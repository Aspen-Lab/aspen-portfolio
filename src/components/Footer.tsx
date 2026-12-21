"use client";

import { useLocale, useTranslations } from "next-intl";
import { Icon } from "./Icon";
import { Link, usePathname } from "@/i18n/navigation";
import { ContactChannels } from "./contact/ContactChannels";
import { Logo } from "./Logo";
import styles from "./Footer.module.css";

export function Footer() {
  const cn = useLocale() === "cn";
  const t = useTranslations("Nav");
  const pathname = usePathname();
  const onContact = pathname === "/contact";
  const year = new Date().getFullYear();

  function backToTop() {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (window.location.hash) {
      window.history.replaceState(null, "", window.location.pathname + window.location.search);
    }
    document.querySelector<HTMLAnchorElement>("header a")?.focus({ preventScroll: true });
    window.scrollTo({ top: 0, behavior: reduce ? "instant" : "smooth" });
  }

  return (
    <footer id="footer" className={styles.footer} aria-label={cn ? "页脚" : "Footer"}>
      {!onContact && (
        <section id="contact" className={`container-fluid ${styles.contact}`} aria-labelledby="contact-title">
          <h2 className={`type-section ${styles.heading} ${pathname === "/" ? "type-editorial" : ""}`} id="contact-title">
            <Link className="text-action" href="/contact">
              {t("contact")}
              <Icon name="arrow-up-right" size="heading" />
            </Link>
          </h2>
          <ContactChannels cn={cn} inline />
        </section>
      )}

      <div className={styles.base}>
        <div className={`container-fluid ${styles.bar}`}>
          <div className={styles.identity}>
            <Link href="/"><Logo /></Link>
            <span>© {year}</span>
          </div>
          {onContact ? (
            <Link className="text-action" href="/#work">
              {cn ? "查看作品" : "View work"}
              <Icon name="arrow-up-right" size="compact" />
            </Link>
          ) : (
            <button className="text-action" type="button" onClick={backToTop}>
              {cn ? "回到顶部" : "Back to top"}
              <Icon name="arrow-up" size="compact" />
            </button>
          )}
        </div>
      </div>
    </footer>
  );
}
