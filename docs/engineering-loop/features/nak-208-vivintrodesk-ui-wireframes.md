# NAK-208 VivIntroDesk UI system and wireframes

Status: six broker filters and simple wording implemented locally, 29 November 2026.
No production integration, database change, live delivery or real matchmaking.

## 2 December Introduction workflow slice

See the [Introduction workflow wireframe](../../../design/brokerdesk/vivintrodesk-introduction-workflow-wireframe.md)
for implemented demo behavior, evaluations, and the transition into the product
UI and database work. The activation and notice states use local sample data.

## Six-filter demo revision, 29 November

Standard risk, compact continuation under the existing prototype boundary.
User confirmed Rashi, prohibited all broker gotra filtering/creation decisions,
and specified Arya Vysya customers for this company. Reuse current components,
exact consent clocks and private read-only previews; preserve B2C.

- `lib/broker-filters.mjs` owns the six local filter definitions, exact height
  conversion, allowed-value/range validation, AND evaluation and readable chips.
- `BrokerFilters` owns unsubmitted choices. Show profiles applies them atomically;
  Escape/cancel preserves previous choices. Height is one group with optional
  minimum/maximum. Location options come only from the visible ready sample book.
- Gotra is never read by `pairAssessment` or `matchesBrokerFilters`. There is no
  gotra filter, score, warning, normalized identity or missing-gotra gate. It is
  plain profile information; customers decide Interested/Not interested.
- Fictional fixtures now represent this company's Arya Vysya book. The real
  Rahul public fields/photo stay intact; no real astrology answers are invented.
  Company scope is checked with assignment/readiness/active-pair checks in the
  local model. This is not a shared B2C restriction or a production tenant policy.
- Short labels include Profile preview, Full profile, Permission to share,
  Find profiles, Waiting for reply, Both interested and Access ended. Longer
  implementation explanations are collapsed under About this demo.
- The direct customer response includes Comment for your broker (optional),
  bounded to 500 characters, displayed only in that customer's view and the
  authorized broker preview. Family/opposite previews do not show it. This local
  audience demonstration does not alter production response projections.

Validation on current source:

- Prototype production build and focused lint (zero warnings, explicit no-undef)
  passed. Only standalone `/` and `/_not-found` routes generated.
- 15 Node tests passed: all six groups, exact height bounds, qualified locations,
  category/blank handling, AND evaluation, same/missing gotra readiness, company
  membership, duplicates and preserving unknown Rahul astrology.
- Updated browser workflow passed against the compiled loopback server: six
  combined filters, empty/clear/cancel, invalid ranges, same-gotra creation and
  customer decline/comment privacy; existing readiness, separate sharing,
  parent-recorded mutual access, read-only family/closed views and reset.
  33 screen/viewport checks, no page errors and zero external requests.
- An implicit select-label defect found by the browser check was corrected with
  explicit accessible labels. The response-card assertion was scoped to the
  Customer decisions group after shared/waiting states gained the same label.
- Optional first screenshot capture failed with the default GPU process. Software
  rendering (`--disable-gpu`) captured current desktop/mobile images and the full
  browser suite passed with screenshots enabled. No check was skipped to pass.
- Inspected the desktop guide and 390 px filter dialog; current screenshots are
  in the local 29 November visualization directory.
- Fresh-context read-only review (default inherited model) checked 320×568 actual filtering/scroll/apply, malformed URL recovery,
  cancel, same/missing gotra creation, private comment audiences, reversed
  duplicates, assigned-role denial, draft and forwarded views. No production
  review or cross-model assurance is claimed; reviewer made no file writes.
- BF-R1 (medium, introduced): feet/inches multiplication drift could exclude an
  exact equal-bound height. Added an all-37-choice regression and observed it
  fail before correction. Integer-hundredths conversion resolved it; all 15
  tests passed. Focused independent correction review verified all choices
  against a separate decimal oracle, including one-sided boundaries and 0.01 cm
  outside each bound. No remaining material in-scope finding. Reviewed helper
  SHA-256: `AB34EE6E1E59F6511A85F196B1BADA8092D880D56FBE9562D3B3ADAAF18A6766`.
