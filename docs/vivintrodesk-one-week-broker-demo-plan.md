# VivIntroDesk one-week broker demo plan

Planning date: 17 November 2026. Target: a one-week timebox with seven daily
checkpoints, subject to available development time and daily scope review.
Product authority remains the [MVP contract](./vivintrodesk-mvp-contract.md).

30 November update. The guided demo uses the fictional **VivIntro Matchmaking
Centre** workspace. The [POC brief](./vivintrodesk-broker-poc-brief.md) contains
rehearsal steps and questions for broker feedback.

## Agreed outcome and evidence

The owner froze a **single-broker guided demo**, using Rahul’s authorized public
profile and fictional counterpart customers, followed by live onboarding later.
There is no broker-to-broker communication. Multi-agency demo scenarios are
outside this week's scope; the live application's tenant isolation remains
mandatory. The owner also reports that B2C works end to end. Preserve
that product and its marketing work. This plan does not require production
maintenance changes to demonstrate fictional broker workflows.

Fetched `origin/main` on 17 November and verified `7e31f49`. NAK-200–206 are
present. The NAK-207 hardening and November NAK-208 prototype refresh remain
local in the existing worktree. Prototype validation is recorded in
[NAK-208](./engineering-loop/features/nak-208-vivintrodesk-ui-wireframes.md).
The primary checkout has separate uncommitted B2C work and is outside this plan.

November 14 production observations are historical, not a new diagnosis.
The owner's B2C confirmation does not independently establish broker-worker,
provider, or pilot readiness. Recheck those before live broker onboarding using
the [pilot runbook](./broker-pilot-test-runbook.md).

**Week-end success:** in a 10–15 minute walkthrough, a broker can understand
the value, complete one Introduction journey, see how parents participate,
recognize the privacy boundary, and give concrete feedback on using it daily.
The demo must visibly distinguish simulation from working live integration.

