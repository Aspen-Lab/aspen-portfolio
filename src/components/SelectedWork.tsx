"use client";

import { useTranslations } from "next-intl";
import { projects } from "@/lib/work";
import { CatalogueIndex, type CatalogueRow } from "./CatalogueIndex";
import { Reveal } from "./Reveal";

/* Map the selected works to their catalogue entries. */

/** "Axel — design to frontend PRs" → ["Axel", "design to frontend PRs"].
    The first dash (or comma) in a title splits name from subtitle. */
function splitTitle(title: string): [string, string | null] {
  const m = title.match(/^(.*?)\s*(?:—|–|,)\s+(.+)$/);
  return m ? [m[1], m[2]] : [title, null];
}

export function SelectedWork() {
  const t = useTranslations("SelectedWork");

  const rows: CatalogueRow[] = projects.map((p, i) => {
    const [name] = splitTitle(t(`projects.${p.slug}.title`));
    const summary = t(`projects.${p.slug}.summary`);
    return {
      key: p.slug,
      href: `/work/${p.slug}`,
      name,
      summary: summary.match(/^.*?(?:[。！？]|[.!?](?=\s|$))/)?.[0] ?? summary,
      cover: p.cover
        ? {
            src: p.cover,
            width: p.coverWidth ?? 1600,
            height: p.coverHeight ?? 1000,
            fit: p.slug === "cone" ? "contain" : p.coverFit,
            position: p.coverPosition,
            bg: p.slug === "cone" ? "#fff" : p.coverBg,
            alt: p.title,
            priority: i === 0,
            ...(p.slug === "hyundai" ? {
              src: "/work/hyundai/40-87uEUPs8PzUhntr9n1wPYjuPUQ.jpg",
              video: "/work/hyundai/40-87uEUPs8PzUhntr9n1wPYjuPUQ.mp4",
              bg: "#080a0b",
            } : {}),
          }
        : undefined,
    };
  });

  return (
    <section className="container-fluid">
      <Reveal amount="some">
        <CatalogueIndex rows={rows} />
      </Reveal>
    </section>
  );
}