- Rebuilt and reran lint, the compiled browser workflow with screenshots and
  15 Node tests on the corrected source; passed. The corrected browser run
  retained all 33 viewport checks, no page errors and no external requests.
- `graphify update .` completed its API-free AST pass, reporting no topology
  changes; this is not semantic coverage of every new standalone file.
- The protected production/B2C diff digest matches the pre-task digest for src,
  supabase, root scripts/workflows and root package/lockfiles. Existing NAK-207
  work remains untouched. Document target/fence/whitespace checks passed.

Previous 28 November gotra-blocking results below are historical. The current
filter contract supersedes those expectations. No full application/database
suite or production deployment is claimed for this standalone prototype.

## Broker demo completion, 28 November

Standard risk, compact continuation. User authorized completing the standalone
demo with Rahul's public profile and fictional customers while preserving B2C.
Keep the existing owned components, light navy/sage semantic palette and
responsive layout; design variance 3, motion 2, density 4. Preserve-mode workflow
demo, not a marketing redesign or component-system migration.

Scope and responsibility:

- `lib/demo-config.js` owns agency display context, fixed 28 November clock,
  15-day response / 30-day Complete example dates and sample case links.
- Branding is consistent across shell, invitation, participant view, settings,
  share preview and metadata. The local demo has one fictional workspace.
- `sample-data.js` adds three fictional Arya Vysya customers and synthetic
  `DEMO_*` gotra identities. The shared local pair check demonstrates confirmed
  different, confirmed same/alias and unconfirmed outcomes. Creation and pair
  review use that same demo check. These are not a reviewed real catalog.
- Rahul's facts/photo remain the previously authorized public reference.
  His mandate, liveness and gotra confirmation are explicitly simulated. No
  numeric Must have preferences are inferred from his narrative.
- Every screen displays a simulation notice. Match discovery/review distinguish
  temporary filters and fixed gotra cases from unimplemented reciprocal Must
  have evaluation, ranking and production normalization.
- Family preview selects a side with a sample active viewer if available;
  this is a preview convenience, never an access grant. Existing read-only,
  frozen audience, expiry, pause and denial examples remain.

| Possible wrong result | Evaluation |
| --- | --- |
| Same/unconfirmed applicable gotra enables creation | Browser visits both sample cases and asserts disabled create controls; different confirmed case creates |
| Public profile appears to prove verification/mandate | Explicit global/onboarding/matching simulation copy; no live imports or external requests |
| Only a prepared legacy pair works | Full Rahul setup → Sravani pair → separate sharing → two authorized-parent decisions → candidate/family Complete placeholders |
| One side looks delivered or unlocks early | Existing separate-side and first/second decision assertions retained |
| Long agency name/case controls break mobile | 30 screen/viewport checks and screenshot inspection |
| Reset corrupts readiness | Cancel/preserve and restart/onboarding assertions retained |

Validation on 28 November:

- Standalone `npm run build`: passed with Next.js 16.3.8; only `/` and
  `/_not-found` generated. Server runs on loopback port 3100.
- Focused ESLint with zero warnings and `no-undef`: passed for prototype source,
  fixtures, scripts and configuration.
- Updated `scripts/check-workflows.mjs`: passed existing and agency-specific
  journeys, 30 responsive checks, dialog focus/Escape, no page errors and zero
  external requests. Fictional UI evidence, not production authorization.
- Inspected desktop agency guide and 390 px Rahul/Sravani pair screenshots;
  desktop mutual workspace also captured in the local visualization directory.
  Contact placeholders remain; no actual customer contacts are included.
- Fresh-context read-only review (inherited default model): no material in-scope findings. Independently exercised 320 px
  onboarding, reversed same/unconfirmed/different gotra pairs, reversed duplicate
  denial, Viewer/unassigned denial, actual mobile create, reset/reload and
  dialog focus; no page errors/external requests. Read-only was instruction-level
  in the shared worktree; reviewer reported no file writes. No cross-model
  assurance is claimed. README agency/clock cleanup was completed by the parent.
- Production/B2C tracked diff digest matched the pre-task digest exactly for
  `src`, `supabase`, root scripts/workflows and root package/lockfiles. Existing
  NAK-207 work is preserved. No new runtime application or database edits.
- `graphify update .` completed its API-free AST pass and reported no topology
  changes. No semantic graph rebuild or external model call was requested.

