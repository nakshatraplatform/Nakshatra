import Image from "next/image";
import type { ReactNode } from "react";
import overview from "../../../public/demo/ananya-overview.png";
import story from "../../../public/demo/ananya-story.png";
import privacy from "../../../public/demo/ananya-privacy.png";
import styles from "./ProductStory.module.css";

export const ananyaScreens = [
  { name: "overview", image: overview, alt: "Ananya’s fictional introduction with her AI-generated portrait and public story" },
  { name: "story", image: story, alt: "Personal story section from Ananya’s fictional sample introduction" },
  { name: "privacy", image: privacy, alt: "Ananya’s sample introduction keeps contacts and other private details out of the public view" },
] as const;

/** Hardware is outside the capture viewport, so its border cannot crop the UI. */
export function AnanyaPhoneFrame({ children }: { children: ReactNode }) {
  return <div className={styles.phone}><div className={styles.screen}>{children}</div></div>;
}

/** A capture of the real public renderer, not an invented application screen. */
export function AnanyaPhone({ screen = 0, priority = false, hero = false }: { screen?: number; priority?: boolean; hero?: boolean }) {
  const capture = ananyaScreens[screen];
  // Account for the 7px device frame on each side of the hero image.
  const sizes = hero
    ? "(max-width: 620px) calc(15rem - 14px), (max-width: 860px) 286px, min(306px, calc(50svh - 119px))"
    : "(max-width: 600px) 80vw, 340px";
  return <figure className={styles.phoneFigure} data-hero={hero || undefined}>
    <AnanyaPhoneFrame>
      <Image src={capture.image} alt={capture.alt} width={1024} height={2048} sizes={sizes} priority={priority} />
    </AnanyaPhoneFrame>
    <figcaption>Ananya’s fictional introduction · AI-generated portrait</figcaption>
  </figure>;
}
