"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import Link from "next/link";
import {
  HeartHandshake,
  Sun,
  UsersRound,
  BookUser,
  Settings2,
  ShieldCheck,
  ChevronRight,
  SlidersHorizontal,
  Check,
  Copy,
  Send,
  LockKeyhole,
  ArrowRight,
  Clock3,
} from "lucide-react";
import {
  customers,
  sampleIntroductions,
  customerByRef,
  canCreate,
  isAssigned,
  pairAssessment,
  familyNotesFor,
  demoCustomerRef,
  isCompanyCustomer,
} from "../lib/sample-data";
import { Badge, Button, Icon, Modal, Toast, control, Portrait } from "./ui";
import { screenLink } from "../lib/navigation";
import { demoAgency, demoDates } from "../lib/demo-config";
import {
  Customers,
  Today,
  CustomerDetail,
  Introductions,
  IntroductionDetail,
  Team,
  Settings,
} from "./workspace-screens";
import { MatchWorkspace, PairReview } from "./matching";
import { WorkflowGuide, ParticipantPreview } from "./workflow-preview";
import { RecordResponse } from "./record-response";
import { CustomerOnboarding } from "./customer-onboarding";
import { BrokerFilters } from "./broker-filters";
import { filterKeys, retiredFilterKeys, locationOptionsFor } from "../lib/broker-filters.mjs";

const navigation = [
  { key: "today", label: "Today", icon: Sun },
  { key: "customers", label: "Customers", icon: BookUser },
  { key: "introductions", label: "Introductions", icon: HeartHandshake },
  { key: "team", label: "Team", icon: UsersRound },
  { key: "settings", label: "Settings", icon: Settings2 },
];
const allScreens = [
  "guide",
  "onboarding",
  "candidate",
  "family",
  "today",
  "customers",
  "customer",
  "matches",
  "review",
  "introductions",
  "introduction",
  "team",
  "settings",
];

