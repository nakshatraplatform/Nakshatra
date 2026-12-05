# VivIntro Matchmaking Centre: broker POC brief

30 November 2026. The standalone demo uses fictional workspace branding and is
ready for a guided rehearsal and broker feedback. Live pilot remains separate.
Product authority: [MVP contract](./vivintrodesk-mvp-contract.md).
Delivery scope: the existing [single-broker demo plan](./vivintrodesk-one-week-broker-demo-plan.md).
No live onboarding, partnership status or verified-business claim is established
by this brief. No application, schema or production configuration is changed.

29 November revision: the local demo uses six simple broker filters, reusing
Rashi. Gotra never blocks creation; the customer decides and can comment. The
sample book represents this agency's Arya Vysya customers. No B2C restriction.
See the [current filter contract](./vivintrodesk-matching-criteria-contract.md).

## Demo workspace

**VivIntro Matchmaking Centre** is the fictional workspace used for the guided
walkthrough. It has sample staff roles and fictional counterpart customers.

## Objective and first-demo scope

Present a 10–15 minute guided, interactive POC showing how this agency can
keep its usual WhatsApp groups/calls while organizing portfolios, Introductions,
responses and next actions. Then let the broker perform one task and observe.
The existing approved scope is sample-data demonstration followed by live
onboarding later; no new confirmation is needed to continue that scope.

Use Rahul's previously authorized public profile and local portrait, fictional
counterparts, and clearly simulated mandates, verification and events. All
protected contacts/financial/unpublished values remain omitted or placeholders.

## Organization and roles

- One sample organization with one workspace. Customer and team access follow
  the existing workspace and role model.
- Proposed demonstrations: owner/administrator view, one advisor/operator view
  and one read-only view using the existing role foundation. Real account
  creation, exact Google emails, MFA and operator approval belong to later
  sandbox or live setup.
- Keep agency package labels, business subscription dates and customer payment
  metadata distinct from platform consent/mandate dates. A commercial package
  is not permission to reveal contacts or rewrite a portfolio.

## The walkthrough to build and present

```mermaid
flowchart TD
  A[Open the agency's Today page] --> B[Invite or review Rahul's customer setup]
  B --> C[Show portfolio readiness and mandate]
  C --> D[Review another eligible fictional customer]
  D --> E[Compare preferences and explain differences]
  E --> F[Create Introduction; pin both versions]
  F --> G[Share separately with each family group]
  G --> H[Record candidate or authorized-parent decisions]
  H --> I{Both Interested with disclosure consent?}
  I -- Yes --> J[30-day Complete and Protected Contact preview]
  I -- Waiting --> K[Keep follow-up visible; 15-day response deadline]
  I -- Decline --> L[Retain decision and private history]
  J --> M[Show expiry/revocation and read-only family access]
  M --> N[Reset and ask broker to try the task]
```

Matching demonstration must be honest about what is implemented. The existing
production recipient resolver checks eligibility, not ranked compatibility.
Our demo has filters and pair review. The
[current filter contract](./vivintrodesk-matching-criteria-contract.md) defines the six
search controls. Old gotra/Must have fixtures are historical, not current acceptance.
Keep demonstrations within the approved filter and workflow scope. Do not
promise automatic ranking, gotra identity verification or a compatibility score.
No gotra catalog is needed: gotra is profile information for customers to review,
not a broker search or creation decision.

## Prioritized increments

| Order | Deliverable | Definition of done |
| --- | --- | --- |
| 1 | Discovery and POC checklist | Confirm the audience, demo operator, language, device and top three daily problems |
| 2 | Demo workspace | Use one sample agency name across all screens; retain Rahul's permission scope and fictional counterparts; show an appropriate role preview |
| 3 | Recognizable business journey | Walk through invitation/readiness, pair review, sharing, offline responses, private history and optional family viewing; use broker-provided process vocabulary |
| 4 | Focused matching proof, only where needed | Demonstrate the six simple filters and customer-controlled decisions/comments; same or missing gotra must not block creation |
| 5 | Rehearsal and feedback | Repeatable reset, desktop/mobile and keyboard checks, no external sends, short presenter script, broker tries one task and feedback is recorded |
| 6 | Backend-connected pilot after feedback | Agree a narrow pilot; reconcile latest main and pending local work, use isolated test data/provider setup, integrate approved B2B screens with existing services, complete live-readiness gates before real customer onboarding |

The first POC does not require importing their real customer database, custom
questionnaires, AiSensy integration, payment processing, automated matching or
branch-specific permission infrastructure. Production safety and current
B2C behavior must remain intact when later work is integrated.

## Presenter script for the local demo

