import Image from "next/image";
import { PlayCover } from "./PlayCover";
import { Voice } from "./Voice";
import { Bakerry, Peer, Pado } from "./PrintCovers";
import { Archive } from "./Archive";
import { Storm } from "./Storm";
import styles from "./SideCover.module.css";

const gallerySizes = "(min-width: 1280px) 380px, (min-width: 1024px) 31vw, (min-width: 700px) 47vw, 92vw";
// The photo inset and the wordmark are enlarged inside their frames.
const cropSizes = "(min-width: 1280px) 480px, (min-width: 1024px) 40vw, (min-width: 700px) 60vw, 116vw";

export function SideCover({ slug, src, list }: { slug: string; src: string; list: boolean }) {
  const crop = slug === "pado" || slug === "skyler";
  const sizes = list ? "112px" : crop ? cropSizes : gallerySizes;
  switch (slug) {
    case "inphase": return <Voice />;
    case "bakerry": return <Bakerry src={src} sizes={sizes} />;
    case "peer": return <Peer src={src} sizes={sizes} />;
    case "pado": return <Pado src={src} sizes={sizes} />;
    case "aspenplay": return <PlayCover src={src} sizes={sizes} />;
    case "skyler": return <Archive src={src} sizes={sizes} />;
    case "typhoon": return <Storm />;
    default: return <Image src={src} sizes={sizes} alt="" fill className={styles.image} />;
  }
}
