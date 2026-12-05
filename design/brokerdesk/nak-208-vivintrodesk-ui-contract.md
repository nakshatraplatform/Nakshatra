# NAK-208 VivIntroDesk UI system and clickable wireframes

Status: active design contract; broker-facing vocabulary approved 29 November 2026.
The agency-specific local demo was checked on 28 November. Vocabulary approval
does not mean that production UI wording or permissions have been migrated.

Prototype: [`design/prototypes/nak-200-stage-b`](../prototypes/nak-200-stage-b/README.md)

The prototype directory retains its historical Stage B path so earlier review
links remain valid. The original NAK-208 branch is merged. The November refresh
is local review work alongside the pending NAK-207 branch. NAK-200 is reserved
for the V3 consent and RBAC foundation.

29 November implementation: the local demo has six broker filters: Gender,
Height range, Current location, Highest qualification, Rashi and Nakshatra.
Rashi is confirmed. All filters default to Any; single selections combine with
AND, height bounds are inclusive and reversed ranges are rejected. Changes
apply on Show profiles; cancel preserves previous filters. Gotra is neither a
filter nor a decision factor for broker creation. Customers decide and may
comment. This company serves Arya Vysya customers; do not impose this on B2C.
See the [current filter contract](../../docs/vivintrodesk-matching-criteria-contract.md).

## First build slice, 2 December

The [Introduction workflow wireframe](./vivintrodesk-introduction-workflow-wireframe.md)
covers one-click creation and activation, sample notices, separate WhatsApp
sharing, and recovery when the saved Introduction needs activation.

## Purpose

Define one coherent visual and interaction system for VivIntroDesk before
production pages are rebuilt. The wireframes test whether a small matrimonial
broker team can understand customers, create an Introduction, share it with
each family, record conversation context, and follow the two candidate
decisions without relying on Excel for state.

This work changes no production route, database object, authorization rule,
notification provider, or customer data. Every sample person and event is
fictional.

Exception authorized by the owner on 17 November: Rahul's publicly shared
profile fields and portrait may anchor the single-broker demo. Counterpart
profiles, mandates, verification events and Introductions remain fictional.
The sample workspace is called VivIntro Matchmaking Centre. All staff roles are simulated.
Private fields are placeholders. The invitation/readiness storyboard
simulates customer sign-in, mandate consent, portfolio review, liveness and
publication. Only its final stage enables Rahul's demo Introduction actions.
Reset restores initial local state. No live provider or production call occurs.

## Approved broker-facing vocabulary, 29 November

The owner approved these display labels. Keep technical domain names, API
contracts, stored states and existing B2C copy unchanged until an explicitly
scoped implementation. Approval of wording does not settle the repository split,
three-role permission mapping or unresolved matching policies.

| Internal/current term | Broker-facing label |
| --- | --- |
| Workspace / tenant | Your company |
| Portfolio | Profile |
| Mandate | Permission to share |
| Readiness | Ready / Needs details |
| Broker Standard Profile | Profile preview |
| Complete Portfolio | Full profile |
| Record family update | Add a note |
| Record response | Record decision |
| Awaiting response | Waiting for reply |
| Mutual interest | Both interested |
| Revoked | Access ended |
| Disclosure version | Profile version, only where useful |

Keep Introduction as the workflow name and Find profiles for discovery.
Notes and final decisions stay separate. Profile preview explains that contact
and financial details are hidden. Full profile preserves the approved projection
and 30-day consent meaning; the label never grants additional fields or access.
Use short action labels and explain failures in plain language. Show the
contact-sharing consequence where Interested is recorded. Demo notices remain
visible; long technical explanations belong in presenter/help details.

## Product authority

The approved family-assisted MVP contract remains product authority. This UI
must preserve these rules:

- an Introduction belongs to one broker workspace and two eligible canonical
  VivIntro customers;
- both candidate portfolios are published, current and pinned at creation;
- each broker workspace has independent lineage and cannot see another
  workspace's activity;
- one candidate-level Family Viewer roster covers all active broker mandates;
- a broker may propose a family member but cannot authorize that person;
- the candidate may respond directly, and a scoped broker may record an off-app decision from the candidate or their authorized parent under NAK-205;
- informal family reports remain operational context. Interested requires explicit consent to mutual Complete Portfolio and Protected Contact disclosure;
- candidate response controls appear in the separate candidate preview.
  The broker workspace uses Record decision, with source, channel, private note
  and explicit attestation. An informal family note does not submit a decision;
- A-side and B-side WhatsApp sharing are tracked independently;
- Broker Standard excludes Protected Contact, financial and restricted data;
- mutual interest starts one 30-day Complete access period;
- eligible Family Viewers are frozen when mutual interest begins; and
- the broker never sees Complete or Protected Contact through this workflow.