Open [the local guide](http://127.0.0.1:3100/?screen=guide). Start the standalone
server using the [prototype README](../design/prototypes/nak-200-stage-b/README.md)
if needed. The preview listens on this computer only; it is not a public demo URL.

Allow about 10–15 minutes. Use Reset demo → Restart demo before each rehearsal.
All state is temporary; reloading also resets it. No real messages or approvals
are sent, and the agency is not registered/verified by trying this demo.

1. **Explain the boundary.** “This is a sample broker workspace. Rahul's
   details/photo are his permitted public profile. Everyone else is fictional.
   The steps show the intended workflow; no live matching or messages run.”
2. **Invite and prepare Rahul.** Click Start Rahul's invitation. Prepare the
   sample invitation, preview sign-in, explicitly accept the sample mandate,
   review the portfolio, simulate liveness and publish. Point out that the
   broker cannot create an Introduction while setup is incomplete. The live
   B2C portfolio is not changed; the full existing form is not duplicated here.
3. **Find profiles.** Open Rahul's broker profile → Find profiles → Filters.
   Try Gender, Height range, Current location, Highest qualification, Rashi and
   Nakshatra. Select female, Hyderabad, Bachelor's degree, Kanya and Hasta,
   with a suitable height range, to find fictional Sravani. Clear filters to
   include profiles with optional answers left blank. Filters search this
   sample company's Arya Vysya book; they never decide compatibility.
   Kavya has the same paternal gotra as Rahul, and Nitya has none provided.
   Either pair may be created after normal readiness/review checks. In candidate
   preview the customer can choose Not interested and comment for the broker.
   Neither a same nor a missing gotra makes an automatic decision.
4. **Create and share separately.** Review the pair, acknowledge the pair review
   and create. Use Share on WhatsApp for each side's sample share dialog. Say
   “In the live workflow, your team shares into each family's existing group.”
   The demo records an attempt without opening WhatsApp or sending anything.
   Copy link provides only an unusable `.invalid` example. An attempt does not
   prove delivery; a forwarded real broker link never grants viewing authority.
5. **Record the conversation.** Record Rahul's Interested decision from a
   candidate-authorized parent, choose WhatsApp or phone and confirm the
   disclosure attestation. Record Sravani's side similarly. One decision alone
   does not unlock Complete. Both Interested decisions start the sample
   30-day window; no repeat candidate response or second contact approval.
6. **Show each person's view.** Candidate preview shows the opposite Complete
   example with contact placeholders. Family preview opens the side with a
   sample active viewer and remains read only. The broker never sees actual
   contacts. Try expired/paused/renewed/late-viewer scenarios and a forwarded
   link. These controls demonstrate intended access behavior, not real server
   authentication. Reset to restart.

Then hand the controls to the broker: ask them to find a ready customer,
review a pair and locate where to record a parent-provided response. Avoid
coaching immediately; note hesitations and any term they misunderstand.

Record feedback as blocker / improvement / later idea:

- Could actual customers complete the portfolio and liveness steps? Who helps?
- Which current Excel updates would this remove, and which would still remain?
- Is a parent-authorized decision and disclosure attestation understandable?
- Are the matching examples correct for their practice? Who can review aliases?
- Is there enough context to find the next follow-up without searching chats?
- What must change before they would try a small controlled pilot?

Completion evidence: compiled prototype build, focused lint, full sample journey
and 30 responsive checks passed. A fresh-context read-only review also checked
320 px reversed pairs, duplicate/role denial and reset. No material source
findings remained. Current scope and limits are in the
[NAK-208 feature record](./engineering-loop/features/nak-208-vivintrodesk-ui-wireframes.md).

## Information to collect

Required to tailor the first presentation:

1. Attendees and demo operator; language, device and target date.
2. Which staff roles need to invite, share and record responses?
3. Three biggest daily problems and rough active-customer/team sizes.
4. Their actual path from registration to sharing, response and follow-up.
5. Essential matching rules, including any exceptions they expect humans to review.

Useful but optional for the POC: approved logo/brand material, a blank customer
questionnaire, redacted example of their spreadsheet columns, package names,
and a sanitized example of a WhatsApp message. Names/contact details/private
biodata of real clients and integration credentials are not needed. Real email
addresses are needed only if an approved sandbox invitation flow is later used.

## Feedback and release gates

Ask the broker to invite/review a customer, choose a potential Introduction,
record a parent-provided response and find the next follow-up. Observe where
they hesitate. Ask what Excel/WhatsApp work is still missing, how quickly their
customers could finish portfolios, who usually provides responses, and what
would prevent a trial. Record whether every requested addition is a pilot
blocker, useful improvement or later idea before changing scope.

POC acceptance: agency name is consistent; the single-workspace/role story is
clear; the normal journey and reset work repeatedly; simulations and real
profile content are distinguished; sensitive data is absent; permissions,
15/30-day clocks and family viewing stay consistent with the approved contract.

Later live pilot acceptance still requires the
[pilot runbook](./broker-pilot-test-runbook.md): reviewed migrations, current
authorization/isolation tests, query plans, provider and worker evidence,
delivery/recovery and an explicit go/no-go. Earlier production observations
are historical, not a diagnosis of the current B2C deployment.