The [broker POC brief](../../vivintrodesk-broker-poc-brief.md) contains the
presenter script and feedback checklist. Keep NAK-207, the production matcher
and live-pilot gates separate. No full production suite, provider integration,
database replay or deployment is claimed for this isolated prototype change.

## Single-broker demo increment, 17 November

The owner froze a one-broker guided demo and authorized reusing the public
Rahul profile. The revised [demo plan](../../vivintrodesk-one-week-broker-demo-plan.md)
removes the proposed two-agency demo addition. Broker-to-broker communication
is outside scope. The live application's isolation contract is unchanged.

Standard risk, compact documentation. Reuse the existing standalone prototype
and controls. `CustomerOnboarding` owns presentation, while `Workspace` owns
the bounded stage, derived Rahul readiness, navigation and reset. The public
fixture is a permitted content reference, not a live portfolio copy or a
provider result. No real authentication, email, verification or publish command
runs. No runtime application or database implementation changes in this slice.

Acceptance: mandate acceptance is explicit; publication is the final readiness
gate; leaving and resuming the walkthrough preserves progress; Rahul can then
be selected in the existing pair flow; reset clears simulated decisions,
invitations, search/role settings and setup; cancel preserves state. The
portrait is a local authorized asset, and no signed storage URL is committed.
Public fields do not establish numeric preferences or horoscope compatibility.

Validation on the final source:

- Prototype `npm run build` passed with its locked Next.js 16.3.8, generating
  only the standalone `/` and `/_not-found` routes.
- Focused ESLint across app/components/lib/scripts/config passed with zero
  warnings. Removed unused props after routing the former invitation dialog
  actions into the single onboarding storyboard.
- `node design/prototypes/nak-200-stage-b/scripts/check-workflows.mjs` passed
  against the final compiled server. Covers mandate consent, pre-publication
  denial, resume, published Rahul pair creation, reset/cancel and the prior
  Introduction regression journey, with 21 responsive screen/viewport checks.
- Fresh-context, read-only review found no material issues. The reviewer
  independently ran the expanded workflow test and an additional mobile case
  for Rahul as the second candidate at every setup stage, role/state reset and
  cancel. No external browser requests were observed. The one stale invitation
  banner was corrected to neutral wording and reviewed; the parent rebuilt and
  reran the final workflow after that copy correction.
- Reviewed desktop onboarding and mobile profile-review screenshots. Mobile
  progress is compact; desktop retains the full step list.
- Source scan found no signed storage URLs/provider tokens in the demo files.
  `graphify update .` completed without LLM/API use. No database checks were
  rerun because no runtime/schema change belongs to this increment.

The review snapshot is
`D:/Nakshatra-validation/nak208-single-broker-final-copy.json`. Review used the
default inherited model in a fresh context, not a claimed cross-model review.
Production authorization, delivery, physical devices and assistive technology
were outside scope. Existing NAK-207 pending changes were preserved; the only
`src/` difference remains its earlier generated-type entry.

The matching-method recommendation is documented in the demo plan; no automatic
ranking or new database matcher has been implemented. Next: review the one-broker
demo, then agree structured matching criteria and strict/flexible semantics
before an actual bounded server query is designed.

## November 14 workflow baseline

The merged October prototype is being refreshed against the current NAK-205/206
contract. This is a Standard-risk, compact update to a standalone fictional UI.
No production page, API, database, authentication or B2C component is changed.
Existing NAK-207 work in this checkout is preserved separately.

Design basis: reuse the existing owned controls, Radix dialog behavior, palette,
responsive shell and local state. Add no component system or dependency. Keep
the off-app decision form in `components/record-response.jsx`, and review-only
guide/participant scenarios in `components/workflow-preview.jsx`. The existing
`workspace.jsx` owns fictional state transitions for every preview.

Current acceptance criteria:

- six-step guide provides a clear starting point and direct preview links;
- existing invite, readiness, eligible pair review and separate sharing remain usable;
- brokers record an immutable decision from candidate/authorized parent with
  source, channel, private comment and explicit disclosure attestation;
