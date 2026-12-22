"use client";

import { useTranslations } from "next-intl";
import { projects } from "@/lib/work";
import { CatalogueIndex, type CatalogueRow } from "./CatalogueIndex";
import { Reveal } from "./Reveal";

/** "Axel — design to frontend PRs" → ["Axel", "design to frontend PRs"].
    The first dash (or comma) in a title splits name from subtitle. */
function splitTitle(title: string): [string, string | null] {
  const m = title.match(/^(.*?)\s*(?:—|–|,)\s+(.+)$/);
  return m ? [m[1], m[2]] : [title, null];
}

export function SelectedWork({ title }: { title: string }) {
  const t = useTranslations("SelectedWork");

  const rows: CatalogueRow[] = projects.map((p) => {
    const [name, sub] = splitTitle(t(`projects.${p.slug}.title`));
    const role = t(`projects.${p.slug}.role`);
    const category = t(`projects.${p.slug}.category`);
    const when = p.status === "coming-soon"
      ? t("inProgress")
      : p.year === "Now" ? t("ongoing") : p.year;
    return {
      key: p.slug,
      href: `/work/${p.slug}`,
      name,
      sub,
      role,
      category,
      when,
      coverLine: t(`projects.${p.slug}.coverLine`),
    };
  });

  return (
    <section id="work" className="container-fluid scroll-mt-(--anchor-offset)" aria-labelledby="work-title">
      <Reveal amount="some">
        <CatalogueIndex title={title} rows={rows} />
      </Reveal>
    </section>
  );
}
