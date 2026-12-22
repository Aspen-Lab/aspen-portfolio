"use client";

import { useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { LocaleToggle } from "./LocaleToggle";
import { Logo } from "./Logo";
import styles from "./Nav.module.css";

type Item = {
  key: "work" | "about" | "contact";
  href: string;
  /** When the current locale-relative path satisfies this matcher, the item shows as active. */
  match: (path: string) => boolean;
};

const ITEMS: Item[] = [
  { key: "work", href: "/#work", match: (p) => p === "/" || p.startsWith("/work") },
  { key: "about", href: "/about", match: (p) => p.startsWith("/about") },
  { key: "contact", href: "/contact", match: (p) => p.startsWith("/contact") },
];

export function Nav() {
  const t = useTranslations("Nav");
  const pathname = usePathname() ?? "/";

  // On the homepage the logo and Work move between the top and the catalogue.
  const onHomeAnchor = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (pathname !== "/" || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const hash = e.currentTarget.hash;
    const target = hash ? document.getElementById(hash.slice(1)) : document.documentElement;
    if (!target) return;
    e.preventDefault();
    if (window.location.hash !== hash) {
      window.history.pushState(null, "", `${window.location.pathname}${window.location.search}${hash}`);
    }
    const reduceNow = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    target.scrollIntoView({ behavior: reduceNow ? "auto" : "smooth" });
  };

  return (
    <header className={styles.header}>
      <div className={`container-fluid ${styles.inner}`}>
        <Link href="/" className={styles.home} data-home={pathname === "/"} onClick={onHomeAnchor}>
          <Logo />
        </Link>
        <nav className={styles.pages}>
          {ITEMS.map((item) => (
            <Link
              key={item.key}
              href={item.href}
              aria-current={item.match(pathname) ? "page" : undefined}
              onClick={item.key === "work" ? onHomeAnchor : undefined}
              className={`tab-line ${styles.page}`}
            >
              {t(item.key)}
            </Link>
          ))}
          <LocaleToggle className={`text-action ${styles.lang}`} />
        </nav>
      </div>
    </header>
  );
}