Horoscope and other preference differences remain advisory facts for human
review unless a later approved product contract defines a precise blocking
rule. The wireframe must not invent hard matching policy.

NAK-208 may illustrate planned NAK-201 through NAK-207 behavior, but it does not
make those backend capabilities implemented.

## Design read

VivIntroDesk should feel like a calm professional work surface for brokers who
know their customers personally and currently depend on WhatsApp and Excel. It
must be easier to scan than a generic CRM, warmer than enterprise administration
software, and more explicit than a consumer matchmaking application.

Design settings:

| Property | Value | Reason |
| --- | --- | --- |
| Design expression | 4/10 | Recognizable and polished without distracting from daily work |
| Motion | 2/10 | Feedback only; repeated navigation and list work stay immediate |
| Information density | 6/10 | Enough context for hundreds of relationships without spreadsheet overload |
| Theme | Light first | Familiar for office work; dark mode remains a later production-system requirement |
| Touch target | 48 px | Supports mobile use and less technical users |

## Reference policy

Astro themes are references for composition, not runtime dependencies or
component sources. VivIntroDesk stays inside the existing Next.js, React and
Tailwind application.

| Surface | Reference | Permitted influence |
| --- | --- | --- |
| Future public broker page | AstroWind | Marketing rhythm, responsive hierarchy and concrete calls to action |
| Broker onboarding | Astrodeck | Focused progression and clear continuation states |
| Workspace shell | Astronaut accessible dashboard | Navigation, landmarks, focus and narrow-screen behavior |
| Operational summaries | Florin | Compact grouping and readable metric rhythm, without finance styling |
| Customer and team lists | Flowbite Astro dashboard | Search, filter and row anatomy only |
| Help centre | Starlight | Future documentation structure only |
| Visual experimentation | Syntro | Inspiration only; no code copying |

No Astro runtime, Once UI, Flowbite package, DaisyUI, Bootstrap, Carbon,
Fluent, default shadcn theme, or second icon family is introduced. Selected
Radix primitives may provide accessible behavior underneath owned components.
Lucide remains the existing icon family.

## Owned component system

### Foundations

- semantic colour tokens for canvas, surface, structure, text and statuses;
- one 8 px spacing rhythm with a 4 px micro-spacing exception;
- 16 px panels, 8 px controls and full-radius status badges;
- Inter for dense body text and Plus Jakarta Sans for application headings;
- navy-tinted elevation, visible focus and reduced-motion behavior; and
- status meaning always expressed with text, never colour alone.

### Controls

- Button and IconButton
- Input, Select, Checkbox and Textarea
- Badge and Alert
- Dialog and Drawer
- Empty, Loading and Error states
- Search and Filter controls
- Responsive table or structured card list

### Workflow patterns

- WorkspaceShell and PageHeading
- ActionQueue
- CustomerCard and PortfolioReadiness
- FamilyViewerSummary
- MatchWorkspace and PairReview
- IntroductionActionWorkspace
- SideShareState
- FamilyUpdateSummary
- CandidateResponseState
- DisclosureNotice and ImmutableTimeline

Production components should live in the VivIntroDesk boundary and consume
server projections. They must not read raw portfolio, family, Introduction, or
cross-tenant rows in the browser.

## Information architecture

```text
Today
  Action queue

Customers
  Customer book
  Customer detail
    Readiness
    Broker Standard
    Family representatives
    Introduction history
    Find matches
      Candidate results
      Pair review
      Create Introduction

Introductions
  Introduction list
  Introduction action workspace
    Side A sharing
    Side B sharing
    Family reports
    Candidate decisions
    Disclosure clocks
    Immutable timeline

Team
Settings
```

There is no generic Tasks section in the pilot. Introduction-specific work is
shown on Today and inside the Introduction workspace.

## Primary broker flow

```mermaid
flowchart TD
  A[Open Today] --> B[Choose customer needing attention]
  B --> C{Portfolio and mandate ready?}
  C -- No --> D[Show one clear recovery action]
  C -- Yes --> E[Find eligible customers]
  E --> F[Review pair and pinned versions]
  F --> G[Create Introduction]
  G --> H[Share with Candidate A family group]
  G --> I[Share with Candidate B family group]
  H --> J[Track A-side share state]
  I --> K[Track B-side share state]
  J --> L[Record optional family report]
  K --> L
  L --> M[Candidate responds in app OR broker records authorized off-app decision]
  M --> N{Both Interested?}
  N -- No --> O[Wait, decline, revoke or expire]
  N -- Yes --> P[Start 30-day Complete access and freeze eligible viewers]
```

