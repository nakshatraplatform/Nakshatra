"use client";

import { useEffect, useRef } from "react";
import { Clock3, FilePenLine, Link2, PauseCircle } from "lucide-react";
import styles from "./LifeProcessRail.module.css";

const stages = [
  { title: "Make your introduction.", body: "Save it privately until you’re ready to publish.", icon: FilePenLine, status: "Private draft", detail: "Ananya’s Vivara" },
  { title: "Share your Vivara link.", body: "Send it when you’re looking. You choose who receives it; they may forward it.", icon: Link2, status: "Published link", detail: "vivintro.com/p/…" },
  { title: "Take a break or change your link.", body: "Unpublish to stop viewing, or replace the link to retire the old URL.", icon: PauseCircle, status: "Viewing paused", detail: "Link unpublished" },
  { title: "Delete when you’re done.", body: "Request account deletion in Settings. A 24-hour recovery window comes first.", icon: Clock3, status: "Recovery window", detail: "24 hours" },
] as const;

export function LifeProcessRail() {
  const root = useRef<HTMLElement>(null);
  useEffect(() => {
    const section = root.current;
    if (!section) return;
    const list = section.querySelector("ol")!;
    const stops = Array.from(list.children) as HTMLLIElement[];
    const wide = window.matchMedia("(min-width: 950px) and (min-height: 760px) and (pointer: fine)");
    const motion = window.matchMedia("(prefers-reduced-motion: no-preference)");
    let frame = 0;
    let lastProgress = -1;

    const draw = () => {
      frame = 0;
      const desktop = wide.matches;
      const bounds = (desktop ? section : list).getBoundingClientRect();
      const start = innerHeight * (desktop ? .26 : .64);
      const distance = desktop ? bounds.height - innerHeight * .6 : stops.at(-1)!.offsetTop - stops[0].offsetTop;
      const progress = Math.max(0, Math.min(1, (start - bounds.top) / Math.max(1, distance)));
      if (progress === lastProgress) return;
      lastProgress = progress;
      list.style.setProperty("--progress", String(progress));
      stops.forEach((stop, i) => {
        const threshold = desktop ? (i + .5) / stops.length : i / (stops.length - 1);
        stop.toggleAttribute("data-reached", progress >= threshold);
      });
    };
    const schedule = () => {
      if (!frame && motion.matches) frame = requestAnimationFrame(draw);
    };
    const configure = () => {
      lastProgress = -1;
      if (motion.matches) {
        section.dataset.rail = wide.matches ? "horizontal" : "vertical";
        schedule();
      } else {
        cancelAnimationFrame(frame);
        frame = 0;
        delete section.dataset.rail;
        list.style.removeProperty("--progress");
        stops.forEach(stop => stop.removeAttribute("data-reached"));
      }
    };
    configure();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    motion.addEventListener("change", configure);
    wide.addEventListener("change", configure);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      motion.removeEventListener("change", configure);
      wide.removeEventListener("change", configure);
    };
  }, []);

  return (
    <section ref={root} id="control" className={styles.section} aria-labelledby="control-heading">
      <div className={styles.inner}>
        <header className={styles.heading}>
          <h2 id="control-heading">Keep control as life changes.</h2>
          <p>Create, share, pause or leave when it makes sense for you.</p>
        </header>
        <ol className={styles.steps} role="list">
          {stages.map(({ title, body, status, detail, icon: Icon }, i) => (
            <li key={title} className={styles.stop}>
              {i === 0 && <span className={styles.bead} aria-hidden="true" />}
              <article>
                <div aria-hidden="true" className={styles.number}><span>00</span><span>0{i + 1}</span></div>
                <h3>{title}</h3>
                <p>{body}</p>
                <div className={styles.visual} aria-hidden="true">
                  <Icon strokeWidth={1.45} />
                  <small>{status}</small>
                  <strong>{detail}</strong>
                </div>
              </article>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
