"use client";

import { useEffect, useState } from "react";
import { Check, ArrowRight, Mail, LockKeyhole } from "lucide-react";
import { Button, Panel, PageHeading, Portrait, Badge, Icon, control } from "./ui";
import { screenLink } from "../lib/navigation";
import { demoAgency, demoDates } from "../lib/demo-config";

const steps = [
  "Prepare invitation", "Customer sign-in", "Accept broker permission to share",
  "Review profile", "Liveness step", "Review and publish", "Ready for Introductions",
];

export function CustomerOnboarding({ customer, stage, canInvite, onAdvance }) {
  const [accepted, setAccepted] = useState(false);
  useEffect(() => {
    document.getElementById("onboarding-step")?.focus({ preventScroll: true });
  }, [stage]);
  const next = () => {
    setAccepted(false);
    onAdvance();
  };
  return (
    <>
      <PageHeading eyebrow="One-broker demo · invitation to readiness"
        title="Getting Rahul ready for Introductions"
        description="Follow the broker invitation, then the customer’s own setup. Both people in an Introduction must complete these checks.">
        <Button href={screenLink("customers")}>Back to customers</Button>
      </PageHeading>
      <p className="mb-6 rounded-xl border border-sand bg-sand/20 p-4 leading-relaxed">
        Demo only. No real invitations, sign-in, verification or publishing.
        Rahul’s public details and photo are used with permission. The broker
        relationship is fictional; the live profile stays unchanged.
      </p>
      <div className="grid items-start gap-6 lg:grid-cols-[260px_minmax(0,1fr)]">
        <Panel>
          <h2 className="font-display font-semibold">Customer setup</h2>
          <p className="mt-2 text-sm text-muted lg:hidden">Step {stage + 1} of {steps.length}</p>
          <ol className="mt-5 space-y-4" aria-label="Onboarding progress">
            {steps.map((label, index) => <li key={label} aria-current={stage === index ? "step" : undefined}
              className={`${index === stage ? "flex" : "hidden lg:flex"} items-center gap-3 text-sm ${index > stage ? "text-muted" : "font-medium"}`}>
              <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${stage > index ? "bg-sage" : stage === index ? "bg-navy text-app" : "bg-structure"}`}>
                {stage > index ? <Icon as={Check} className="h-4 w-4" /> : index + 1}
              </span>{label}
            </li>)}
          </ol>
          <p className="mt-6 border-t border-structure pt-4 text-sm text-muted">
            Broker agency · {demoAgency.name}<br />Sample clock · {demoAgency.clock}
          </p>
        </Panel>
        <Panel>
          <Badge state={stage === 6 ? "ready" : "waiting"}>{stage === 0 ? "Broker step" : stage === 6 ? "Ready in this demo" : "Customer preview"}</Badge>
          <h2 id="onboarding-step" tabIndex={-1} className="mt-4 font-display text-xl font-semibold">{steps[stage]}</h2>
          {stage === 0 && <form className="mt-5 space-y-4" onSubmit={(event) => { event.preventDefault(); next(); }}>
            <p className="leading-relaxed text-muted">Invite Rahul to connect his own VivIntro profile to your agency. Your team cannot publish or give consent for him.</p>
            <label className="grid gap-2 font-medium">Customer name<input className={control} value={customer.name} readOnly /></label>
            <label className="grid gap-2 font-medium">Demo invitation email<input className={control} type="email" value="rahul.demo@example.invalid" readOnly /></label>
            <p className="text-sm text-muted">This is a fictional email address. In the live product you enter the customer’s exact email.</p>
            {!canInvite && <p className="text-sm text-muted">Use the Admin demo role to prepare an invitation.</p>}
            <Button type="submit" variant="primary" disabled={!canInvite}><Icon as={Mail} /> Prepare demo invitation</Button>
          </form>}
          {stage === 1 && <div className="mt-5 space-y-5">
            <div className="rounded-xl border border-structure p-5">
              <p className="font-semibold">You’re invited to {demoAgency.name}</p>
              <p className="mt-3 leading-relaxed text-muted">Rahul, create or connect your own profile. Review the agency permission to share before your profile becomes available for Introductions.</p>
              <p className="mt-3 text-sm">Invitation expires in 7 days. No message was sent in this demo.</p>
            </div>
            <p className="leading-relaxed text-muted">In the live app, the customer opens their invitation and signs in with the exact invited Google email. A link by itself does not grant access.</p>
            <Button variant="primary" onClick={next}>Preview customer sign-in <Icon as={ArrowRight} /></Button>
          </div>}
          {stage === 2 && <div className="mt-5 space-y-5">
            <p className="leading-relaxed text-muted">The customer reviews who will represent them and for how long. Their existing profile remains theirs.</p>
            <dl className="grid gap-4 rounded-xl border border-structure p-4 sm:grid-cols-2">
              <div><dt className="text-xs text-muted">Agency</dt><dd className="mt-1 font-medium">{demoAgency.name}</dd></div>
              <div><dt className="text-xs text-muted">Sharing allowed during</dt><dd className="mt-1 font-medium">{demoDates.mandatePeriod}</dd></div>
            </dl>
            <label className="flex items-start gap-3 rounded-xl border border-structure p-4">
              <input className="mt-1 h-6 w-6 shrink-0 accent-navy" type="checkbox" checked={accepted} onChange={(event) => setAccepted(event.target.checked)} />
              <span className="leading-relaxed">For this demo, I accept this agency’s permission to share to share my Profile preview during this period. My contact and financial details stay hidden. I can pause or end the permission to share.</span>
            </label>
            <Button variant="primary" disabled={!accepted} onClick={next}>Allow sharing in this demo</Button>
          </div>}
          {stage === 3 && <div className="mt-5 space-y-5">
            <div className="grid items-start gap-5 sm:grid-cols-[140px_minmax(0,1fr)]">
              <Portrait customer={customer} />
              <div><h3 className="font-semibold">{customer.name}</h3><p className="mt-2 text-muted">{customer.age} · {customer.height} · {customer.profession}</p><p className="mt-2 text-muted">{customer.location}</p><p className="mt-3 text-sm text-muted">Public profile reference, captured 17 November 2026.</p></div>
            </div>
            <p className="leading-relaxed">{customer.about}</p>
            <dl className="grid gap-4 sm:grid-cols-2">
              <div><dt className="text-xs text-muted">Education</dt><dd className="mt-1">{customer.education}</dd></div>
              <div><dt className="text-xs text-muted">Lifestyle</dt><dd className="mt-1">Vegetarian · non-smoker</dd></div>
            </dl>
            <p className="rounded-xl bg-structure/40 p-4 text-sm leading-relaxed">The live app reuses the customer’s existing VivIntro profile form. This preview is a short review, not another profile copy to maintain. Private contacts and unpublished answers are not copied here.</p>
            <Button variant="primary" onClick={next}>Save demo profile review</Button>
          </div>}
          {stage === 4 && <div className="mt-5 space-y-5">
            <Icon as={LockKeyhole} />
            <p className="leading-relaxed">The live customer completes the configured hosted facial/liveness check. It uses no physical identity-card upload in the approved candidate flow.</p>
            <p className="rounded-xl bg-sand/20 p-4 leading-relaxed">This button only advances the demo. It does not run a biometric check or establish identity. Liveness does not certify that the profile details are true.</p>
            <Button variant="primary" onClick={next}>Preview completed liveness step</Button>
          </div>}
          {stage === 5 && <div className="mt-5 space-y-5">
            <p className="leading-relaxed">The customer reviews and publishes their profile. Publication and an active permission to share make it eligible for the broker to introduce.</p>
            <ul className="space-y-3">{["Sharing permission accepted in the demo", "Required profile sections reviewed", "Liveness completion simulated", "Contact details stay hidden in Profile preview"].map(label => <li key={label} className="flex items-start gap-3"><Icon as={Check} />{label}</li>)}</ul>
            <Button variant="primary" onClick={next}>Publish demo profile</Button>
          </div>}
          {stage === 6 && <div className="mt-5 space-y-5">
            <p className="rounded-xl bg-sage/25 p-5 leading-relaxed">Rahul is now ready for Introductions in this demo. His customer card and eligible-customer list update together. The live profile was not changed.</p>
            <p className="leading-relaxed text-muted">The broker can review the profile, choose another ready customer, compare preferences and create an Introduction. No match is sent automatically.</p>
            <Button href={screenLink("customer", { customer: customer.ref })} variant="primary">Open Rahul’s broker profile <Icon as={ArrowRight} /></Button>
          </div>}
        </Panel>
      </div>
    </>
  );
}
