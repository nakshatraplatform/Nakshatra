"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import tour from "./GuidedTour.module.css";
import {
  BadgeCheck,
  Check,
  Link2,
  ShieldCheck,
} from "lucide-react";
import styles from "./LandingExperience.module.css";

const tourSteps = [
  {
    number: "01",
    title: "Create a private draft.",
    body: "Add your details and photos. Family and Astrology are optional. Nothing is shared until you publish.",
  },
  {
    number: "02",
    title: "Review before publishing.",
    body: "See what others will see, complete the required live camera check and agree to publish. Private details stay separate.",
  },
  {
    number: "03",
    title: "Share your Vivara link.",
    body: "Send the link to people you choose. Later edits stay private until you publish an update at that same link.",
  },
  {
    number: "04",
    title: "Decide who sees more.",
    body: "A viewer selects Show interest and confirms their email without creating an account. You can approve full portfolio viewing for 15 days or set the request aside.",
  },
] as const;

export function GuidedTour() {
  const root = useRef<HTMLElement>(null);
  const [enhanced, setEnhanced] = useState(false);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const media = window.matchMedia("(min-width: 1000px) and (min-height: 760px) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
    const update = () => setEnhanced(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    const section = root.current;
    if (!section) return;
    const target = document.getElementById(window.location.hash.slice(1));
    if (target?.id.startsWith("tour-step-") && section.contains(target)) {
      target.scrollIntoView({ behavior: "instant" });
    }
    if (!enhanced) return;
    const markers = [...section.querySelectorAll<HTMLElement>("[data-process-anchor]")];
    let previous = 0;
    const sync = () => {
      const spacing = markers[1].offsetTop - markers[0].offsetTop;
      const index = Math.max(0, Math.min(markers.length - 1, Math.round(-markers[0].getBoundingClientRect().top / spacing)));
      if (index !== previous) {
        section.dataset.direction = index > previous ? "down" : "up";
        previous = index;
      }
      setActive(index);
    };
    sync();
    window.addEventListener("scroll", sync, { passive: true });
    window.addEventListener("resize", sync);
    return () => {
      window.removeEventListener("scroll", sync);
      window.removeEventListener("resize", sync);
    };
  }, [enhanced]);

  return (
    <section ref={root} id="how" className={tour.tour} aria-labelledby="tour-heading"
      data-process-list={enhanced || undefined} style={{ "--count": tourSteps.length, "--active": active } as CSSProperties}>
      {enhanced && tourSteps.map((step, i) => (
        <span key={step.number} id={`tour-step-${step.number}`} data-process-anchor className={tour.anchor}
          style={{ "--index": i } as CSSProperties} aria-hidden="true" />
      ))}
      <div className={tour.scene}>
        <header className={tour.intro}>
          <h2 id="tour-heading">How VivIntro works</h2>
          <p>Create your introduction, share its Vivara link and decide who sees more.</p>
        </header>
        <div className={tour.layout}>
          <nav aria-label="Guided tour steps">
            <ol className={tour.steps}>
              {tourSteps.map((step, index) => (
                <li key={step.number}>
                  <article data-active={enhanced && active === index || undefined} id={enhanced ? undefined : `tour-step-${step.number}`} data-tour-step={step.number}>
                    <h3><a href={`#tour-step-${step.number}`} aria-current={enhanced && active === index ? "step" : undefined}
                      onClick={event => {
                        if (!enhanced || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
                        event.preventDefault();
                        event.stopPropagation();
                        history.replaceState(history.state, "", event.currentTarget.hash);
                        document.getElementById(`tour-step-${step.number}`)?.scrollIntoView({ behavior: "instant" });
                      }}>
                      <span>{step.number}</span>{step.title}
                    </a></h3>
                    <p>{step.body}</p>
                    {!enhanced && <TourVisual step={step.number} />}
                  </article>
                </li>
              ))}
            </ol>
          </nav>
          {enhanced && <div className={tour.stage}>
            {tourSteps.map((step, index) => (
              <div key={step.number} className={tour.slide} aria-hidden={index !== active}
                data-position={index === active ? "current" : index < active ? "above" : "below"}>
                <TourVisual step={step.number} />
              </div>
            ))}
          </div>}
        </div>
        <footer className={tour.footer}>Illustrations use fictional details.
          <a href="#viewer">Continue past the tour <span aria-hidden="true">↓</span></a>
        </footer>
      </div>
    </section>
  );
}

function TourVisual({ step }: { step: string }) {
  if (step === "01") {
    return (
      <div className={styles.tourVisual} data-visual="create" aria-label="Example private introduction draft">
        <div className={styles.tourWindowBar}><span /><span /><span /><small>Private draft</small></div>
        <dl className={styles.tourFormRows}>
          <div><dt>Name</dt><dd>Ananya Mehta</dd></div>
          <div><dt>City</dt><dd>Bengaluru</dd></div>
          <div><dt>Profession</dt><dd>Product designer</dd></div>
        </dl>
        <div className={styles.tourSaveState}><Check aria-hidden="true" />Changes saved</div>
      </div>
    );
  }

  if (step === "02") {
    return (
      <div className={styles.tourVisual} data-visual="preview" aria-label="Introduction preview choices">
        <div className={styles.tourWindowBar}><span /><span /><span /><small>Optional previews</small></div>
        <div className={styles.tourPreviewTabs}><strong>Public introduction</strong><strong>Private details</strong></div>
        <div className={styles.tourPreviewCard}><BadgeCheck aria-hidden="true" /><span><small>Before publishing</small><strong>Confirm your consent</strong></span></div>
      </div>
    );
  }

  if (step === "03") {
    return (
      <div className={styles.tourVisual} data-visual="share" aria-label="Current shared link">
        <div className={styles.tourWindowBar}><span /><span /><span /><small>Published Vivara link</small></div>
        <div className={styles.tourLinkCard}><Link2 aria-hidden="true" /><span><small>Example share link</small><strong>vivintro.com/p/…</strong></span></div>
        <div className={styles.tourChannels}><span>WhatsApp</span><span>Email</span><span>Copy link</span></div>
      </div>
    );
  }

  return (
    <div className={styles.tourVisual} data-visual="approve" aria-label="Illustrated email-confirmed interest">
      <div className={styles.tourWindowBar}><span /><span /><span /><small>Interest</small></div>
      <div className={styles.tourRequestCard}><ShieldCheck aria-hidden="true" /><span><small>Email confirmed</small><strong>Interest received</strong></span></div>
      <div className={styles.tourDecision}><span>Set aside</span><strong>Share details</strong></div>
    </div>
  );
}