On 17 November the owner authorized using their
[public Rahul profile](https://www.vivintro.com/p/rahul-gollapalli-ranganatha)
as the demo anchor. Use only information and images already public there;
counterpart candidates, agencies and events remain fictional. Protected Contact,
financial data and unpublished fields use clearly labelled placeholders. The
personal public page is a design/content reference, not a substitute for the
Broker Standard or Complete authorization contract. Do not send real interests,
approvals, invitations or notifications, or change the live portfolio.

## The product promise to demonstrate

“Keep your customers, profile sharing, family responses and next conversations
in one place. Continue using your WhatsApp groups and calls.”

The agency is the future paying customer. Preserve its existing packages.
Validate willingness to pay for saved work before fixing subscription prices.
Payments, billing and personal usage limits are outside this demo.

## Priority and screen scope

| Priority | Surface | What the broker should understand | Existing foundation / work this week |
| --- | --- | --- | --- |
| P0 | Today | What needs attention now? | Existing action dashboard and prototype. Refine actionable rows for ready portfolios, waiting decisions and approaching deadlines; no decorative charts. |
| P0 | Customers and invitation | How do I move a customer into this system? | Existing invitations, ownership and mandates. Add a short fictional invitation → candidate acceptance → portfolio readiness storyboard, without rebuilding B2C's form. |
| P0 | Customer detail | Can I introduce this person, and what can I see? | Show readiness, mandate, Broker Standard, published-version changes and agency history. Show permitted family counts only. |
| P0 | Eligible customer selection and pair review | Whom can I introduce, and what should I check? | Real backend already resolves eligible customers; real UI currently has a selector. Prototype has richer pair review. Refine that review, search/readiness filters and plain reasons for unavailable choices. No new compatibility algorithm. |
| P0 | Introduction workspace | What can I do next for either family? | Existing NAK-204–206 services and refreshed prototype. Put sharing, decisions, notes, dates and history together. |
| P0 | Candidate preview | What do my customers receive? | Show Broker Standard first, independent responses, then 30-day Complete and Protected Contact after mutual consent. |
| P0 | Family preview | How do parents participate with little friction? | Existing read-only family foundation and prototype. Show optional exact-Google-email family access; broker can still record authorized offline decisions. |
| P0 | Trust scenarios | Why is this safer than forwarding biodata? | Show neutral forwarded-link denial, agency isolation, separate clocks, revocation, removed/late viewers and paused-then-renewed mandates. |
| P1 | Settings / small team | Can an employee help safely? | Reuse role preview and existing team foundation. Show one advisor and a read-only user; no new role editor. |
| P1 | Demo presentation controls | Can we demonstrate and recover reliably? | Add a clear reset/start-over action, deterministic scenarios and a short presenter script. Label every simulation. |

Family account setup is optional to complete the core Introduction journey.
Parents can talk to the candidate and broker using the existing group or phone.
Only a candidate or a parent authorized by that candidate supplies a final
decision; ordinary Family Viewer membership is not decision authority.

Use four everyday navigation areas: Today, Customers, Introductions, Settings.
Team belongs under Settings for the proposed demo navigation. Candidate/family
preview switches remain outside the broker's everyday navigation.

## Core business flow

```mermaid
flowchart TD
    A[Broker invites customer] --> B[Customer accepts mandate and owns portfolio]
    B --> C{Published, liveness-ready and active mandate?}
    C -- No --> D[Show what is missing; introduction unavailable]
    C -- Yes --> E[Broker reviews another eligible customer]
    E --> F[Create one Introduction; pin both profile versions]
    F --> G[Activate sharing; share separately in each family group]
    G --> H[View Broker Standard; optional authorized family viewing]
    H --> I{Response received?}
    I -- In app --> J[Candidate submits decision]
    I -- Call or WhatsApp --> K[Broker records candidate or authorized-parent decision]
    I -- Informal feedback --> L[Private note only; continue follow-up]
    J --> M{Both Interested with disclosure consent?}
    K --> M
    M -- Yes --> N[30-day Complete and Protected Contact; freeze eligible viewers]
    M -- One waiting --> O[Continue conversation within response window]
    M -- Decline --> P[Keep independent decisions and history; no Complete unlock]
    O --> Q[15-day window ends: no response is not rejection]
    N --> R[Expiry, revocation or mandate pause closes access]
```

No second in-app confirmation follows an attested broker-recorded decision.
Interested explicitly includes consent to disclosure to the other candidate and
their eligible Family Viewers. Brokers continue to see Broker Standard only.
Renewal after a pause never revives old Complete access.

## Architecture and implementation boundary

```mermaid
flowchart LR
    subgraph DEMO[This week: isolated sample-data demo]
      V[Broker / candidate / family review screens]
      S[One in-memory scenario state]
      F[Fictional customers, versions, mandates and timelines]
      V --> S --> F
      S --> V
    end
    subgraph APP[Existing application: reference for later integration]
      P[Authenticated Next.js pages]
      A[Session, validation, rate limit and capability checks]
      R[Feature services and guarded RPCs]
      DB[Canonical portfolios, agency relationships and Introductions]
      W[Existing outbox, delivery and maintenance workers]
      P --> A --> R --> DB
      DB --> W
    end
```

The demo stays in `design/prototypes/nak-200-stage-b/`, using its existing
owned controls, Next.js/React/Tailwind/Lucide stack and local state. No new UI
kit, CRM package, database, authentication system or production route is needed
for this week's outcome. Start it using its README at `http://127.0.0.1:3100`.
Review URL parameters select fictional scenarios, never production authority.

Later translation reuses the right-hand architecture. Keep one canonical
customer portfolio, agency-scoped relationships, bilateral Introductions,
per-side immutable decisions, pinned versions, private reports, audit events
and frozen family grants. Do not copy portfolios into a new broker database.

### Existing endpoint reference for later integration

Paths below are existing route families inspected on the verified main. They
are reference contracts; the demo must not call them or send real messages.

| Feature | Existing route |
| --- | --- |
| Customer invitation | `POST /api/v1/brokerdesk/workspaces/{w}/customer-invitations` |
| Customer book/detail | `GET /api/v1/brokerdesk/workspaces/{w}/customers[/{r}]` |
| Dashboard | `GET /api/v1/brokerdesk/workspaces/{w}/dashboard` |
| Create Introduction | `POST /api/v1/brokerdesk/workspaces/{w}/introductions` |
| Action detail | `GET /api/v1/brokerdesk/workspaces/{w}/introductions/{i}?view=responses` |
| Activate sharing | `POST /api/v1/brokerdesk/workspaces/{w}/introductions/{i}/shared` |
| Per-side share / manual reminder | `POST /api/v1/brokerdesk/workspaces/{w}/introductions/{i}/share-actions` |
| Broker decision or private report | `POST /api/v1/brokerdesk/workspaces/{w}/introductions/{i}/family-updates` |
| Candidate view / response | `GET /api/v1/introductions/{i}`; `POST /api/v1/introductions/{i}/response` |
| Family history / profile | `GET /api/v1/family/introductions[/{i}]` |
| Mandate controls | `/api/v1/customer/brokers/{r}/consent` |

Do not invent a new endpoint merely to match a wireframe. In the live app,
derive viewer, agency and disclosure from the authenticated account and stored
authority, never URL labels or browser-selected review roles.

## Communication contract

| Event | Demonstrate this week | Real-product behavior to preserve |
| --- | --- | --- |
| Customer invitation | Preview invitation and onboarding steps; visibly simulated | Existing invitation email/link and candidate-controlled acceptance |
| Introduction shared | Separate side action and sample WhatsApp text | Broker manually uses trusted family group; attempt is not delivery/read proof |
| Interested / Decline | Update each side, history and next action | Broker can record authorized offline response or candidate responds directly |
| Mutual interest | Show unlocked candidate/family view and end date | Existing guarded grants and queued notifications; no contact data in previews or mail |
| Family invitation | Optional storyboard with exact invited Google email | Candidate approval and verified account before access |
| Deadline / revocation | Safe closed view, retained eligible history and next action | Live checks enforce expiry even before a cleanup worker runs |

Email remains a supported product channel; WhatsApp delivery automation is
deferred. The demo must not claim that a simulated email was sent, a WhatsApp
message delivered, Google authenticated someone, or Didit verified a person.

## Sample scenarios and acceptance checklist

Use the owner's authorized public profile plus approximately 11 fictional
customers with ready, incomplete, paused and invited states. Prepare a clean
first-Introduction scenario and ready-made examples
for one response, mutual interest, decline, no response and closed access.

- [ ] Broker completes the normal journey without presenter explanation at every click.
- [ ] An incomplete, unverified, paused or expired-mandate customer has a clear recovery reason.
- [ ] A duplicate/reversed active pair in the same agency is blocked; retry does not duplicate an action.
- [ ] One-sided sharing does not mark the other side shared; drafts are absent from participant views.
- [ ] Family notes are retained and cannot silently become decisions.
- [ ] Source/channel/attestation is required for final broker responses; one Interested does not unlock Complete.
- [ ] Candidate and broker response paths share one mutual transition; no repeated confirmation.
- [ ] 15-day response and 30-day Complete clocks are visibly distinct; expiry is not rejection.
- [ ] At most three authorized family viewers, excluding self; pre-mutual Standard, frozen mutual Complete, view only.
- [ ] Removed/late viewers and renewed paused mandates do not restore old profile access.
- [ ] Every sample Introduction belongs to the single demo agency. There is no broker-to-broker messaging, discovery or coordination.
- [ ] Unrelated/signed-out/forwarded-link scenarios disclose no participant identity or portfolio.
- [ ] A later portfolio update does not silently alter a pinned Introduction.
- [ ] Search, empty/loading/error, retry and reset states are understandable.
- [ ] Desktop, 390 px and 320 px layouts, keyboard dialogs and touch actions pass.
- [ ] Only the owner's authorized public profile is reused; other people, private data, provider credentials, real sends and production mutations are excluded.

The November prototype already covers much of this checklist. These boxes are
the planned demo acceptance pass, not a claim that all checks just ran today.
The invitation storyboard and deliberate reset are specific
remaining additions to verify, not existing backend gaps by assumption.

## Seven-day delivery order

| Day | Deliverable | Completion evidence |
| --- | --- | --- |
| 1 | Freeze this demo scope; review current screens and create the scenario matrix | Agreed journey, P0 screen list, mapped gaps; preserve all existing work |
| 2 | Customer invitation/readiness storyboard and clear customer book | Invite → ready/blocked can be explained in under two minutes |
| 3 | Eligible selection, pair review, primary Introduction actions | Create and share both sides; clear duplicate/unready states |
| 4 | Broker decisions, notes and candidate/family journey polish | Offline parent response and direct response both work in sample state |
| 5 | Single-broker access edge cases, reset and presenter controls | The lifecycle walkthrough passes repeatedly without manual repair |
| 6 | Build, lint, automated workflow checks, responsive/keyboard review and fixes | Recorded results on the exact final demo source |
| 7 | Rehearse, present to one broker, record feedback and choose next slice | Usability observations and ranked broker problems; no live onboarding promise |

If scope exceeds the week, cut P1 polish, extra filters and optional onboarding
screens first. Preserve the core journey, honest simulation labels and privacy
rules. If provider setup or a separate staging environment is requested, that
becomes a separately estimated integration phase.

## Deferred work and post-demo decision

### Proposed first matching method (not a production implementation approval)

Update, 18 November: the owner confirmed customer-owned Must have preferences,
no broker override and a scoped Arya Vysya paternal-gotra requirement. The
[matching criteria contract](./vivintrodesk-matching-criteria-contract.md) owns
the detailed proposed semantics and unresolved edge cases. The existing demo
does not yet enforce that new matching contract.

Use a deterministic, explainable rules-based candidate finder. The inspected
`resolve_broker_introduction_recipients` RPC already checks agency scope,
capabilities, active mandates and candidate readiness; it orders eligible
recipients by name. It is not a compatibility engine. Creation separately
rechecks current authority and duplicate-pair constraints.

Recommended sequence:

```mermaid
flowchart LR
  A[Agency-scoped, authorized and ready candidates] --> B[Explicit structured preference filters]
  B --> C[Check the other person's preferences too]
  C --> D[Explain matches, differences and unknowns]
  D --> E[Broker reviews and chooses]
  E --> F[Recheck and create Introduction]
```

For this demo keep the existing manual filters and pair comparison. Do not
invent Rahul's age/height/location ranges from his public narrative or label
fixture ordering as an actual recommendation. The current demo's horoscope
advisories are not the newly requested paternal-gotra gate. Having a horoscope
attachment does not establish compatibility.

Before production matching, confirm with the broker which choices are strict
and which are flexible: age, height, marital status, coarse location/relocation,
diet, and any voluntarily declared cultural preferences. Missing information
is unknown, never a positive match or an inferred preference. Apply reciprocal
checks when both sides supplied usable structured preferences. A broker may
broaden an explicit preference filter but cannot override consent, readiness,
mandates, blocking rules or workspace scope.

`src/types/portfolio.ts` currently permits string fields such as `age_range`,
`height_range` and `location_preference`. These need validated structured
ranges, consistent centimetre units and explicit strict/flexible semantics
before automated exclusions or ranking. Free-text answers need review rather
than silent interpretation. Do not use private financial answers, protected
contacts, exact addresses or information from another agency as matching inputs
or explanations. Avoid compatibility percentages and automatic Introductions.

Implement the production selection in the existing server/RPC boundary, with
published-version provenance, bounded 25–50 result pages and stable ordering.
The inspected legacy recipient aggregation has no page limit; replacing it
with a bounded query is part of that later design. Inspect live schema and
`EXPLAIN (ANALYZE, BUFFERS)` at representative workloads before adding indexes.
No separate ML model, database or duplicated portfolio is needed for this V1.

Defer automatic matching scores/AI, AiSensy automation or OTP, custom financial
questionnaires, bulk Excel migration, contracts/payments, analytics, task CRM,
new pricing enforcement, cross-broker coordination and wholesale B2C redesign.
Existing simple team/mandate controls can be shown without building expansions.

Ask brokers to perform tasks, then discuss: where they got stuck; whether two
completed portfolios is practical for their book; who supplies final responses;
what parents can comfortably do; what spreadsheet work remains; and whether
they would trial/pay for this workflow. Initial demo success target: the first
broker completes the core task with minimal prompts and identifies the most
useful change for a follow-up trial. This is a learning target, not a forecast.

After feedback, select a bounded live pilot and integrate only the approved
B2B screens onto existing services. Verify deployment/migrations, broker-worker
configuration, liveness/provider delivery evidence, two-agency isolation,
recovery and current operational health before real onboarding. For database
work, reuse existing RPCs, bounded pagination and server-derived scope. Capture
query plans at pilot/growth workloads before adding indexes, following the
[data architecture performance contract](./vivintrodesk-family-assisted-data-architecture.md#performance-acceptance-contract).
Never weaken security gates to fit the demonstration deadline.
