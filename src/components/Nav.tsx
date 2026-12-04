"use client";

import { useEffect, useId, useRef, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { ChevronDown } from "lucide-react";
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
  const th = useTranslations("Hero");
  const cn = useLocale() === "cn";
  const pathname = usePathname() ?? "/";
  const active = ITEMS.find((item) => item.match(pathname))?.key;
  const [menuOpen, setMenuOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const menuId = useId();

  useEffect(() => {
    if (!menuOpen) return;
    const onPointerDown = (event: PointerEvent) => {
      if (!headerRef.current?.contains(event.target as Node)) setMenuOpen(false);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setMenuOpen(false);
      menuButtonRef.current?.focus();
    };
    window.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  /* At rest the bar is part of the page. Once content passes under it,
     it takes a translucent paper of the ground's own tone (globals.css
     .bar-lifted), so it never reads as a band of its own. */
  const [lifted, setLifted] = useState(false);
  useEffect(() => {
    let raf = 0;
    const measure = () => {
      raf = 0;
      setLifted(window.scrollY > 8);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(measure);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  /* Already home? Keep the URL in sync while scrolling to the works section.
     Modified clicks pass through. */
  const onWorkClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (pathname !== "/" || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    if (window.location.hash !== "#work") {
      window.history.pushState(null, "", `${window.location.pathname}${window.location.search}#work`);
    }
    const reduceNow = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const work = document.getElementById("work");
    work?.scrollIntoView({ behavior: reduceNow ? "auto" : "smooth" });
    if (e.detail === 0) work?.focus({ preventScroll: true });
  };

  return (
    <header
      ref={headerRef}
      className={`sticky top-0 z-40 h-16 md:h-28 lg:h-20 transition-[background-color,backdrop-filter] duration-300 ease-out ${
        lifted || menuOpen ? "bar-lifted" : "bg-transparent"
      }`}
    >
      <div className="container-fluid flex h-full items-center justify-between gap-1 md:grid md:grid-rows-[44px_44px] md:content-center md:gap-y-2 lg:flex lg:justify-between lg:gap-6">
        <div className={styles.identity}>
          <Link
            href="/"
            aria-label="Aspen Lab"
            className={`group flex min-h-11 items-center gap-3 shrink-0 whitespace-nowrap touch-manipulation font-display text-[18px] sm:text-[20px] tracking-[-0.01em] text-ink ${styles.brand}`}
          >
            <Logo />
          </Link>
          {/* Where Aspen is, as an address with a sketch of a map (2026-10-26:
              「这里变成一个地址 地图简笔」): a street grid, one main road and a
              live pin. It leads to Contact. */}
          <Link href="/contact" className={styles.status} aria-label={`${th("location")} · ${t("available")}`}>
            <span aria-hidden className={styles.map}>
              <svg viewBox="0 0 32 32" focusable="false">
                <path className={styles.street} d="M0 8.5 H32 M0 25 H32 M7.5 0 V32 M25.5 0 V32" />
                <path className={styles.road} d="M0 21 C9 19.5 19 13.5 32 7" />
                <circle className={styles.ping} cx="16" cy="21.5" r="2.4" />
                <path className={styles.pin} d="M16 22.5 C16 22.5 10.6 17 10.6 12.6 A5.4 5.4 0 1 1 21.4 12.6 C21.4 17 16 22.5 16 22.5 Z M16 10.4 A2.2 2.2 0 1 0 16 14.8 A2.2 2.2 0 1 0 16 10.4 Z" />
              </svg>
            </span>
            <span className={styles.locationFull}>{th("location")}</span>
            <span className={styles.locationShort} aria-hidden>Bellevue</span>
          </Link>
          <span className={styles.building}>
            <span className={styles.sparkle} aria-hidden>✦</span>
            {t("building")}
          </span>
        </div>

        <button
          ref={menuButtonRef}
          type="button"
          className={styles.menuButton}
          aria-label={menuOpen ? (cn ? "关闭菜单" : "Close menu") : (cn ? "打开菜单" : "Open menu")}
          aria-expanded={menuOpen}
          aria-controls={menuId}
          onClick={() => setMenuOpen((value) => !value)}
        >
          <span>{active ? t(active) : (cn ? "菜单" : "Menu")}</span>
          <ChevronDown size={16} aria-hidden className={menuOpen ? styles.menuChevronOpen : styles.menuChevron} />
        </button>

        <div className="hidden min-w-0 items-center justify-between gap-2 md:flex lg:justify-start">
          <nav className={styles.pages}>
            {ITEMS.map((item) => {
              const current = item.key === active;
              return (
                <Link
                  key={item.key}
                  href={item.href}
                  aria-current={current ? "page" : undefined}
                  onClick={item.key === "work" ? onWorkClick : undefined}
                  className={styles.page}
                >
                  {t(item.key)}
                </Link>
              );
            })}
          </nav>

          <LocaleToggle className={styles.lang} />
        </div>
      </div>
      {menuOpen && (
        <nav id={menuId} className={styles.mobileMenu} aria-label={cn ? "主导航" : "Main navigation"}>
          {ITEMS.map((item) => (
            <Link
              key={item.key}
              href={item.href}
              aria-current={item.key === active ? "page" : undefined}
              className={styles.mobilePage}
              onClick={(event) => {
                setMenuOpen(false);
                if (item.key === "work") onWorkClick(event);
              }}
            >
              {t(item.key)}
            </Link>
          ))}
          <LocaleToggle className={styles.mobileLanguage} onSwitch={() => setMenuOpen(false)} />
        </nav>
      )}
    </header>
  );
}