- informal family notes never submit a response;
- candidate and read-only family previews share the same fictional Introduction;
- mutual interest opens the pinned Complete view for 30 days and freezes counts;
- response deadline passing does not close a valid Complete window;
- expired, revoked, removed, late-added and paused/renewed access fails closed;
- unrelated/signed-out views show no participant identity or portfolio;
- brokers see only permitted family aggregates and generic proposal acknowledgements;
- desktop, 390 px, 320 px and keyboard dialog checks pass;
- prototype build, focused lint and production/B2C path-scope checks pass.

### November validation and review

- Passed `npm run build` from `design/prototypes/nak-200-stage-b` with its
  locked Next.js 16.3.8. Only standalone `/` and `/_not-found` were generated.
- Passed focused ESLint with zero warnings and explicit `no-undef` across
  prototype app, components, fixtures, scripts and configuration. Exact command
  is in the prototype README.
- Passed `node design/prototypes/nak-200-stage-b/scripts/check-workflows.mjs`
  against the compiled loopback server. Covers draft creation/disclosure gates,
  separate sharing, two retained private notes, source/channel/consent,
  immutable decisions, broker/broker and candidate/existing mutual transitions,
  family read-only access, separate clocks, closed access and neutral forwarding.
- Passed 18 screen/viewport combinations (six screens at 1440, 390 and 320 px),
  no horizontal overflow or page errors, and dialog Escape/focus return.
- Inspected desktop guide, mobile family Complete view and the mobile recording
  dialog visually. Screenshots are local review evidence under
  `D:/Nakshatra-validation/nak208-*.png`, not production screenshots.
- Fresh-context read-only review of the scoped source completed in three rounds,
  using the default inherited model. No cross-model assurance is claimed.
  The final corrected source had no remaining material findings. Reviewer
  independently exercised the earlier extended browser check; the parent ran
  the final strengthened script after correction.

Review resolutions, all confirmed introduced and resolved:

| ID | Finding | Correction and evidence |
| --- | --- | --- |
| WF-R1 | Unshared drafts enabled decisions, profile reads and later appeared in a participant list | Decisions require shared state; draft details are neutral and participant lists exclude drafts. Browser checks cover both denied detail sessions and a draft retained in local state while opening another family Introduction. |
| WF-R2 | Saved informal note text could not be reviewed | Private summaries and append-only broker history render notes. Two-note browser case proves the previous comment remains after another entry. |
| WF-R3 | Candidate expiry cited absent family eligibility | Family denial explanations are scoped to family mode. Candidate expiry with zero family viewers is checked explicitly. |

Scope verification: wireframe additions live only under `design/` and the linked
documentation. No B2C/runtime route, dependency manifest or database object was
changed by this increment. Existing NAK-207 changes remain pending independently.
No production database job or full application regression suite was rerun for
this standalone prototype. Real identity, server authorization, multi-agency
isolation, delivery, physical devices and accessibility assistive technology
remain outside this fictional review evidence.

Next: product review of the six-step journey, then approved B2B screen
translation onto the existing authenticated services. Keep the NAK-207
operational/pilot gates separate. Earlier October results below are historical
evidence and do not cover this refresh.

## October baseline (historical)

## Problem

VivIntroDesk has working BrokerDesk surfaces and earlier prototypes, but the
older wireframes predate the approved family-assisted contract and use one
global Introduction sharing action. Installing complete UI kits would also
risk conflicting components and a disconnected B2B visual language.

## Goal

Produce one owned, responsive VivIntroDesk UI contract and clickable prototype
that makes the core broker workflow understandable without changing production
behavior.

## Contract

- Use the existing Next.js, React, Tailwind and Lucide stack.
- Use Radix only for selected accessible interaction behavior.
- Treat Astro themes as page-composition references, not source packages.
- Keep personal B2C production routes and components unchanged.
- Model A-side and B-side sharing independently.
- Show family proposals as non-authorizing setup records.
- Keep family reports distinct from candidate responses.
- Preserve 15-day response and 30-day Complete clocks.
- Show no Protected Contact, financial data, raw email, phone or cross-agency
  activity in broker frames.

The detailed contract is
[`design/brokerdesk/nak-208-vivintrodesk-ui-contract.md`](../../../design/brokerdesk/nak-208-vivintrodesk-ui-contract.md).

## Scope

