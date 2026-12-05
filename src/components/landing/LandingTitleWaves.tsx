"use client";

import { useEffect, useRef, type ReactNode } from "react";
import styles from "./LandingTitleWaves.module.css";

/** Paint each line over its actual glyphs, including forced breaks and the Vivara wordmark. */
function revealTitle(title: HTMLElement) {
  const bounds = title.getBoundingClientRect();
  const walker = document.createTreeWalker(title, NodeFilter.SHOW_TEXT);
  const range = document.createRange();
  const lines: DOMRect[] = [];
  while (walker.nextNode()) {
    range.selectNodeContents(walker.currentNode);
    for (const rect of range.getClientRects()) {
      if (rect.width && rect.height) lines.push(rect);
    }
  }
  if (!lines.length) return;

  const layers = lines.map((rect, index) => {
    const edge = `calc(var(--landing-wave-edge) - ${index * 28}%)`;
    const fill = `linear-gradient(105deg, currentColor calc(${edge} - 12%), #dba747 calc(${edge} - 4%), #dba747 ${edge}, var(--wave-base) calc(${edge} + 8%))`;
    return `${fill} ${rect.left - bounds.left}px ${rect.top - bounds.top}px / ${rect.width}px ${rect.height}px no-repeat`;
  });
  title.style.setProperty("--landing-wave-layers", layers.join(","));
  title.classList.add(styles.revealing);
  const animation = title.animate([
    { "--landing-wave-edge": "-15%" },
    { "--landing-wave-edge": `${120 + (lines.length - 1) * 28}%` },
  ], { duration: 1700 + Math.min(lines.length - 1, 4) * 160, delay: 120, fill: "backwards", easing: "ease-in-out" });
  const clear = () => {
    title.classList.remove(styles.revealing);
    title.style.removeProperty("--landing-wave-layers");
  };
  animation.onfinish = clear;
  animation.oncancel = clear;
  return animation;
}

export function LandingTitleWaves({ children, className, variant }: {
  children: ReactNode;
  className: string;
  variant: string;
}) {
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!root.current || !window.IntersectionObserver || !window.CSS?.registerProperty) return;
    const motion = window.matchMedia("(prefers-reduced-motion: no-preference) and (forced-colors: none)");
    const pending = new Set(root.current.querySelectorAll<HTMLElement>("h1, h2"));
    const animations = new Set<Animation>();
    const observer = new IntersectionObserver(entries => {
      if (!motion.matches) return;
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const title = entry.target as HTMLElement;
        observer.unobserve(title);
        pending.delete(title);
        const animation = revealTitle(title);
        if (animation) {
          animations.add(animation);
          animation.finished.then(() => animations.delete(animation), () => animations.delete(animation));
        }
      }
    }, { threshold: 0, rootMargin: "0px 0px -64px 0px" });
    function cancelRunning() {
      animations.forEach(animation => animation.cancel());
    }
    function sync() {
      observer.disconnect();
      cancelRunning();
      if (motion.matches) pending.forEach(title => observer.observe(title));
    }
    let width = window.innerWidth;
    function onResize() {
      if (width !== window.innerWidth) cancelRunning();
      width = window.innerWidth;
    }
    sync();
    motion.addEventListener("change", sync);
    window.addEventListener("resize", onResize);
    return () => {
      observer.disconnect();
      cancelRunning();
      motion.removeEventListener("change", sync);
      window.removeEventListener("resize", onResize);
    };
  }, [variant]);

  return <div ref={root} className={className} data-landing-variant={variant}>{children}</div>;
}
