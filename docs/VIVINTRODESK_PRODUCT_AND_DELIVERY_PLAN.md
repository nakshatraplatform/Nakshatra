# VivIntroDesk: shared product vision, scope and delivery plan

Prepared 28 November 2026 for the product owner and the collaborator who built
B2C. Purpose: agree B2B scope and divide user stories together. No development
assignments are made here. This planning document does not itself authorize
new features, merges or deployments; existing user authorizations remain intact.

29 November update: the owner approved the
[broker-facing vocabulary](../design/brokerdesk/nak-208-vivintrodesk-ui-contract.md#approved-broker-facing-vocabulary-29-november).
This is a display-language decision. Production copy, permissions, repository
separation were not changed by that wording approval. A later owner instruction
on 29 November supersedes the earlier matching scope: default gotra restrictions
are removed; current discovery uses six broker filters. The fictional demo book uses Arya Vysya sample records. See the current filter
contract before using older matching records. Classification changes below
reflect this scope reduction, not newly implemented runtime features.

## 1. Read this first

VivIntro is the customer-owned matrimonial portfolio and personal sharing
product. **VivIntroDesk is the professional workflow around those same portfolios.**
The central object is an **Introduction between two eligible customers**.
The broker brings judgement, conversations and family relationships; the
system keeps consent, profile versions, sharing, responses and follow-ups coherent.

The guided demo uses a fictional workspace called **VivIntro Matchmaking Centre**.

First broker value: “Know who is ready, whom you introduced, what each family
said and what you need to do next—while continuing your usual calls and WhatsApp.”
It is not a general CRM, public matchmaking marketplace or broker network.

Two independent workstreams:

- **Demo readiness:** prepare a single-agency sample-data walkthrough to
  obtain broker feedback. See the [POC brief](./vivintrodesk-broker-poc-brief.md).
- **Product delivery:** finish approved gaps, integrate the production B2B
  experience and meet live-pilot gates. A successful demo does not establish
  production readiness. This document focuses on that complete product scope.

### Business model to explain to the collaborator

The agency is the intended paying customer: it pays for managing its customer
book, team and Introduction workflow reliably. Active-customer capacity, team
seats and Introduction volume are pricing hypotheses to validate with brokers;
no exact launch price or limit is fixed here.

Customers create the portfolio needed for the broker service and receive/respond
to broker-sponsored Introductions without a separate consumer charge. Consent,
decline, block/report and ending a mandate must never become payment gates.
Personal VivIntro remains usable outside the broker relationship. Consumer
subscriptions, new usage limits and payment implementation are deferred.

The agency keeps its own packages and selling practices. Recording a package
name or renewal date does not let the platform interpret its benefits or turn
a paid broker contract into permission to disclose customer data. Customer-owned
portfolios, reliable disclosure history and broker adoption strengthen the
shared VivIntro product; duplicate profile stores would undermine that value.

## 2. Verified source baseline and limits

Fetched configured remote `origin` for `nakshatraplatform/Nakshatra` on
28 November. Latest `origin/main` was:

`7e31f496dd601854be55c73336d21a6b26676670` — PR #147 merge, 9 November 2026.

The inspection used `git show origin/main:<path>`, repository inventories,
current contracts and targeted source/SQL reads. It did not merge into the
dirty checkout, run today's complete test suite or query production. This is
a scoped feature/foundation gap assessment, not a repository-wide security audit.

Current chat checkout: `security/nak-207-brokerdesk-pilot-hardening` in the
existing isolated worktree. It contains uncommitted/untracked work. Other B2C
work exists in the primary checkout and must be reconciled independently.
Do not assume a local document or prototype is available to a friend who
clones `main`.

### Actual delivery status

| Area | Verified main state | What is still separate |
| --- | --- | --- |
| Broker workspace/business onboarding | Present, with business/representative/practice stages and verification states | Actual agency approval and configured provider evidence before live use |
| Team roles and assignments | Present: owner/admin/advisor/coordinator/viewer foundations, invitations, MFA/reauth and access commands | Decide the business's actual role assignments; improve UX only where needed |
| Customer invitations and mandates | Present, reusing canonical candidate/portfolio ownership and customer consent controls | Observe real onboarding friction with the first broker |
| Broker Standard projection and versions | Present; pinned disclosure and controlled media | Preserve it when translating new UI; do not create editable broker copies |
| Bilateral Introduction and separate sharing | Present, including scoped action workspace, per-side sharing/reminders and active-pair protection | Richer production selection/pair-review UI from the approved prototype |
| Responses/private reports | Present through NAK-205, including scoped offline candidate/authorized-parent responses | Usability refinement; never duplicate decision logic |
| Candidate/family viewing | Present through NAK-206: roster, read-only family dashboard, frozen grants and pause closure | New demo screens are simulations, not a replacement production implementation |
| Notifications and maintenance | Provider-neutral outbox and broker workflow exist on main | Local NAK-207 retention/diagnostics slice plus fresh operational validation |
| Broker profile filters | Eligibility resolver and structured form facts exist | Bounded filtering by gender, height, location, education, Rashi and Nakshatra is planned. No default gotra blocker or reciprocal Must have engine in this release |
| November demo refresh | Original NAK-208 baseline is on main | Local 29 November demo implements six broker filters, removes all gotra decisions, uses simple wording and demonstrates customer comments. Production integration remains pending |
| Product/filter/POC documents | Some older documents exist on main | Current broker-filter contract, agency brief and this handoff remain local; the former matching field proposal and 77 examples are explicitly historical |

“Present” means code/contracts were observed, not that every production setting
or every acceptance case was reverified today. Existing business verification
types, payment tables or entitlement foundations do not prove a complete new
workflow is enabled or ready.

## 3. Product rules to preserve

1. A customer owns one canonical VivIntro portfolio. Broker relationships
   reference it; brokers cannot edit/publish it as their own copy.
2. Both Introduction participants have completed/published portfolios, current
   liveness readiness and active mandates in the same agency. Choosing one
   person offers other eligible people in that agency, not outside discovery.
3. One active unordered pair per agency prevents duplicate/reversed sends.
   Other agencies' existence, decisions and activity are never revealed to a broker.
4. Broker Standard excludes Protected Contact, financial/private package data
   and restricted identifiers. Brokers remain limited to this view even after success.
5. Both profile versions are pinned. A later edit is an agency-visible update
   to review, not a silent replacement inside an old Introduction.
6. Response window: 15 days. No response/expiry is not rejection. Interested
   on both sides with disclosure consent starts 30-day Complete and Protected
   Contact access; no second contact-approval step.
7. A candidate may respond directly. A scoped broker can record a decision
   from the candidate or a parent the candidate authorized, with source,
   channel and attestation. No repeat in-app confirmation is needed.
8. Informal family feedback is a private report, not a final decision.
   Final decisions are immutable; history/audit and idempotency are essential.
9. Family viewing is optional: one candidate-owned roster, maximum three
   active viewers excluding self, verified exact invited Google email, view only.
   Protected Contact entries alone grant no viewing permission.
10. Eligible family viewers freeze at mutual interest with disclosure consent.
    Late additions do not inherit old access. Removal/revocation ends access;
    a paused-then-renewed mandate never revives old Complete access.
11. WhatsApp is manual sharing/communication initially. Opening a share sheet
    does not prove delivered/read. No WhatsApp OTP or broker-to-broker messaging.
12. Personal B2C sharing retains its existing guest/disclosure workflow.
    Broker links require current participant/family authority and never fall
    back to a public profile when unauthorized.

## 4. Product and architecture flow

```mermaid
flowchart TD
  O[Approved agency and authorized team] --> A[Invite customer]
  A --> B[Customer-owned VivIntro portfolio and mandate]
  B --> C[Readiness and eligible-customer selection]
  C --> D[Broker filters and pair review]
  D --> E[Create Introduction; pin both versions]
  E --> F[Share separately with each family]
  F --> G[Candidate response OR attested broker-recorded decision]
  G --> H{Both Interested with disclosure consent?}
  H -- Yes --> I[30-day candidate and frozen-family Complete access]
  H -- Waiting --> J[Follow-up within response window]
  H -- Decline --> K[Private history; no Complete unlock]
  J --> L[No response on expiry]
```

```mermaid
flowchart LR
  UI[Broker UI / existing customer UI / Family UI] --> API[Live session, request validation, rate limit, capability and scope]
  API --> S[Existing feature services and repositories]
  S --> RPC[Guarded PostgreSQL RPCs and atomic transitions]
  RPC --> DB[Canonical portfolios, relationships, versions, Introductions and grants]
  RPC --> Q[Existing outbox and audit events]
  Q --> W[Delivery and maintenance workers]
```

Keep authority/readiness enforcement in guarded server/database commands.
Broker filters narrow discovery; they are not new mandatory customer preferences
or a default gotra create gate. Creation rechecks current permissions, profile
versions and active-pair protection. Never treat a filtered browser result as
permission to create or view an Introduction.

### Communication contract for story design and testing

This is the expected audience/channel map. Existing queues and events must be
checked against it before adding notifications; this table is not evidence that
each event has been delivered in production. Apply current consent, expiry,
deduplication and recipient relevance again at send time.

| Trigger | In-app result / audience | Delivery or broker action |
| --- | --- | --- |
| Customer invitation | Customer accepts the intended invitation and mandate | Existing invitation delivery; broker can share the intended invitation link manually |
| Portfolio ready or changed | Scoped broker sees readiness/update action | Do not add a new automatic WhatsApp or email campaign without a defined requirement |
| Introduction created | Each candidate sees their permitted side; eligible family viewers have read-only access | Existing broker Introduction email/outbox; broker shares each side's link in that family's WhatsApp group |
| Response recorded | Relevant broker/candidate state updates; family cannot submit the final decision | Existing response notifications, with broker-recorded source preserved |
| Mutual interest | Correct candidates and frozen, consented family viewers receive Complete access | Existing mutual-interest notification; explain 30-day access and Protected Contact disclosure |
| Reminder | Broker sees whom to follow up with | Manual WhatsApp share/reminder action; no claim that opening WhatsApp means delivery |
| Pause/end/revocation/expiry | Access checks deny immediately from current authority/time, independent of worker timing | Existing maintenance/outbox records relevant events; do not wait for email to enforce expiry |
| Delivery failure | Operator can inspect a safe failure/retry state | Bounded retries and recovery; never include private profile/contact contents in logs or notification previews |

Messages and URLs must not expose another agency's existence, activity or
private comments. Family delivery must not silently enroll all Protected Contacts.

## 5. Shared user-story backlog

### Automation architecture after the 29 November scope reduction

Use existing eligibility, access, Introduction transitions and reliable workers.
Discovery now needs ordinary broker filters and bounded database queries, not a
reciprocal matching engine. The [current filter/form contract](./vivintrodesk-matching-criteria-contract.md)
defines six fields, normalization recommendations and source-review evidence.

- Reuse mandatory publication/readiness checks. Recommended education and
  optional astrology answers may still be blank; do not make them mandatory in B2C.
- Derive numeric height from stored feet/inches for precise range filtering;
  reuse gender, location, qualification, Rashi and Nakshatra values.
- Read authorized published facts, not later private drafts or unversioned
  draft-synchronized candidate records. A search projection is derived, not an
  independently editable portfolio.
- No default gotra restriction, mandatory confirmation, real gotra catalog,
  reciprocal Must have write flow, weighted ranking or horoscope automation.
- Existing atomic duplicate/consent/version/access rules stay in force. A
  future company-specific matching restriction needs its own approved contract.

IDs below are internal planning labels, not Linear/GitHub issues or assigned
NAK numbers. **Owner is deliberately unassigned for joint story division.**
Reviewed again against fetched `origin/main` `7e31f49` on 28 November 2026.
The remote baseline is unchanged from section 2. Stories were reclassified on
29 November after the scope reduction. Classification describes source delivery,
not fresh CI or production approval:

- **Implemented (12):** core workflow is merged; reuse and regression-test it.
- **Refine (6):** a foundation exists, but named UX, integration or operational
  work remains. BD-20 includes local code awaiting review/release.
- **Implemented in worktree (1):** broker filtering and published profile cards (BD-08).
- **Pending (3):** an unresolved product decision, commercial discovery or a pilot gate.
- **Deferred (2):** customer strict-preference machinery and default gotra
  enforcement are removed from current V1 scope. No hidden implementation task.

Priority labels: **Decide now** = contract before dependent code; **Build next** =
next implementation wave; **Live gate** = required before real pilot use;
**Reuse** = no new build assigned; **Validate later** = discovery, not a beta promise.

| ID | User story | Classification | Remaining work / acceptance to preserve | Priority |
| --- | --- | --- | --- | --- |
| BD-01 | Agency registration/onboarding | Implemented | Reuse business/representative/entitlement states; prove real activation through BD-03 | Reuse |
| BD-02 | Team invitations, roles and assignments | Implemented | Preserve both-customer scope, role denial, suspension, MFA and sensitive-action reauth | Reuse |
| BD-03 | Operator agency approval | Refine | Exercise the existing audited procedure with the intended operator; verify agency activation evidence and safe refusal/recovery | Live gate |
| BD-04 | Invite a customer | Implemented | Preserve intended-account acceptance, valid invitation and canonical portfolio ownership | Reuse |
| BD-05 | Accept/pause/renew/end a mandate | Implemented | Preserve current consent checks; renewal must not restore old Complete access | Reuse |
| BD-06 | Understand readiness and profile updates | Refine | Use existing readiness/update data for clear blocked reasons and recovery actions; retain pinned old versions | Build next |
| BD-07 | Customer-confirmed structured Must have engine | Deferred | Existing personal preferences remain; no new reciprocal blocking/write flow for current broker-filter V1 | Not current V1 |
| BD-08 | Find profiles using broker filters | Implemented in worktree | Six filters over authorized published facts, 12-card pages, permitted primary photos, and a company-branded private share preview | Rehearse with scoped staging fixtures and verify WhatsApp rendering |
| BD-09 | Gotra restrictions | Deferred | No default restriction or confirmation gate. A broker-specific future request needs a separately approved custom business contract | Only if separately requested |
| BD-10 | Review a pair before Introduction | Refine | Improve bounded selection/comparison UI and show missing optional facts honestly; no compatibility score or invented default blocker | Build next, after filter DTO |
| BD-11 | Create one valid bilateral Introduction | Implemented | Preserve merged transaction, pinned versions, company scope, readiness, uniqueness and idempotency; temporary filters do not become a mandatory gate | Reuse |
| BD-12 | Share separately with each family | Implemented | Reuse side-specific actions; an attempt is not delivery and a forwarded link grants nothing | Reuse |
| BD-13 | Record final offline decisions | Implemented | Preserve candidate/authorized-parent source, channel and disclosure attestation; no second confirmation | Reuse |
| BD-14 | Keep private family notes/history | Implemented | Preserve private append-only context; notes never become final decisions automatically | Reuse |
| BD-15 | See the next action | Refine | Refine existing dashboard labels/actions and links using current queues; no generic Tasks module or new unbounded polling | Build next |
| BD-16 | Customer sees/responds to broker Introductions | Implemented | Reuse existing customer surface and per-Introduction authority; do not fork the B2C dashboard | Reuse |
| BD-17 | Manage optional family viewers | Implemented | Preserve candidate-owned max-three roster and exact-email activation; contacts alone are not authorization | Reuse |
| BD-18 | Family Viewer reads permitted portfolios | Implemented | Preserve read-only Standard/Complete rules and frozen-grant checks | Reuse |
| BD-19 | Mutual-interest Complete access | Implemented | Preserve 30-day pinned access with contacts and consented audience; brokers gain no disclosure upgrade | Reuse |
| BD-20 | Safe maintenance and expiry cleanup | Refine | Review/release local NAK-207 cleanup/diagnostics; verify real scheduled execution, bounded retry/recovery and migration state | Live gate |
| BD-21 | Trustworthy user notifications | Refine | Reuse outbox/events; capture current broker invitation/response/mutual/expiry delivery and failure-recovery evidence | Live gate |
| BD-22 | Admit a bounded live pilot | Pending | Complete staging, isolation, provider/liveness, current health, deployment/recovery and explicit operator go/no-go | Live gate, after relevant stories |
| BD-23 | Reintroduction after Decline | Pending | Decide minimum safe retry/suppression rules before enabling that path; older 90-day/Never show proposals are not verified enforcement | Decide now; extra controls separately scoped |
| BD-24 | Commercial packages and renewals | Pending | Validate broker need for labels/dates/payment-state UI; keep service contract separate from privacy mandate and avoid building a billing engine | Validate later |

Current discovery refers to the [broker filter/form contract](./vivintrodesk-matching-criteria-contract.md).
The [old exact matching fields](./vivintrodesk-matching-fields-v1.md) and
[77 synthetic examples](./contracts/vivintrodesk-matching-v1.acceptance.json)
are historical and must not drive current V1 implementation. The required form
checklist remains mandatory; education/Rashi/Nakshatra are not globally required.

### Evidence supporting this classification

The graph query located the current broker/family/mandate boundaries; targeted
`origin/main` source and migration inventories then checked the classification.
Graph search is a navigation aid, not independent verification of behavior.

- BD-01–05: existing `organizations`, `organization-access` and
  `broker-relationships` features, guarded `/api/v1/brokerdesk/...` and
  `/api/v1/customer/brokers/...` routes, onboarding/RBAC/invitation/consent pgTAP.
- BD-06/10/11: customer detail and `broker-introduction-panel.tsx`,
  `broker-introduction.contract.ts`, recipient/creation RPCs and lifecycle tests.
  Eligibility is already implemented; the current six-field broker filter query is not. The
  recipient response has a 500-item schema cap but the existing SQL aggregates
  the whole eligible book. This requires database pagination, not UI slicing.
- BD-12–15: NAK-204 action workspace and NAK-205 broker-recorded response
  migration/services/UI, share-actions and family-updates routes and tests.
- BD-16–19: existing candidate/family routes and NAK-201/202/203/206 grants,
  projections, activation tests and frozen-access migration. Later grant rules
  supersede earlier candidate-only design text.
- BD-20–22: main's notification/maintenance infrastructure and the local NAK-207
  migration, worker/health changes and release record. November 14 operational
  observations are historical until rechecked; B2C working does not by itself
  prove broker-worker configuration.
- BD-23/24: no complete current broker-pair suppression policy or dedicated
  customer package/renewal workspace established in this scoped review. This
  does not imply the repo has no generic safety or billing infrastructure.

Some old feature-record headers still describe their pre-merge local state.
For this review the fetched main source and current MVP checkpoint determine
merged status; an old “not merged” heading must not cause reimplementation.

### Priority and dependency order

1. **Common checkpoint:** both collaborators need the same reviewed, fetchable
   docs/code baseline. Local specs/demo/NAK-207 are not on main yet. Publish only
   intentionally selected work when requested; never collect all dirty changes
   across the B2C worktrees into one B2B commit.
2. **Filter contract before production implementation:** the six controls,
   existing Rashi, Any/AND behavior, inclusive height range and optional blanks
   are finalized in the local demo. Define the published-data query DTO,
   pagination and representative index plans. No gotra catalog or customer
   strict-preference editor is required. This agency's Arya Vysya book scope
   does not add a platform-wide community restriction.
3. **Parallel build:** authorized published search/normalization/pagination
   (BD-08) alongside broker-only readiness/dashboard refinements (BD-06/15).
   BD-10 can use agreed fixtures, then consume the real filter DTO. BD-11 is
   reused; preserve its existing gates rather than adding discarded matching rules.
4. **Operational evidence in parallel:** BD-03/20/21 can progress independently
   of pair-review design. Review NAK-207 as its own release slice; changing
   production configuration/deploying is a separate explicit action.
5. **Combined acceptance and pilot gate:** exercise BD-22 on the exact combined
   staging commit/schema, including reused flows and B2C regressions. Only then
   admit real agency/customer data. BD-24 stays discovery unless expressly added.

```mermaid
flowchart LR
  S[Shared baseline and contracts] --> M[BD-08 published profile filters]
  S --> U[BD-06/15 broker UX]
  M --> P[BD-10 real pair review]
  U --> P
  S --> O[BD-03/20/21 operational evidence]
  P --> T[BD-22 combined acceptance and live go/no-go]
  O --> T
```

## 6. Prioritized delivery milestones

| Milestone | Work | Exit gate | Parallel work available |
| --- | --- | --- | --- |
| M0: Shared baseline | Inventory pending local slices; reconcile docs; publish an intentionally reviewed documentation/demo checkpoint when requested | Both collaborators can fetch the same source and read current contracts; no accidental inclusion/loss of other B2C work | Broker discovery and story review |
| M1: Filter contract | Jointly split stories; reuse confirmed Rashi and agree filter controls; agree read/query DTO | Reviewed filter/optional-value examples and one owner for each shared boundary | B2B UI can use agreed fixtures |
| M2: Broker filter queries | Reuse published form facts; derive numeric height; add bounded authorized filters and measured indexes | Relevant replay/types if schema changes; filter boundaries, optional answers, scope, version freshness and query plans | Broker presentation and scenario preparation |
| M3: Production B2B UX | Translate approved customer/pair/Introduction designs onto existing services, including real broker filters | Real staging flow; no fixture decisions in production UI; B2C regression checks | Worker/staging evidence collection |
| M4: Operational closure | Review NAK-207 slice; verify provider/worker/recovery, onboarding and two-agency security test | Current evidence and explicit pilot go/no-go | Broker rehearsal/training |
| M5: Bounded pilot | Admit the approved agency, observe onboarding and response completion, prioritize measured feedback | Supportable use without privacy failures; agree next scope | Commercial model learning |

The demo can proceed alongside these milestones using sample data. Do not make
the demo's date a promise that the whole production matching/pilot programme
will be complete in one week.

## 7. What is actually missing versus deliberately deferred

**Current implementation gaps:** bounded six-field broker filtering over published
facts, precise numeric-height projection where needed, production discovery/pair
review UX, current local demo/docs not in main and local NAK-207 cleanup/diagnostics
not in main. Structured customer Must have and default gotra enforcement are
superseded scope, not remaining pilot blockers.

The existing recipient SQL aggregates a whole eligible list ordered by name,
while the response schema caps it at 500. This is not server pagination and
not evidence of a performant large-book matcher. Replace through a compatible
bounded design and representative query plans, not browser-side truncation.

**Evidence/configuration gaps, not automatically missing code:** broker
activation/verification procedure, worker enable/environment, controlled inbox
and signed delivery evidence, liveness workflow/retention evidence, current
production migration state and health, backup/recovery and pilot query budgets.
The NAK-207 record describes November 14 failures; they were not rechecked
today and must not be reported as current incidents solely from that record.

**Product decisions:** Decline/retry/cooldown/customer suppression semantics;
commercial package/renewal minimum; whether physical offices need restricted
staff/customer lists. Preserve any real safety block; do not assume old plans
already implement global 90-day cooling or Never show again.

**Deliberately deferred:** broker-to-broker communication/discovery, AI/scored
matching, AiSensy automation/OTP, bulk Excel/PDF migration, custom sensitive
questionnaires, payments/consumer limits, advanced analytics, generic Tasks,
multi-agency coordination and a new B2C dashboard fork. Validate before expanding.

## 8. Dividing stories and integrating across EST / IST

The friend already knows B2C. Share this product/backlog context first, then
jointly assign complete stories with an owner, review partner, inputs, outputs,
test cases, dependencies and merge order. Do not assign frontend/backend work
based merely on time zone. Demo work is a separate backlog.

Example independent work packages, with no person assigned:

| Package | Stories / deliverable | Safe starting boundary | Dependencies and merge handoff |
| --- | --- | --- | --- |
| A: Broker filter foundation | BD-08; published facts, numeric-height projection, bounded SQL/query DTO and tests | Existing broker/domain services; one owner for SQL/DTO/types | Agree filter controls first; publish fixtures early; no new customer confirmation or default gotra gate |
| B: Broker usability | BD-06/15 first, then BD-10; broker readiness/action UI and pair review | Broker pages/styles only; reuse current services and keep renderer/auth/shared tokens unchanged | Can start BD-06/15 on current main; pair review starts with agreed fixtures, then consumes A; no duplicate evaluator |
| C: Operations and regression | BD-03/20/21, then BD-22; NAK-207 review and staged journey evidence | Existing dedicated broker worker/runbook; fixed staging data and test accounts | Either collaborator can own after A/B or rotate; coordinate shared health/outbox changes and one release operator |

For two people, start A and B in parallel after contract review, with each
reviewing the other's boundary changes. Assign C explicitly rather than silently
leaving it to the backend owner. The larger filter package can be divided into
ordered vertical slices (published facts, filter queries, compatible integration) without
letting multiple owners concurrently edit the same SQL/DTO contract.

### B2C protection boundaries

- Gotra is not a default blocker. Temporary broker filters narrow search only.
  No new global publication requirement or reciprocal Must have gate is authorized.
- Keep existing preferences customer-owned and reuse form facts. No new
  customer confirmation/editor is required for broker filters; a derived B2B
  projection must not become another independently editable portfolio.
- Do not change personal link/approval timing, guest authentication, protected
  contact disclosure, personal quotas or consumer pricing as part of these stories.
- Shared auth, portfolio types/renderers, location data, liveness, notification
  delivery, health workflows and generated types are coordinated files, not
  guaranteed B2B-only surfaces. Review any required change with both collaborators.
- Additive B2B migrations must preserve existing signatures/consumers until the
  compatible replacement is integrated. Test personal `/p/...`, publish/update,
  guest interest/approved viewing, protected media and owner consent on the combined
  branch. Do not weaken existing test floors or substitute demo fixtures for those tests.

After division, one person owns each migration/RPC/public contract. Only that
owner changes schema and generated types for that slice. Jointly review changes
to `src/types/portfolio.ts`, shared renderers, auth, notification services,
package/lockfiles, workflows and the authoritative contract before parallel edits.

Recommended Git process:

1. Each person uses their own clone/checkout and a purpose-named feature branch
   based on current main. Follow `<type>/nak-<agreed-number>-<description>`;
   reserve NAK numbers together, without creating Linear issues.
2. Work on an agreed story group; commit coherent checkpoints and push feature
   branches so the other person can inspect them. Do not share a dirty worktree.
3. Publish the API/fixture contract before its consumers depend on it. A
   dependent branch may be deliberately stacked, with its base/merge order
   recorded, instead of two teams implementing different interfaces.
4. Open PRs at coherent reviewable milestones, not automatically every phase.
   Keep authorization/database changes explicitly reviewable even if related
   UI changes are grouped. Designate the integration reviewer together.
5. Update branches against main without overwriting either person's work.
   Run required checks on the combined result; main is the reviewed integration
   branch, not a scratch branch to stitch unfinished patches into.
6. The product owner retains the established manual merge decision. Squash
   coherent story PRs when appropriate; preserve meaningful PR descriptions,
   validation and migration/deployment notes. Avoid force-pushing shared main.
7. After a merge, both fetch the new main. Preview and deliberately apply
   reviewed migrations before activating dependent application behavior. One
   migration timestamp/order owner prevents parallel schema collisions.

### Daily handoff template

```text
Story/group and owner:
Branch and last commit:
Completed / still pending:
Changed paths and API/schema contracts:
Checks run with results and tested commit:
Migration/deployment required? (not applied / staging / production evidence)
Blockers / decisions needed:
Next exact step for the other person:
```

Use UTC timestamps and an agreed short overlap for contract/review decisions.
On the current November dates, EST is 10 hours 30 minutes behind IST; a proposed
08:00–09:00 EST overlap is 18:30–19:30 IST. Confirm actual availability. Convert
again across US daylight-saving changes; IST does not change.

## 9. Checks and boundaries of completion

Use repository-native lint, typecheck, unit/coverage and build commands.
Database changes require clean migration replay, generated-type consistency,
pgTAP, relevant concurrency tests and query plans at pilot/growth workloads.
UI/API changes require applicable browser and authorization tests, including
B2C personal sharing, publication and protected media compatibility.
Provider/worker changes require real staging execution-boundary and recovery
evidence; mocks alone do not prove delivery or scheduled execution.

For filters specifically: gender/category codes, exact height boundaries,
country-qualified location, manual/legacy answers, absent optional education/
astrology, AND/OR combinations, stable pagination, publication/draft separation,
pause/unpublish/liveness changes and cross-company references/cursors. Preserve
existing duplicate/idempotency/access checks. Old gotra/Must have fixtures are
historical, not active acceptance requirements.

Reusing main's security foundations does not excuse testing new boundaries.
Fresh review applies to material/critical changes under the existing engineering
workflow. Existing historical passing counts are not a fresh pass for a newly
combined branch. Credentials/live client data never belong in PRs, examples or handoffs.

## 10. Source and continuation map

| Domain | Verified source entry points |
| --- | --- |
| Agency/team | `src/features/organizations/`, `src/features/organization-access/`, `src/app/brokerdesk/onboarding/`, `src/app/brokerdesk/w/[workspaceRef]/settings/team/` |
| Invitations/mandates | `src/features/broker-relationships/`, customer broker API routes, existing customer dashboard |
| Introductions/matching boundary | `src/features/broker-introductions/server/{broker-introduction,introduction-workspace}.*`, guarded broker Introduction API routes |
| Broker UI | `src/app/brokerdesk/w/[workspaceRef]/{dashboard,customers,introductions}/`, `src/components/brokerdesk/` |
| Candidate/family access | `src/app/introductions/`, `src/app/family/`, `src/features/family-viewers/` |
| Main baseline migrations | `20260924120000_authenticated_broker_introduction_access.sql`, NAK-200/201 migrations, `20261105120000` through `20261109120000` family/workspace/response migrations |
| Local NAK-207 | `20261110120000_expire_broker_family_viewer_invitations.sql`, worker/health scripts, feature record and tests |
| Demo, kept independent | `design/prototypes/nak-200-stage-b/`; `design/brokerdesk/nak-208-vivintrodesk-ui-contract.md` |
| Current product/matching references | [Document map](./vivintrodesk-document-map.md), [MVP](./vivintrodesk-mvp-contract.md), [matching](./vivintrodesk-matching-criteria-contract.md), [fields](./vivintrodesk-matching-fields-v1.md), [pilot runbook](./broker-pilot-test-runbook.md) |

**Immediate next action:** use the reviewed story table to agree owners for
packages A and B, name the owner for C, and close the listed filter/DTO
decisions. Agree which local checkpoint the friend can fetch. Do not start
parallel schema/API work before agreeing those contracts.