- preserve the Stage A and Stage B design evidence;
- move active wireframe ownership from the conflicting NAK-200 branch name to
  `feat/nak-208-vivintrodesk-ui-wireframes`;
- update the clickable prototype to current family and sharing rules;
- document the internal component system and page reference policy;
- validate build, keyboard-critical interactions and key desktop/mobile paths.

## Non-goals

- production route replacement;
- database, RPC, RLS or API changes;
- real authentication or provider integration;
- sending email or WhatsApp messages;
- implementing an unapproved matching policy;
- personal B2C UI changes; or
- deploying or publishing the prototype.

## Expected files

- `design/brokerdesk/nak-208-vivintrodesk-ui-contract.md`
- `design/prototypes/nak-200-stage-b/`
- `design/brokerdesk/evidence/nak-208/`
- `docs/vivintrodesk-mvp-contract.md`
- `docs/vivintrodesk-document-map.md`
- `docs/engineering-loop/PROJECT.md`

## Acceptance criteria

- [x] prototype is clearly labeled NAK-208 and fictional;
- [x] one component and token system is used;
- [x] customer details show candidate-controlled family setup status;
- [x] broker can exercise separate share actions for both sides;
- [x] family updates do not mutate candidate responses;
- [x] Interested copy states current opposite viewer count and freeze behavior;
- [x] mutual interest records frozen counts and 30-day access;
- [x] build and applicable static checks pass;
- [x] core path is verified at desktop, 390 px and 320 px; and
- [x] no production or B2C source files are changed.

## Progress

- Existing Stage A/B prototype and evidence recovered from the isolated
  worktree and synchronized to `origin/main` at `d88f14e`.
- Working branch renamed to `feat/nak-208-vivintrodesk-ui-wireframes` so NAK-200
  remains reserved for the V3 consent/RBAC foundation.
- UI reference policy and owned component contract documented.
- Family roster summaries, side-specific sharing, family reports and
  viewer-aware Interested confirmation added to the fictional prototype.
- The authoritative MVP contract and document map now state the bounded
  candidate-authorized Family Viewer model; the previous blanket deferral is
  removed.
- Independent review corrections make candidate response controls explicit
  prototype-only simulations, remove invented astrology blockers and retire
  the remaining global-activation wording.

## October validation (historical)

- `npm run build`: passed with Next.js 16.3.8; `/` and `/_not-found`
  prerendered successfully.
- ESLint over the prototype `app`, `components` and `lib`: passed with zero
  warnings.
- Browser walkthrough: passed for separate A/B sharing, explicit
  broker-confirmed sharing, candidate disclosure consent, mutual interest,
  frozen family-viewer counts and the 30-day Complete-access state.
- Candidate-response simulation check: passed; both the workspace and dialog
  state that the controls are fictional and must not become broker actions.
- Pair-policy check: passed; readiness and duplicate-pair rules may block,
  while horoscope differences are presented only as advisory facts.
- Family proposal walkthrough: passed; a proposal remains labelled
  `Candidate approval needed` and does not become active access.
- Responsive checks at 1440 px, 390 px and 320 px: no horizontal page
  overflow or page errors.
- Dialog keyboard check at 390 px and 320 px: Escape closes the dialog and
  focus returns to the triggering action.
- Failed-resource check on the customer route: no HTTP responses at 400 or
  above.
- Evidence:
  `design/brokerdesk/evidence/nak-208/customer-family-desktop.png` and
  `design/brokerdesk/evidence/nak-208/introduction-mobile.png`.

## October review handoff (historical)

This is a workflow and visual contract, not authorization implementation. The
prototype may be approved for production translation only after reviewers can
explain the difference between:

1. broker-proposed and candidate-approved Family Viewers;
2. an informal family note and an authoritative candidate/authorized-parent decision;
3. opening a WhatsApp share sheet and confirming that one side was actually
   sent the Introduction; and
4. the 15-day response window and the separate 30-day Complete-access window.

Residual gaps are intentional for a wireframe: there is no real candidate
session, second-workspace isolation fixture, server authorization, RLS,
notification delivery, expiry worker or frozen-viewer enforcement. Physical
mobile devices, WhatsApp handoff, full screen-reader use, high zoom and
reduced-motion behavior remain production validation work.