## Family proposal flow

```mermaid
sequenceDiagram
  participant B as Broker
  participant V as VivIntro
  participant C as Candidate
  participant F as Family member

  B->>V: Propose name, relationship and exact Google email
  V-->>B: Proposal recorded, no access granted
  V->>C: Ask for candidate approval
  C->>V: Approve or reject
  V->>F: Send family invitation after approval
  F->>V: Continue with matching Google account
  V-->>C: Family Viewer active
  V-->>B: Show permitted active-viewer count only
```

## Page contract

| Page | Question answered | Main action | Required exception states |
| --- | --- | --- | --- |
| Today | What should I work on now? | Open next relationship | Empty, loading, error, overdue, expiring |
| Customers | Who is represented here? | Invite customer | Invited, incomplete, ready, paused, mandate ended |
| Customer detail | Is this customer ready? | Find matches | V2 consent, active-viewer count, generic proposal acknowledgement, full roster |
| Find matches | Who can be considered? | Review pair | Missing data, blocked rule, duplicate pair, no results |
| Pair review | What should I verify before introducing them? | Create Introduction | Version difference, missing fact, authorization loss |
| Introduction workspace | What happened and what should happen next? | State-dependent side action | One-side shared, failed reminder, family report conflict, revoke, expire |
| Team | Who can do what? | Manage permitted access | Suspended, pending invitation, insufficient capability |
| Settings | How is this workspace configured? | Save bounded setting | Reauthentication and permission failure |
| Workflow guide (review only) | How does the whole process fit together? | Explore one step | Sample-data and reset explanation |
| Candidate preview (review only) | What can I review and decide? | Review and respond | One response, mutual, expired, revoked, paused, renewed |
| Family preview (review only) | What can I help review? | Read available portfolio | Read only, removed, added after mutual, unrelated account |

The broker sees no family roster identities, invitation statuses or proposal
history. Candidate and family preview screens are separate fictional sessions,
not additional broker permissions. Reviewers can switch A/B accounts and access
scenarios explicitly. The 15-day response deadline does not close a valid
30-day Complete window. Renewing a paused mandate never restores old access.

## URL and state contract

The standalone prototype uses query parameters only to make review links
clickable. Production routes retain opaque workspace, relationship and
Introduction references. Search text containing a person's name stays local;
bounded status and sort filters may use the URL. A URL never grants access,
selects a participant, changes disclosure level, or supplies an agency id to an
authorization decision.

Production navigation target:

```text
/brokerdesk/w/{workspaceRef}/dashboard
/brokerdesk/w/{workspaceRef}/customers
/brokerdesk/w/{workspaceRef}/customers/{relationshipRef}
/brokerdesk/w/{workspaceRef}/customers/{relationshipRef}/matches
/brokerdesk/w/{workspaceRef}/introductions
/brokerdesk/w/{workspaceRef}/introductions/{introductionRef}
/brokerdesk/w/{workspaceRef}/settings/team
```

## Accessibility and responsive rules

- one `h1` and descriptive title per screen;
- landmarks and a skip link;
- visible keyboard focus and Escape/focus return for dialogs;
- no status communicated only by colour or icon;
- 320 px through large desktop without horizontal page overflow;
- mobile bottom navigation never overlaps the primary action;
- sticky actions reserve safe-area space;
- reduced motion removes dialog and toast transforms; and
- empty, loading, error, permission and expired states provide a useful next
  action where authority allows one.

## Delivery boundaries

Wireframes may use fictional local state to demonstrate interaction. Production
implementation must wait for the corresponding server authority and projection:

- NAK-201 before candidate family roster screens;
- NAK-202 before broker family proposal and assisted-onboarding actions;
- NAK-203 before the Family Viewer dashboard;
- NAK-204 before side-specific sharing and Introduction action workspace;
- NAK-205 before private family reports and attested off-app decisions;
- NAK-206 before Family Viewer disclosure; and
- NAK-207 before pilot release.

The UI must never temporarily emulate missing authorization in client code.

## Acceptance walkthrough

1. Find the next Introduction that needs action.
2. Open a customer and explain whether they are ready.
3. Explain which family records are active, pending or merely proposed.
4. Find and review an eligible pair.
5. Create an Introduction and share with each family independently.
6. Record a family report and confirm that it did not change the candidate
   response.
7. Record one attested Interested decision and explain why Complete access is closed.
8. Record the second attested Interested decision and identify the separate 30-day
   access period and frozen viewer counts.
9. Repeat the core flow at 390 px and 320 px without hidden actions.
