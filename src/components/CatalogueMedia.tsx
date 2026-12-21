import { memo, type ComponentType } from "react";
import { useLocale } from "next-intl";
import { siTiktok } from "simple-icons";
import { Navigation2 } from "lucide-react";
import type { CatalogueRow } from "./CatalogueIndex";
import { AxelCover } from "./covers/AxelCover";
import { NutraCover } from "./covers/NutraCover";
import { TiktokCover } from "./covers/TiktokCover";
import { HyundaiCover } from "./covers/HyundaiCover";
import { VisionCover } from "./covers/VisionCover";
import styles from "./CatalogueMedia.module.css";

function TikTokMark() {
  return (
    <svg viewBox="-2 -2 28 28" fill="currentColor">
      <path d={siTiktok.path} transform="translate(-1 -1)" fill="#25f4ee" />
      <path d={siTiktok.path} transform="translate(1 1)" fill="#fe2c55" />
      <path d={siTiktok.path} />
    </svg>
  );
}

function Wordmark({ project, name }: { project: string; name: string }) {
  switch (project) {
    case "axel":
    case "nutra":
    case "hyundai":
      return <span className={styles[project]} />;
    case "tiktok":
      return <span className={styles.tiktok}><TikTokMark /><strong>TikTok</strong> Pay</span>;
    default:
      return <span className={styles.title}>{name}</span>;
  }
}

const covers: Partial<Record<string, ComponentType<{ cn: boolean }>>> = {
  axel: AxelCover,
  nutra: NutraCover,
  tiktok: TiktokCover,
  hyundai: HyundaiCover,
  cone: VisionCover,
};

// Product controls are visual samples. The surrounding project link is
// the only click target, so a slide never mounts an interactive prototype.
export const StageMedia = memo(function StageMedia({ row }: { row: CatalogueRow }) {
  const cn = useLocale() === "cn";
  const Preview = covers[row.key];
  return (
    <div className={styles.media} data-project={row.key}>
      {Preview && <Preview cn={cn} />}
      <div className={styles.header}>
        <Wordmark project={row.key} name={row.name} />
        <span className={styles.line}>{row.coverLine}</span>
      </div>
    </div>
  );
});

// A compact monochrome mark keeps the project list quieter than the product UI.
export const CoverDetail = memo(function CoverDetail({ project }: { project: string }) {
  return (
    <span className={styles.detail} data-project={project} aria-hidden>
      {project === "tiktok" && <svg viewBox="0 0 24 24" fill="currentColor"><path d={siTiktok.path} /></svg>}
      {project === "cone" && <Navigation2 fill="currentColor" strokeWidth={1.4} />}
    </span>
  );
});
