"use client";

import { ArrowRight, Check, LockKeyhole, UsersRound } from "lucide-react";
import { customerByRef, familyPreviewSideFor } from "../lib/sample-data";
import { screenLink } from "../lib/navigation";
import { demoAgency } from "../lib/demo-config";
import { Badge, Button, Icon, Panel, PageHeading, Portrait, control } from "./ui";
import { ProfileSections } from "./workspace-screens";

export function WorkflowGuide({ introductions, demoCustomer }) {
  const intro = introductions[0];
  const steps = [
    ["01", "Invite your customer", "Follow Rahul’s invitation, customer sign-in, permission to share and profile-readiness preview.", "onboarding", {}],
    ["02", "Review a ready profile", "Published profile, liveness check and active permission to share make a customer ready for Introductions.", demoCustomer.readiness === "ready" ? "customer" : "onboarding", { customer: demoCustomer.ref }],
    ["03", "Choose a suitable person", "Review other eligible customers in your agency. Compare preferences, then create the Introduction.", demoCustomer.readiness === "ready" ? "matches" : "onboarding", { customer: demoCustomer.ref }],
    ["04", "Share with each family", "Use each family’s WhatsApp group. Copying a link or opening WhatsApp does not mean it was delivered.", "introduction", { intro: intro.ref }],
    ["05", "Record their decisions", "Record an Interested or Decline received from the candidate or their authorized parent. No repeat confirmation.", "introduction", { intro: intro.ref }],
    ["06", "Continue the conversation", "Both interested opens Full profile and contact details for 30 days to both sides and eligible family viewers.", "candidate", { intro: intro.ref, side: "a" }],
  ];
  return (
    <>
      <PageHeading eyebrow={`Demo workspace · ${demoAgency.name}`} title="From first invitation to a family conversation"
        description="One broker, Rahul’s authorized public profile and fictional customers. Setup, decisions and sharing are simulated; reset whenever you want.">
        <Button href={screenLink("onboarding")} variant="primary">Start Rahul’s invitation <Icon as={ArrowRight} /></Button>
        <Button href={screenLink("today")}>Open broker desk</Button>
      </PageHeading>
      <div className="mb-8 rounded-2xl border border-sage bg-sage/20 p-5 sm:p-6">
        <p className="font-display text-lg font-semibold">A simple desk for work you already do</p>
        <p className="mt-2 max-w-3xl leading-relaxed text-muted">Invite → review → introduce → share → record → follow up.
          Keep the conversation on WhatsApp or over a call. Keep the decision and its history here.</p>
      </div>
      <details className="mb-6 rounded-xl border border-structure p-5">
        <summary className="cursor-pointer font-semibold">About this demo</summary>
        <dl className="mt-4 grid gap-5 md:grid-cols-2">
          <div><dt className="font-semibold">Existing application foundations</dt>
            <dd className="mt-2 leading-relaxed text-muted">Customer profiles, broker sharing permissions, Introductions, recorded responses and controlled family access already have implementations. This standalone preview does not connect to them.</dd></div>
          <div><dt className="font-semibold">Simulated in this demo</dt>
            <dd className="mt-2 leading-relaxed text-muted">Invitations, Google sign-in, liveness, matching, WhatsApp sharing and access changes run as local examples. No messages are sent. Complete views contain contact placeholders only.</dd></div>
        </dl>
        <p className="mt-4 border-t border-structure pt-4 text-sm leading-relaxed text-muted">Start with Rahul’s setup, then open Find profiles. Try the six filters, review a pair and record the family’s reply. Gotra never blocks an Introduction.</p>
      </details>
      <ol className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {steps.map(([number, title, description, screen, extra]) => (
          <li key={number} className="flex flex-col rounded-2xl border border-structure p-5 sm:p-6">
            <span className="font-display text-3xl font-semibold text-muted/65">{number}</span>
            <h2 className="mt-4 font-display text-lg font-semibold">{title}</h2>
            <p className="mb-6 mt-2 flex-1 leading-relaxed text-muted">{description}</p>
            <Button href={screenLink(screen, extra)} className="self-start">Explore this step <Icon as={ArrowRight} /></Button>
          </li>
        ))}
      </ol>
      <Panel className="mt-6">
        <h2 className="font-display text-lg font-semibold">Look through each person’s eyes</h2>
        <p className="mt-2 leading-relaxed text-muted">These review views are separate from the broker’s everyday navigation.</p>
        <div className="mt-4 flex flex-wrap gap-3">
          <Button href={screenLink("candidate", { intro: intro.ref, side: "a" })}>Candidate dashboard</Button>
          <Button href={screenLink("family", { intro: intro.ref, side: familyPreviewSideFor(intro) })}>Family viewer dashboard</Button>
          <Button href={screenLink("family", { intro: intro.ref, side: "a", access: "forwarded" })}>Forwarded link example</Button>
        </div>
      </Panel>
    </>
  );
}

