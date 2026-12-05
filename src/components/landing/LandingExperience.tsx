import Link from "next/link";
import { ArrowRight, BadgeCheck, Check, ChevronDown, Globe2, MessageCircle, ShieldCheck, Smartphone, UserCheck } from "lucide-react";
import { ThemeSwitch } from "@/components/theme/ThemeSwitch";
import { VivIntroBrand } from "@/components/brand/VivIntroBrand";
import { FamilyQuestions } from "./FamilyQuestions";
import { LifeProcessRail } from "./LifeProcessRail";
import { LandingTitleWaves } from "./LandingTitleWaves";
import { GuidedTour } from "./GuidedTour";
import { VivaraMeaning } from "./VivaraMeaning";
import { ProductStory } from "./ProductStory";
import { AnanyaPhone } from "./AnanyaPhone";
import { MarketingLink } from "@/components/marketing/MarketingLink";
import { landingConcepts, landingFaqs } from "@/content/landing";
import styles from "./LandingExperience.module.css";

export type LandingVariant = keyof typeof landingConcepts;
export { landingFaqs };

const trustFacts = [
  { icon: ShieldCheck, title: "Choose your first view", body: "Anything someone can see can be saved or screenshotted. Share only what you’re comfortable with." },
  { icon: Globe2, title: "No profile directory", body: "Your introduction is not listed in any VivIntro directory. You choose who gets your link; recipients may forward it." },
  { icon: Smartphone, title: "Public viewing without signup", body: "Read the public view in your browser. Showing interest requires an email code and creates no account. Private viewing requires owner approval." },
  { icon: BadgeCheck, title: "Stay in control", body: "You choose who can view your published full portfolio for 15 days. You can unpublish or replace your link. Copies and emails already saved can’t be recalled." },
] as const;

export function LandingExperience({ variant = "clarity" }: { variant?: LandingVariant }) {
  const concept = landingConcepts[variant];
  return (
    <LandingTitleWaves className={`${styles.page} ${styles[variant]}`} variant={variant}>
      <header className={styles.header}>
        <VivIntroBrand href="/" variant="horizontal" className={styles.brand} priority />
        <nav className={styles.navigation} aria-label="Main navigation">
          <ThemeSwitch />
          <div className={styles.navigationLinks}><a href="#how">How it works</a><a href="#privacy">Your privacy</a><Link className={styles.recipientLink} href="/received-a-link">Received a link?</Link><a href="#questions">Questions</a></div>
          <Link href="/login" className={styles.signIn}>Sign in</Link>
        </nav>
      </header>

      <main id="main-content">
        <section id="top" className={styles.hero}>
          <div className={styles.heroCopy}>
            <p className={styles.eyebrow}>A simple way to introduce yourself</p><h1>{concept.headline}</h1><p className={styles.heroLead}>{concept.lead}</p>
            <div className={styles.heroActions}><MarketingLink action="create" href="/signup" className={styles.primaryButton}>Create your introduction <ArrowRight aria-hidden="true" /></MarketingLink><MarketingLink action="sample" href="/demo" className={styles.secondaryButton}>See a sample introduction</MarketingLink></div>
            <p className={styles.heroNote}><Check aria-hidden="true" /> Free. Private until you publish.</p>
          </div><div className={styles.heroDemo}><AnanyaPhone priority hero /></div>
        </section>

        <ProductStory />

        <GuidedTour />

        <LifeProcessRail />

        <VivaraMeaning />

        <section id="beta" className={styles.betaSection} aria-labelledby="founder-heading">
          <div className={styles.betaCopy}><h2 id="founder-heading">Why Rahul started VivIntro</h2><p>Families often share a marriage biodata as a file. When details change, old copies may still circulate. VivIntro gives you one link to update, while keeping private details separate.</p><p>An introduction is a first step. Getting to know someone still takes conversation, time and your own judgment.</p></div>
          <div className={styles.betaDetails}><span><BadgeCheck aria-hidden="true" /><strong>Your family can help you prepare</strong>You create and publish your own introduction. Parents or siblings can help with the details and share your link.</span><span><MessageCircle aria-hidden="true" /><strong>Share with people you know</strong>Send your published link through WhatsApp, email, relatives or a broker you work with. VivIntro does not find or recommend matches.</span></div>
        </section>

        <section id="viewer" className={styles.familySection}>
          <div className={styles.sectionHeading}><h2>Sharing, from both sides.</h2></div>
          <div className={styles.sharingCards}>
            <article><UserCheck aria-hidden="true" /><h3>Received a Vivara link?</h3><p>You can read the public introduction without an app or account.</p><p>To Show interest, introduce yourself and confirm your email. No account is created. The person decides whether to approve full portfolio viewing.</p><Link href="/received-a-link" className={styles.secondaryButton}>Read the viewer guide <ArrowRight aria-hidden="true" /></Link></article>
            <article id="trust"><ShieldCheck aria-hidden="true" /><h3>What to know before you share.</h3><div className={styles.trustList}>{trustFacts.map(({ icon: Icon, title, body }) => <details key={title}><summary><Icon aria-hidden="true" /><span>{title}</span><ChevronDown className={styles.disclosureChevron} aria-hidden="true" /></summary><p>{body}</p></details>)}</div><div className={styles.betaActions}><Link href="/trust" className={styles.secondaryButton}>Read how VivIntro handles trust</Link><Link href="/privacy" className={styles.secondaryButton}>Privacy policy</Link></div></article>
          </div>
        </section>

        <section id="questions" className={styles.faqSection}><div className={styles.sectionHeading}><h2>Questions families ask</h2><p>Short answers to the questions that matter before you share.</p><p>New to the format? <Link href="/guides/marriage-biodata-format" className={styles.guideLink}>Read the marriage biodata guide</Link>.</p></div><FamilyQuestions /><Link href="/faq" className={styles.secondaryButton}>Read all questions</Link></section>
      </main>

      <footer className={styles.footer} id="contact">
        <div className={styles.footerInner}>
          <div className={styles.finalCta}>
            <h2>Your next introduction can start with a link.</h2>
            <div className={styles.finalAction}>
              <MarketingLink action="create" href="/signup" className={styles.lightButton}>Create your introduction <ArrowRight aria-hidden="true" /></MarketingLink>
              <span>Free. Private until you publish.</span>
            </div>
          </div>
          <div className={styles.footerColumns}>
            <nav aria-label="Explore VivIntro">
              <strong>VivIntro</strong>
              <Link href="/about">About</Link>
              <Link href="/faq">Questions</Link>
              <Link href="/trust">Trust</Link>
            </nav>
            <nav aria-label="Legal">
              <strong>Legal</strong>
              <Link href="/privacy">Privacy</Link>
              <Link href="/terms">Terms</Link>
            </nav>
            <div id="testimonials" className={styles.footerContact}>
              <strong>Contact</strong>
              <p>Questions or feedback? Write to us.</p>
              <a href="mailto:hello@vivintro.com">hello@vivintro.com</a>
            </div>
          </div>
          <VivIntroBrand href="/" variant="horizontal" tone="reverse" className={styles.footerBrand} />
        </div>
      </footer>
    </LandingTitleWaves>
  );
}
