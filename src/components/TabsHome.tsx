"use client";

import { useTranslations } from "next-intl";
import { Hero } from "./Hero";
import { SectionHead } from "./SectionHead";
import { SelectedWork } from "./SelectedWork";
import { DesignSystem } from "./DesignSystem";
import { TechStack } from "./TechStack";
import { SideProjects } from "./SideProjects";
import { Workshop } from "./Workshop";

function Block({
  id,
  title,
  children,
}: {
  id: "work" | "stack" | "side";
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div
      id={id}
      className="grid grid-cols-1 gap-(--space-heading) scroll-mt-(--anchor-offset)"
    >
      <SectionHead title={title} />
      {children}
    </div>
  );
}

export function TabsHome() {
  const t = useTranslations("Tabs");

  return (
    <div className="grid grid-cols-1 gap-(--space-section)">
      <Hero />
      <Block id="work" title={t("work")}>
        <SelectedWork />
      </Block>
      <Block id="stack" title={t("stack")}>
        <TechStack />
      </Block>
      <Block id="side" title={t("side")}>
        <SideProjects />
      </Block>
      <Workshop />
      <DesignSystem title={t("system")} />
    </div>
  );
}
