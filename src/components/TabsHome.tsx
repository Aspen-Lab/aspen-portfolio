"use client";

import { useTranslations } from "next-intl";
import { Hero } from "./Hero";
import { SectionHead } from "./SectionHead";
import { SelectedWork } from "./SelectedWork";
import { DesignSystem } from "./DesignSystem";
import { TechStack } from "./TechStack";
import { SideProjects } from "./SideProjects";
import { Workshop } from "./Workshop";

export function TabsHome() {
  const t = useTranslations("Tabs");

  return (
    <div className="grid grid-cols-1 gap-(--space-section)">
      <Hero />
      <SelectedWork title={t("work")} />
      <TechStack title={t("stack")} />
      <div id="side" className="grid grid-cols-1 gap-(--space-heading) scroll-mt-(--anchor-offset)">
        <SectionHead title={t("side")} />
        <SideProjects />
      </div>
      <Workshop />
      <DesignSystem title={t("system")} />
    </div>
  );
}