const accessScenarios = [
  ["current", "Current Introduction"],
  ["expired", "15-day response deadline passed"],
  ["complete-expired", "30-day Full profile access ended"],
  ["paused", "Sharing permission paused"],
  ["renewed", "Mandate renewed · old access stays closed"],
  ["removed", "Family viewer removed"],
  ["late", "Family viewer added after mutual interest"],
  ["forwarded", "Forwarded link · unrelated account"],
  ["signed-out", "Signed out"],
];

export function ParticipantPreview({ mode, intro, introductions, side, access, onAccess, onOpen, openModal }) {
  const candidate = customerByRef(intro[side]);
  const oppositeSide = side === "a" ? "b" : "a";
  const opposite = customerByRef(intro[oppositeSide]);
  const family = mode === "family";
  const hasActiveFamilyViewer = candidate.familyViewers.some((viewer) => viewer.status === "active");
  const neutral = intro.state === "created" || ["signed-out", "forwarded"].includes(access) || (family && (!hasActiveFamilyViewer || ["removed", "paused"].includes(access)));
  const mutual = intro.state === "mutual";
  const eligibleFamilyCount = intro.frozenFamilyViewers?.[side] || 0;
  const accessEnded = access !== "current" && !(access === "expired" && mutual);
  const ended = !neutral && (accessEnded || ["revoked", "expired"].includes(intro.state) || (!mutual && intro.responseOpen === false));
  const familyEligible = mutual ? eligibleFamilyCount > 0 : hasActiveFamilyViewer;
  const visible = !neutral && !ended && (!family || familyEligible);
  const personalIntroductions = introductions.filter((item) => item.state !== "created" && [item.a, item.b].includes(candidate.ref));
  const ownFamily = candidate.familyViewers.filter((viewer) => viewer.status === "active");
  return (
    <>
      <PageHeading eyebrow={family ? "Family viewer · fictional signed-in session" : "Candidate · fictional signed-in session"}
        title={neutral ? "Private Introduction" : family ? `Helping ${candidate.name.split(" ")[0]} with their Introductions` : "Your broker Introductions"}
        description={neutral ? "Sign in with an authorized account to continue." : family ? "Review the profiles available to you. Talk to the candidate and broker about the next step." : "Review each Introduction, speak with your family and decide when you are ready."}>
        <Button href={screenLink("introduction", { intro: intro.ref })}>Back to broker view</Button>
      </PageHeading>
      <div className="mb-6 rounded-xl border border-sand bg-sand/20 p-4">
        <label className="grid gap-2 sm:grid-cols-[auto_minmax(0,1fr)] sm:items-center">
          <span className="font-medium">Review an access scenario</span>
          <select className={`${control} w-full min-w-0`} value={access} onChange={(event) => onAccess(event.target.value)}>
            {accessScenarios.filter(([value]) => family || !["removed", "late"].includes(value)).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
          </select>
        </label>
        <p className="mt-2 text-xs text-muted">Preview controls only. Google sign-in and server permission checks are simulated here.</p>
      </div>
      {!neutral && <div className="mb-6 flex flex-wrap gap-2" aria-label="Fictional session selector">
        {["a", "b"].map((participant) => <Button key={participant} variant={participant === side ? "sage" : "secondary"}
          onClick={() => onOpen(intro.ref, participant)}>Preview {customerByRef(intro[participant]).name.split(" ")[0]}’s {family ? "family" : "account"}</Button>)}
      </div>}
      {neutral ? (
        <Panel>
          <Icon as={LockKeyhole} />
          <h2 className="mt-4 font-display text-xl font-semibold">{access === "signed-out" ? "Sign in to open this private Introduction" : "This Introduction is unavailable"}</h2>
          <p className="mt-3 leading-relaxed text-muted">{access === "signed-out" ? "Use the exact Google account invited by the candidate or broker. A shared link does not give permission to view." : "Check the link with the person who shared it. No profile or participant details are shown to an unrelated account."}</p>
          {access === "signed-out" && <Button className="mt-4" onClick={() => onAccess("current")}>Preview verified Google sign-in</Button>}
        </Panel>
      ) : (
        <div className="grid items-start gap-6 xl:grid-cols-[minmax(240px,0.8fr)_minmax(0,1.5fr)]">
          <div className="space-y-4">
            <Panel>
              <h2 className="font-display text-lg font-semibold">Introductions for {candidate.name.split(" ")[0]}</h2>
              <p className="mt-2 text-xs leading-relaxed text-muted">All authorized broker Introductions appear here. Each agency keeps its own history.</p>
              <ul className="mt-4 space-y-3">
                {personalIntroductions.map((item) => {
                  const itemSide = item.a === candidate.ref ? "a" : "b";
                  return <li key={item.ref}><Button className="w-full flex-col items-start" variant={item.ref === intro.ref ? "sage" : "secondary"}
                    onClick={() => onOpen(item.ref, itemSide)}>
                    <span>{family ? `Introduction · ${item.ref.slice(-6)}` : customerByRef(item[itemSide === "a" ? "b" : "a"]).name}</span>
                    <span className="text-xs font-normal">{family ? `For ${candidate.name.split(" ")[0]}` : demoAgency.name} · {item.state === "mutual" ? "Both interested" : item.state === "revoked" ? "Closed" : item.state === "expired" ? "No response" : item.state === "declined" ? "Declined" : "Waiting for reply"}</span>
                  </Button></li>;
                })}
              </ul>
            </Panel>
            <Panel>
              <h2 className="flex items-center gap-2 font-display font-semibold"><Icon as={UsersRound} /> {family ? "Your viewing access" : "Your family viewers"}</h2>
              <p className="mt-3 leading-relaxed text-muted">{family ? "View only. Being a Family Viewer does not authorize you to submit a decision." : `${ownFamily.length} of 3 active. One roster covers your active brokers. Adding someone later does not open old mutual Introductions.`}</p>
              {!family && ownFamily.map((viewer) => <p key={viewer.name} className="mt-3 flex items-center gap-2"><Icon as={Check} />{viewer.name} · {viewer.relationship}</p>)}
            </Panel>
          </div>
          <Panel>
            {!visible ? (
              <>
                <Icon as={LockKeyhole} />
                <h2 className="mt-4 font-display text-xl font-semibold">Profile access is closed</h2>
                <p className="mt-3 leading-relaxed text-muted">{closedAccessReason(access, family, familyEligible)}</p>
              </>
            ) : (
              <>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <Badge state={mutual ? "mutual" : "shared"}>{mutual ? "Full profile" : "Profile preview"}</Badge>
                  <span className="text-xs text-muted">Profile version {intro.versions[oppositeSide]}</span>
                </div>
                <div className="mt-5 grid items-center gap-5 sm:grid-cols-[120px_1fr]">
                  <Portrait customer={opposite} thumbnail />
                  <div><h2 className="font-display text-2xl font-semibold">{opposite.name}</h2><p className="mt-2 text-muted">{opposite.age} · {opposite.profession}</p><p className="mt-1 text-muted">{opposite.location}</p></div>
                </div>
                <div className="mt-6"><ProfileSections customer={opposite} /></div>
                <p className="mt-4 rounded-lg bg-sage/20 p-4 text-sm leading-relaxed">Horoscope attachment · included when published. This wireframe uses no real document.</p>
                {mutual ? (
                  <div className="mt-5 rounded-xl border border-sage bg-sage/20 p-4">
                    <h3 className="font-semibold">Contact details are available</h3>
                    <p className="mt-2 leading-relaxed">Candidate and family contact details appear here in the live application. This preview holds no phone numbers or email addresses.</p>
                    <p className="mt-3 text-sm">Available until {intro.completeUntil}. Eligible family viewers were fixed when both choose Interested.</p>
                    {access === "expired" && <p className="mt-3 text-sm">The response deadline has passed. This separate 30-day Full profile access window continues until its own end date.</p>}
                  </div>
                ) : (
                  <div className="mt-5 rounded-xl border border-structure p-4">
                    <h3 className="flex items-center gap-2 font-semibold"><Icon as={LockKeyhole} /> Contact details are hidden</h3>
                    <p className="mt-2 leading-relaxed text-muted">If both sides confirm Interested with disclosure consent, Full profile and contact details open for 30 days. There is no second contact approval.</p>
                    <p className="mt-3 text-sm">Respond by {intro.deadline}. {opposite.familyViewers.filter((viewer) => viewer.status === "active").length} family viewers currently authorized by the other candidate.</p>
                  </div>
                )}
                {!family && intro.responses[side] === "waiting" && intro.responseOpen !== false && ["shared", "declined"].includes(intro.state) && (
                  <Button className="mt-5 w-full" variant="primary" onClick={(event) => openModal({ type: "response", side }, event)}>Review and respond</Button>
                )}
                {!family && intro.candidateComments?.[side] && <p className="mt-4 whitespace-pre-wrap break-words text-sm">Your comment for the broker · {intro.candidateComments[side]}</p>}
                {!family && intro.responses[side] !== "waiting" && <p className="mt-5 font-medium">Your recorded decision · {intro.responses[side] === "interested" ? "Interested" : "Decline"}. No further confirmation is needed.</p>}
                {family && <p className="mt-5 text-sm leading-relaxed text-muted">Share your thoughts with the candidate or broker in your usual family group. This dashboard is view only.</p>}
              </>
            )}
          </Panel>
        </div>
      )}
    </>
  );
}

function closedAccessReason(access, family, familyEligible) {
  if (access === "renewed") return "The broker relationship has been renewed. Access from this old Introduction stays closed. A new Introduction is needed.";
  if (access === "expired") return "The 15-day response window ended. No response is recorded as no response, never as a rejection.";
  if (access === "paused") return "A broker permission to share was paused. Access from this Introduction has ended.";
  if (family && access === "removed") return "This Family Viewer was removed. Previous links no longer open the profile.";
  if (family && (access === "late" || !familyEligible)) return "This family viewer was not eligible when mutual interest began. Adding a viewer later does not open this Introduction.";
  return "The access period ended or the Introduction was revoked. Its history is retained.";
}