export default function Workspace() {
  const params = useSearchParams();
  const router = useRouter();
  const screen = allScreens.includes(params.get("screen"))
    ? params.get("screen")
    : "guide";
  const [role, setRole] = useState("Admin");
  const [sampleState, setSampleState] = useState("normal");
  const [simulateActivationFailure, setSimulateActivationFailure] = useState(false);
  const [introductions, setIntroductions] = useState(sampleIntroductions);
  const [modal, setModal] = useState(null);
  const [toast, setToast] = useState("");
  const [invited, setInvited] = useState(false);
  const [demoStage, setDemoStage] = useState(0);
  const [shareError, setShareError] = useState(false);
  const [consent, setConsent] = useState(false);
  const [responseComment, setResponseComment] = useState("");
  const [pairReviewed, setPairReviewed] = useState(false);
  const [customerQuery, setCustomerQuery] = useState("");
  const [matchQuery, setMatchQuery] = useState("");
  const query = screen === "matches" ? matchQuery : customerQuery;
  const setQuery = screen === "matches" ? setMatchQuery : setCustomerQuery;
  const previousScreen = useRef(screen);
  const openerRef = useRef(null);
  const demoCustomers = customers.map((customer) => customer.ref === demoCustomerRef
    ? { ...customer, readiness: demoStage === 6 ? "ready" : demoStage >= 3 ? "missing" : "invited" }
    : customer);
  const demoCustomer = demoCustomers.find((customer) => customer.ref === demoCustomerRef);
  const visibleCustomers = demoCustomers.filter((customer) =>
    isAssigned(customer, role),
  );
  const a = demoCustomers.find((customer) => customer.ref === params.get("customer")) || demoCustomers[0];
  const b = demoCustomers.find((customer) => customer.ref === params.get("candidate")) || demoCustomers[1];
  const intro =
    introductions.find((item) => item.ref === params.get("intro")) ||
    introductions[0];
  const visibleIntroductions = introductions.filter(
    (item) =>
      isAssigned(customerByRef(item.a), role) &&
      isAssigned(customerByRef(item.b), role),
  );
  const activeNav = ["onboarding", "customer", "matches", "review"].includes(screen)
    ? "customers"
    : screen === "introduction"
      ? "introductions"
      : screen;
  const dismissToast = useCallback(() => setToast(""), []);

  useEffect(() => {
    if (previousScreen.current !== screen) {
      document.getElementById("page-title")?.focus({ preventScroll: true });
      previousScreen.current = screen;
    }
  }, [screen]);

  function changeParam(key, value) {
    const next = new URLSearchParams(params.toString());
    if (value === "all" || value === "any" || !value) next.delete(key);
    else next.set(key, value);
    // Search terms stay local: a person's name is never inserted into a URL.
    window.history.replaceState(null, "", `/?${next}`);
  }

  function applyFilters(values) {
    const next = new URLSearchParams(params.toString());
    [...filterKeys, ...retiredFilterKeys].forEach((key) => next.delete(key));
    filterKeys.forEach((key) => { if (values[key]) next.set(key, values[key]); });
    window.history.replaceState(null, "", `/?${next}`);
    setModal(null);
  }

  function openModal(value, event) {
    openerRef.current = event?.currentTarget || document.activeElement;
    setConsent(false);
    setResponseComment("");
    setPairReviewed(false);
    setShareError(false);
    setModal({ ...value, animate: Boolean(event?.detail) });
  }
  function updateIntro(change) {
    setIntroductions((items) =>
      items.map((item) =>
        item.ref === intro.ref ? { ...item, ...change } : item,
      ),
    );
  }

  function createIntroduction() {
    if (
      !pairReviewed ||
      !canCreate(role) ||
      !isAssigned(a, role) ||
      !isAssigned(b, role) ||
      a.ref === b.ref ||
      pairAssessment(a, b, introductions).state !== "ready"
    )
      return;
    const item = {
      ref: `bir_${crypto.randomUUID().replaceAll("-", "")}`,
      a: a.ref,
      b: b.ref,
      state: simulateActivationFailure ? "created" : "shared",
      noticesQueued: !simulateActivationFailure,
      responseOrder: [],
      responses: { a: "waiting", b: "waiting" },
      shareStates: {
        a: { state: "not-shared", at: null },
        b: { state: "not-shared", at: null },
      },
      familyUpdates: { a: null, b: null },
      frozenFamilyViewers: null,
      versions: { a: a.version, b: b.version },
      reviewed: true,
      responseOpen: true,
      deadline: demoDates.responseDeadline,
      completeUntil: null,
      created: demoDates.created,
      creator: "Maya",
    };
    setIntroductions((items) => [item, ...items]);
    setModal(null);
    setSimulateActivationFailure(false);
    setToast(item.noticesQueued ? "Introduction ready. You can now share with each family." : "Introduction saved. Retry activation to make it available.");
    router.push(screenLink("introduction", { intro: item.ref }));
  }

  function retryActivation() {
    if (!canCreate(role) || intro.state !== "created") return;
    updateIntro({ state: "shared", noticesQueued: true });
    setToast("Introduction ready. You can now share with each family.");
  }

  function recordShare(side, state) {
    if (!canCreate(role) || intro.state === "created" || !["a", "b"].includes(side)) return;
    const nextState = intro.shareStates?.[side]?.state === "confirmed" ? "confirmed" : state;
    updateIntro({
      shareStates: {
        ...intro.shareStates,
        [side]: {
          state: nextState,
          at: intro.shareStates?.[side]?.state === "confirmed"
            ? intro.shareStates[side].at
            : "Just now",
        },
      },
    });
    setModal(null);
    setToast(
      state === "confirmed"
        ? "Share confirmed for this family."
        : "WhatsApp preview opened. No message was sent.",
    );
  }

  async function copyExample(side) {
    if (!canCreate(role) || intro.state === "created" || !["a", "b"].includes(side)) return;
    try {
      await navigator.clipboard.writeText(
        `https://vivintro.example.invalid/introductions/${intro.ref}`,
      );
      setShareError(false);
      setToast(
        `Example link copied for ${customerByRef(intro[side]).name}. No message has been sent.`,
      );
    } catch {
      setShareError(true);
    }
  }

  function respond(side, response, brokerRecord = null, comment = "") {
    if (
      !["shared", "declined"].includes(intro.state) ||
      intro.responseOpen === false ||
      intro.responses[side] !== "waiting" ||
      (response === "interested" && !consent && !brokerRecord?.attested)
    )
      return;
    const responseRecord = brokerRecord || { recordedBy: "Candidate · signed-in", source: "The candidate", channel: "VivIntro" };
    const responses = { ...intro.responses, [side]: response };
    const mutual = responses.a === "interested" && responses.b === "interested";
    const declined = responses.a === "declined" || responses.b === "declined";
    updateIntro({
      responses,
      responseRecords: { ...intro.responseRecords, [side]: responseRecord },
      candidateComments: { ...intro.candidateComments, [side]: comment.trim().slice(0, 500) || null },
      responseOrder: [...(intro.responseOrder || ["a", "b"].filter((participant) => intro.responses[participant] !== "waiting")), side],
      reviewed: false,
      state: declined ? "declined" : mutual ? "mutual" : "shared",
      completeUntil: mutual ? demoDates.completeUntil : null,
      frozenFamilyViewers: mutual
        ? {
            a: customerByRef(intro.a).familyViewers.filter(
              (viewer) => viewer.status === "active",
            ).length,
            b: customerByRef(intro.b).familyViewers.filter(
              (viewer) => viewer.status === "active",
            ).length,
          }
        : intro.frozenFamilyViewers,
    });
    setModal(null);
    setToast(
      mutual
        ? "Both customers are interested. Their 30-day Full profile access has begun."
        : "Customer response recorded in the preview.",
    );
  }

  const sharedProps = {
    role,
    sampleState,
    setSampleState,
    query,
    setQuery,
    changeParam,
    params,
    visibleCustomers,
    onApplyFilters: applyFilters,
    introductions: visibleIntroductions,
    openModal,
  };
  const sourceUnavailable =
    params.get("customer") &&
    !customers.some((customer) => customer.ref === params.get("customer"));
  const candidateUnavailable =
    params.get("candidate") &&
    !customers.some((customer) => customer.ref === params.get("candidate"));
  const introUnavailable =
    params.get("intro") &&
    !introductions.some((item) => item.ref === params.get("intro"));
  const unauthorized =
    (["candidate", "family"].includes(screen) && (introUnavailable || !isCompanyCustomer(customerByRef(intro.a)) || !isCompanyCustomer(customerByRef(intro.b)))) ||
    (screen === "matches" && a.readiness !== "ready") ||
    (["customer", "matches", "review"].includes(screen) &&
      (sourceUnavailable || !isAssigned(a, role))) ||
    (screen === "review" &&
      (candidateUnavailable || !isAssigned(b, role) || a.ref === b.ref)) ||
    (screen === "introduction" &&
      (introUnavailable ||
        !visibleIntroductions.some((item) => item.ref === intro.ref)));
  return (
    <div className="min-h-dvh bg-app text-navy">
      <a
        href="#main-content"
        className="fixed left-4 top-4 z-70 -translate-y-32 rounded-lg bg-navy p-4 text-app focus:translate-y-0"
      >
        Skip to workspace
      </a>
      {!['candidate', 'family'].includes(screen) && <aside className="fixed inset-y-0 left-0 z-20 hidden w-56 flex-col bg-navy text-app lg:flex">
        <Link
          href={screenLink("today")}
          className="flex min-h-24 items-center gap-2 px-6 font-display text-lg font-semibold focus-visible:outline-app"
        >
          <Icon as={HeartHandshake} className="text-sage" />
          <span translate="no">
            VivIntro<span className="font-normal text-app/80">Desk</span>
          </span>
        </Link>
        <div className="mx-4 mb-8 rounded-xl border border-app/20 px-4 py-4">
          <p className="font-medium">{demoAgency.name}</p>
          <p className="mt-1 text-xs text-app/80">Sample workspace</p>
        </div>
        <nav aria-label="Primary navigation" className="flex-1 space-y-2 px-4">
          {navigation.map(({ key, label, icon }) => (
            <Link
              key={key}
              href={screenLink(key)}
              aria-current={activeNav === key ? "page" : undefined}
              className={`flex min-h-12 items-center gap-4 rounded-lg px-4 py-2 font-medium focus-visible:outline-app ${activeNav === key ? "bg-app text-navy" : "text-app/85 hover:bg-app/10"}`}
            >
              <Icon as={icon} />
              {label}
              {key === "introductions" && (
                <span className="ml-auto text-xs">
                  {
                    visibleIntroductions.filter((item) =>
                      ["created", "shared"].includes(item.state),
                    ).length
                  }
                </span>
              )}
            </Link>
          ))}
        </nav>
        <div className="m-4 rounded-xl border border-app/20 p-4">
          <Icon as={ShieldCheck} className="mb-2 text-sage" />
          <p className="text-sm">Your customers. Your agency.</p>
          <p className="mt-2 text-xs leading-relaxed text-app/80">
            Customer profiles stay owned and controlled by each person.
          </p>
        </div>
        <div className="flex items-center gap-2 border-t border-app/20 p-6">
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-sage text-xs font-medium text-navy">
            MK
          </span>
          <div>
            <p className="text-sm font-medium">Demo advisor</p>
            <p className="text-xs text-app/80">{role} preview</p>
          </div>
        </div>
      </aside>}
      <div className={['candidate', 'family'].includes(screen) ? '' : 'lg:ml-56'}>
        <header className="sticky top-0 z-20 flex min-h-16 flex-wrap items-center justify-between gap-2 border-b border-structure bg-app/95 px-4 py-2 backdrop-blur-sm sm:px-8 lg:min-h-20">
          <div className="flex min-w-0 items-center gap-2">
            <Icon as={HeartHandshake} className="lg:hidden" />
            <span className="hidden text-muted sm:inline">
              {demoAgency.name}
            </span>
            <Icon as={ChevronRight} className="hidden text-muted sm:block" />
            <span className="font-medium">
              {navigation.find((item) => item.key === activeNav)?.label || (screen === 'guide' ? 'Workflow guide' : screen === 'candidate' ? 'Candidate preview' : 'Family preview')}
            </span>
          </div>
          <div className="flex min-w-0 flex-wrap items-center gap-2">
            <Button href={screenLink("guide")} className="px-2 sm:px-4">Workflow guide</Button>
            <Button onClick={(event) => openModal({ type: "reset" }, event)} className="px-2 sm:px-4">Reset demo</Button>
            <span className="hidden rounded-full border border-structure px-2 py-1 text-xs text-muted sm:inline">
              Demo · Sample profiles
            </span>
            <Button
              onClick={(event) => openModal({ type: "controls" }, event)}
              className="min-h-12 px-2 sm:px-4"
              aria-label="Open prototype review controls"
            >
              <Icon as={SlidersHorizontal} />
              <span className="hidden sm:inline">Review controls</span>
            </Button>
          </div>
        </header>
        <div className="border-b border-sand bg-sand/25 px-4 py-3 text-sm leading-relaxed sm:px-8" aria-label="Demo notice">
          <strong>Guided demo · no live actions.</strong> Workspace: {demoAgency.name}.
          {" "}Rahul’s public profile is used with permission; other customers are fictional.
          {" "}Filters use sample data. Sign-in, sharing and access are simulated. No messages are sent.
        </div>
        <main
          id="main-content"
          className={`mx-auto max-w-[1440px] px-4 pb-[calc(192px+env(safe-area-inset-bottom))] pt-8 sm:px-8 lg:pb-16 ${screen === "matches" || screen === "review" ? "lg:px-6" : ""}`}
        >
          {unauthorized ? (
            <div className="rounded-2xl border border-structure p-8">
              <h1
                id="page-title"
                tabIndex={-1}
                className="font-display text-2xl font-semibold"
              >
                This view is unavailable
              </h1>
              <p className="mt-2 text-muted">
                Return to your assigned customer book.
              </p>
              <Button href={screenLink("customers")} className="mt-4">
                Open customers
              </Button>
            </div>
          ) : (
            <>
              {screen === "guide" && <WorkflowGuide introductions={introductions} demoCustomer={demoCustomer} />}
              {screen === "onboarding" && <CustomerOnboarding customer={demoCustomer} stage={demoStage} canInvite={role === "Admin"}
                onAdvance={() => {
                  if (demoStage === 0 && role !== "Admin") return;
                  setDemoStage((stage) => Math.min(stage + 1, 6));
                  setInvited(demoStage < 5);
                }} />}
              {["candidate", "family"].includes(screen) && (
                <ParticipantPreview
                  mode={screen} intro={intro} introductions={introductions}
                  side={params.get("side") === "b" ? "b" : "a"}
                  access={params.get("access") || "current"}
                  onAccess={(value) => changeParam("access", value)}
                  onOpen={(ref, side) => router.push(screenLink(screen, { intro: ref, side }))}
                  openModal={openModal}
                />
              )}
              {screen === "today" && (
                <Today {...sharedProps} invited={invited} />
              )}
              {screen === "customers" && (
                <Customers {...sharedProps} invited={invited} />
              )}
              {screen === "customer" && (
                <CustomerDetail {...sharedProps} customer={a} />
              )}
              {screen === "matches" && (
                <MatchWorkspace {...sharedProps} a={a} />
              )}
              {screen === "review" && (
                <PairReview {...sharedProps} a={a} b={b} />
              )}
              {screen === "introductions" && <Introductions {...sharedProps} />}
              {screen === "introduction" && (
                <IntroductionDetail
                  {...sharedProps}
                  intro={intro}
                  retryActivation={retryActivation}
                  markReviewed={() => {
                    updateIntro({ reviewed: true });
                    setToast("Response marked as reviewed.");
                  }}
                />
              )}
              {screen === "team" && <Team {...sharedProps} />}
              {screen === "settings" && <Settings {...sharedProps} />}
            </>
          )}
        </main>
      </div>
      {!['candidate', 'family'].includes(screen) && <nav
        aria-label="Mobile navigation"
        className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-5 border-t border-structure bg-app px-2 pb-[env(safe-area-inset-bottom)] shadow-float lg:hidden"
      >
        {navigation.map(({ key, label, icon }) => (
          <Link
            key={key}
            href={screenLink(key)}
            aria-label={label}
            aria-current={activeNav === key ? "page" : undefined}
            className={`flex min-h-16 flex-col items-center justify-center gap-1 rounded-lg text-[11px] font-medium ${activeNav === key ? "text-navy" : "text-muted hover:bg-structure/50"}`}
          >
            <Icon as={icon} />
            <span>{key === "introductions" ? <><span className="min-[360px]:hidden">Pairs</span><span className="hidden min-[360px]:inline">Introductions</span></> : label}</span>
            {activeNav === key && (
              <span className="h-1 w-4 rounded-full bg-navy" />
            )}
          </Link>
        ))}
      </nav>}
      <Toast message={toast} onDismiss={dismissToast} />
      <Modal
        open={Boolean(modal)}
        onOpenChange={(open) => {
          if (!open) setModal(null);
        }}
        returnFocusRef={openerRef}
        animate={modal?.animate}
        wide={modal?.type === "filters"}
        title={modalTitle(modal, a, b)}
        description={modalDescription(modal)}
      >
        {modal?.type === "controls" && (
          <div className="space-y-4">
            <p className="rounded-lg border border-structure p-4 text-sm leading-relaxed text-muted">
              This agency-specific sample workspace does not register or verify
              the business. Actions stay in this browser session. Matching is
              simulated; there are no live checks or outgoing messages.
            </p>
            <label className="grid gap-2">
              <span className="font-medium">View workspace as</span>
              <select
                name="previewRole"
                className={control}
                value={role}
                onChange={(event) => {
                  setRole(event.target.value);
                  router.push(screenLink("customers"));
                }}
              >
                <option>Admin</option>
                <option>Advisor</option>
                <option>Coordinator</option>
                <option>Viewer</option>
              </select>
            </label>
            <label className="grid gap-2">
              <span className="font-medium">Sample view state</span>
              <select
                name="previewState"
                className={control}
                value={sampleState}
                onChange={(event) => setSampleState(event.target.value)}
              >
                <option value="normal">Normal</option>
                <option value="loading">Loading profiles</option>
                <option value="empty">Empty customer book</option>
                <option value="error">Loading error</option>
                <option value="long">Long customer name</option>
              </select>
            </label>
            <label className="flex items-center gap-3 text-sm">
              <input type="checkbox" className="h-5 w-5 accent-navy"
                checked={simulateActivationFailure}
                onChange={(event) => setSimulateActivationFailure(event.target.checked)} />
              Simulate activation failure for the next Introduction
            </label>
            <p className="text-xs leading-relaxed text-muted">
              Advisor, Coordinator and Viewer show Maya’s assigned customers.
              These controls demonstrate UX differences, not production
              authorization.
            </p>
            <Button
              onClick={() => setModal(null)}
              variant="primary"
              className="w-full"
            >
              View workspace
            </Button>
          </div>
        )}
        {modal?.type === "reset" && <div className="space-y-4">
          <p className="leading-relaxed">Restart the local demo from the beginning? Sample Introductions, notes, decisions and Rahul’s simulated setup will return to their initial state. This does not change the live application.</p>
          <div className="grid gap-3 sm:grid-cols-2">
            <Button onClick={() => setModal(null)}>Keep reviewing</Button>
            <Button variant="primary" onClick={() => {
              setIntroductions(sampleIntroductions);
              setDemoStage(0);
              setInvited(false);
              setRole("Admin");
              setSampleState("normal");
              setSimulateActivationFailure(false);
              setCustomerQuery("");
              setMatchQuery("");
              setModal(null);
              setToast("Demo reset. Start with Rahul’s invitation.");
              router.push(screenLink("guide"));
            }}>Restart demo</Button>
          </div>
        </div>}
        {modal?.type === "filters" && <BrokerFilters params={params}
          locations={locationOptionsFor(visibleCustomers.filter((person) => person.readiness === "ready"))}
          onApply={applyFilters} />}
        {modal?.type === "create" && (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              {[a, b].map((customer) => (
                <div
                  key={customer.ref}
                  className="rounded-xl border border-structure p-4"
                >
                  <Portrait customer={customer} compact />
                  <p className="mt-2 break-words font-medium">
                    {customer.name}
                  </p>
                  <p className="mt-1 text-xs text-muted">
                    Published version {customer.version}
                  </p>
                </div>
              ))}
            </div>
            <ul className="space-y-2 text-sm leading-relaxed">
              <li className="flex gap-2">
                <Icon as={Check} />
                Both profiles are saved as they are at creation.
              </li>
              <li className="flex gap-2">
                <Icon as={Clock3} />
                Both candidates are notified when the Introduction is active. Each has 15 days to respond.
              </li>
              <li className="flex gap-2">
                <Icon as={LockKeyhole} />
                Each customer and their active, candidate-authorized Family
                Viewers can open the opposite Profile preview.
              </li>
            </ul>
            <div className="rounded-xl border border-structure p-4 text-sm leading-relaxed text-muted">
              If both confirm Interested, each receives the other’s Complete
              Profile, including contact details, for 30 days. Eligible
              Family viewing permission is fixed when both choose Interested. Your broker view
              remains Profile preview.
            </div>
            <label className="flex items-start gap-4 rounded-xl border border-structure p-4">
              <input
                type="checkbox"
                className="h-6 w-6 shrink-0 accent-navy"
                checked={pairReviewed}
                onChange={(event) => setPairReviewed(event.target.checked)}
              />
              <span className="text-sm leading-relaxed">
                I reviewed both customers’ preferences and any differences
                before introducing this pair.
              </span>
            </label>
            <Button
              variant="primary"
              disabled={!pairReviewed}
              onClick={createIntroduction}
              className="w-full"
            >
              Create Introduction
              <Icon as={HeartHandshake} />
            </Button>
          </div>
        )}
        {modal?.type === "share" && (
          <div className="space-y-4">
            <section aria-label="WhatsApp link preview" className="overflow-hidden rounded-xl border border-structure">
              <div className="bg-sage/30 p-4">
                <p className="font-display font-semibold">{demoAgency.name}</p>
                <p className="mt-1 text-sm">Private marriage introduction</p>
                <p className="mt-1 text-xs text-muted">Sign in to review the profile</p>
              </div>
              <div className="p-4 text-sm leading-relaxed">
                <p>A new marriage introduction is ready for your family. Open the private VivIntro link to review the profile.</p>
                <code className="mt-4 block break-all text-xs leading-relaxed text-muted">
                  https://vivintro.example.invalid/introductions/{intro.ref}
                </code>
              </div>
            </section>
            <p className="text-sm font-medium">Choose the family group in WhatsApp and tap Send.</p>
            <div className="rounded-xl bg-sand/30 p-4 text-sm">
              <p className="font-medium">
                {intro.shareStates?.[modal.side]?.state === "confirmed"
                  ? "Broker confirmed as shared"
                  : intro.shareStates?.[modal.side]?.state === "initiated"
                    ? "Share initiated"
                    : "Not shared with this side"}
              </p>
              <p className="mt-1 leading-relaxed text-muted">
                This demo simulates opening WhatsApp. Confirm sharing after you send the message.
              </p>
            </div>
            {shareError && (
              <p
                role="alert"
                className="rounded-lg border border-rose bg-rose/30 p-4"
              >
                Copy did not work. Select and copy the example URL above, or try
                again.
              </p>
            )}
            <div className="grid gap-2 sm:grid-cols-2">
              <Button
                variant="primary"
                onClick={() => recordShare(modal.side, "initiated")}
              >
                <Icon as={Send} />
                Share on WhatsApp
              </Button>
              <Button onClick={() => copyExample(modal.side)}>
                <Icon as={Copy} />
                Copy secure link
              </Button>
            </div>
            {intro.shareStates?.[modal.side]?.state === "initiated" && (
              <Button
                onClick={() => recordShare(modal.side, "confirmed")}
                className="w-full"
              >
                I shared with this family
              </Button>
            )}
          </div>
        )}
        {modal?.type === "familyProposal" && (
          <form
            className="space-y-4"
            onSubmit={(event) => {
              event.preventDefault();
              const data = new FormData(event.currentTarget);
              const proposal = {
                name: String(data.get("name") || "").trim(),
                relationship: String(data.get("relationship") || "").trim(),
                status: "proposed",
              };
              if (!proposal.name || !proposal.relationship) return;
              setModal(null);
              setToast("Proposal received. The candidate manages authorization in VivIntro.");
            }}
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="grid gap-2 sm:col-span-2">
                <span className="font-medium">Family member name</span>
                <input name="name" required maxLength={80} className={control} />
              </label>
              <label className="grid gap-2">
                <span className="font-medium">Relationship</span>
                <select name="relationship" required className={control}>
                  <option value="">Choose</option>
                  <option>Mother</option>
                  <option>Father</option>
                  <option>Sibling</option>
                  <option>Guardian</option>
                  <option>Other family member</option>
                </select>
              </label>
              <label className="grid gap-2">
                <span className="font-medium">Google email</span>
                <input name="email" type="email" required className={control} />
              </label>
            </div>
            <p className="rounded-xl bg-sage/20 p-4 text-sm leading-relaxed">
              This creates a proposal only. It grants no access. The candidate
              must approve it, and the family member must continue with the
              exact invited Google account.
            </p>
            <Button type="submit" variant="primary" className="w-full">
              Propose family viewer
            </Button>
          </form>
        )}
        {modal?.type === "familyUpdate" && (
          <form
            className="space-y-4"
            onSubmit={(event) => {
              event.preventDefault();
              if (!["shared", "declined"].includes(intro.state) || intro.responseOpen === false) return;
              const data = new FormData(event.currentTarget);
              const update = {
                status: String(data.get("status")),
                source: String(data.get("source") || "Family"),
                channel: String(data.get("channel")),
                comment: String(data.get("comment") || "").trim(),
                at: "Just now",
              };
              updateIntro({
                familyUpdates: {
                  ...intro.familyUpdates,
                  [modal.side]: update,
                },
                familyNotes: [
                  ...familyNotesFor(intro),
                  { ...update, side: modal.side },
                ],
              });
              setModal(null);
              setToast("Family update recorded separately from the candidate decision.");
            }}
          >
            <label className="grid gap-2">
              <span className="font-medium">What did the family report?</span>
              <select name="status" className={control} required>
                <option value="family-interested">Appears interested</option>
                <option value="family-declined">Declined verbally</option>
                <option value="needs-time">Needs more time</option>
                <option value="callback">Requested a callback</option>
                <option value="no-response">No response yet</option>
              </select>
            </label>
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="grid gap-2">
                <span className="font-medium">Reported by</span>
                <input name="source" maxLength={40} className={control} placeholder="Mother" />
              </label>
              <label className="grid gap-2">
                <span className="font-medium">Conversation</span>
                <select name="channel" className={control} required>
                  <option>WhatsApp</option>
                  <option>Phone call</option>
                  <option>In person</option>
                </select>
              </label>
            </div>
            <label className="grid gap-2">
              <span className="font-medium">Private broker note (optional)</span>
              <textarea name="comment" maxLength={500} rows={3} className={control} />
            </label>
            <p className="rounded-xl border border-sand bg-sand/20 p-4 text-sm leading-relaxed">
              This saves conversation context only. Use Record decision when
              the candidate or a parent they authorized gives a final response.
            </p>
            <Button type="submit" variant="primary" className="w-full">
              Record family update
            </Button>
          </form>
        )}
        {modal?.type === "revoke" && (
          <div className="space-y-4">
            <p className="rounded-xl border border-rose bg-rose/20 p-4 text-sm leading-relaxed">
              This stops both customers’ access immediately. A revoked link
              cannot become active again. Existing responses remain in the
              history.
            </p>
            <Button
              variant="rose"
              className="w-full"
              onClick={() => {
                updateIntro({ state: "revoked", completeUntil: null });
                setModal(null);
                setToast("Introduction revoked in this preview.");
              }}
            >
              End this Introduction
            </Button>
          </div>
        )}
        {modal?.type === "response" && (
          <div className="space-y-4">
            <div className="rounded-xl border border-sand bg-sand/20 p-4 text-sm leading-relaxed">
              <p className="font-medium">Candidate preview</p>
              <p className="mt-1 text-muted">
                This represents the candidate’s own signed-in response. Brokers
                use the separate Record decision form for an off-app response.
              </p>
            </div>
            <Badge state="neutral">
              Simulating {customerByRef(intro[modal.side]).name}’s signed-in view
            </Badge>
            <p className="text-sm leading-relaxed">
              {demoAgency.name} introduced you to{" "}
              {customerByRef(intro[modal.side === "a" ? "b" : "a"]).name}. You
              choose independently. Your response cannot be changed after
              submission.
            </p>
            <label className="grid gap-2 font-medium">Comment for your broker (optional)
              <textarea aria-label="Comment for your broker (optional)" className={`${control} min-h-24 w-full py-3`} maxLength={500} value={responseComment} onChange={(event) => setResponseComment(event.target.value)} />
              <span className="text-xs font-normal text-muted">Only you and the broker’s authorized team see this comment.</span>
            </label>
            <label className="flex items-start gap-4 rounded-xl border border-structure p-4">
              <input
                type="checkbox"
                checked={consent}
                onChange={(event) => setConsent(event.target.checked)}
                className="mt-1 h-6 w-6 shrink-0 accent-navy"
              />
              <span className="text-sm leading-relaxed">
                I agree that if we both choose Interested, my Full profile,
                including contact details, will be available for 30 days to the
                other candidate and their eligible Family Viewers. I will receive
                the same access to their profile. The other candidate currently has {customerByRef(
                  intro[modal.side === "a" ? "b" : "a"],
                ).familyViewers.filter((viewer) => viewer.status === "active").length} authorized family viewer(s), with a maximum of three. Their eligible viewers are fixed when both choose Interested. There is no later contact-approval step.
              </span>
            </label>
            <div className="grid grid-cols-2 gap-4">
              <Button
                variant="rose"
                onClick={() => respond(modal.side, "declined", null, responseComment)}
              >
                Not interested
              </Button>
              <Button
                variant="primary"
                disabled={!consent}
                onClick={() => respond(modal.side, "interested", null, responseComment)}
              >
                Interested
                <Icon as={ArrowRight} />
              </Button>
            </div>
          </div>
        )}
        {modal?.type === "recordResponse" && (
          <RecordResponse
            candidate={customerByRef(intro[modal.side])}
            opposite={customerByRef(intro[modal.side === "a" ? "b" : "a"])}
            onRecord={(response, record) => {
              if (!canCreate(role)) return;
              respond(modal.side, response, { ...record, attested: true });
            }}
          />
        )}
        {modal?.type === "info" && (
          <div className="space-y-4">
            <p className="rounded-xl border border-structure p-4 text-sm leading-relaxed">
              {modal.message}
            </p>
            <Button
              variant="primary"
              className="w-full"
              onClick={() => setModal(null)}
            >
              Understood
            </Button>
          </div>
        )}
      </Modal>
    </div>
  );
}

function modalTitle(modal, a, b) {
  if (!modal) return "Workspace dialog";
  return {
    controls: "Review the prototype",
    reset: "Reset this demo?",
    filters: "Find profiles",
    create: `Introduce ${a.name.split(" ")[0]} and ${b.name.split(" ")[0]}`,
    share: modal.title || "Share with customer",
    familyProposal: "Propose a family viewer",
    familyUpdate: modal.title || "Record a family update",
    revoke: "Revoke access?",
    response: "Your decision",
    recordResponse: "Record a decision",
    info: modal.title || "About this action",
  }[modal.type];
}
function modalDescription(modal) {
  return (
    {
      controls: "Choose a role or an exception state to explore.",
      reset: "Only local sample state is cleared.",
      filters: "Choose any of the six filters. All are optional.",
      create: "One pair. Two independent customer decisions.",
      share: "Review the message for this family.",
      familyProposal: "The candidate remains in control of who receives access.",
      familyUpdate: "A family conversation is not the candidate’s final response.",
      revoke: "This affects both participants immediately.",
      response: "Preview of the customer’s VivIntro response screen.",
      recordResponse: "A final response from the candidate or a parent they authorized.",
      info: "A little context before your next step.",
    }[modal?.type] || ""
  );
}
