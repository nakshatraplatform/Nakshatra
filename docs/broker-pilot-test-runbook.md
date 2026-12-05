# VivIntroDesk pilot runbook

Use this runbook with the [MVP contract](./vivintrodesk-mvp-contract.md) and the
[NAK-207 release record](./engineering-loop/features/nak-207-brokerdesk-pilot-hardening.md).

## Prepare staging

Use a disposable or approved staging Supabase project and dedicated inboxes.
Create two separately approved broker workspaces through the current onboarding
flow. Set up a scoped operator, an advisor with assigned relationships, and a
viewer without write permission. Use two published, liveness-verified synthetic
candidates with separate accounts and independent V3 consent to both agencies.
Prepare one exact-email Google Family Viewer before mutual interest and a
second for the later-addition test. Keep each signed-in role in its own browser
profile.

Record the deployed commit and database migration history before running these
checks. The legacy device-pass demo seed is historical. Pilot evidence must
use current, account-bound Introductions with no public fallback.

## Two-agency walkthrough

| Check | Expected result |
| --- | --- |
| Workspace scope | Each broker sees only its own assigned customers and Introduction history. Swap a workspace, customer or Introduction reference across agencies and check that both reads and writes are denied. A team viewer cannot share or record a decision. |
| Independent Introductions | Both agencies can create and share the same pair independently. Candidates can see both routes in their broker Introduction history. An action on one route does not disclose the other route to its broker or change its state. |
| Initial disclosure | Candidates and the invited Family Viewer see only the opposite pinned Broker Standard Profile. A signed-out or unrelated account, a forwarded link, and modified profile or media references fail closed. |
| Responses and freeze | Record one consented Interested decision through BrokerDesk. Complete stays closed. Record the second consented decision. Both candidates and only the frozen, consented Family Viewers can see the opposite Complete Portfolio and Protected Contact for 30 days. A Family Viewer added later cannot open that Introduction profile. |
| Withdrawal and expiry | Check viewer removal and a previously copied media URL. Pause one side on one test Introduction, then renew. The original Complete access stays closed. Repeat with a separate fixture for unpublish, liveness expiry and the 15-day response/30-day Complete boundaries. |
| Personal sharing | Open a synthetic candidate's personal link while signed out. It uses the personal disclosure and approval rules. |

The production smoke tests reported on 7 November establish the basic
NAK-205/206 flow. Use the staging evidence here to verify the two-agency and
operational boundaries independently.

## Worker, delivery and recovery

The [14 November diagnosis](./engineering-loop/features/nak-207-brokerdesk-pilot-hardening.md#production-diagnosis-on-14-november-2026)
records the missing broker workflow configuration and the separate historical
mail backlog causing shared health to return HTTP 503. Follow its owner setup
and per-record recovery instructions before declaring production readiness.


- Run the existing **Broker Introduction Maintenance** job against a disposable
  stack or a configured staging equivalent. Confirm it records aggregate
  Introduction expiry and the new Family Viewer invitation scrub count. Seed
  an expired pending invitation in staging and observe both the rejected old
  link and a fresh invitation after the roster slot is released. Replay the
  job and confirm there is no duplicate audit event. A batch reporting 100
  scrubs is at the limit. Check the next successful run and backlog before
  admitting new agencies. The separate Family Viewer completion log is
  required. A missing-routine skip means this gate remains open.
- In staging, interrupt a worker run, observe monitoring, then resume and
  confirm the next batch recovers skipped work. Confirm the service-role
  credential is restricted to the approved environment and the workflow host
  guard points to that environment. Preserve existing no-store and no-referrer
  boundaries. Keep all credentials, contact details and URL fragments out of
  support records.
- Verify the candidate liveness-only workflow, signed provider decisions,
  recovery and retention using the
  [liveness decision](./identity-verification/liveness-only-decision.md).
  Verify Resend delivery to controlled inboxes with signed delivery evidence
  where enabled. A manual WhatsApp handoff is a sharing attempt, and email
  queueing is only intent. Use the
  [existing recovery policy](./operations/production-maintenance.md#relationship-mail-review)
  for a single failed or held notification after checking its current state.
- For production activation, use the protected
  [Production Database Deployment](https://github.com/nakshatraplatform/Nakshatra/actions/workflows/cd.yml)
  preview and apply sequence on the reviewed production revision after the
  PR #148 branch-routing cutover. Confirm the worker
  schedule and successful scheduled runs in its dedicated environment. Any
  shared production health or delivery incident stays on the existing operator
  path because that worker also serves personal VivIntro flows.

## Go/no-go

Use the [data architecture acceptance contract](./vivintrodesk-family-assisted-data-architecture.md#performance-acceptance-contract)
for the interactive and worker query-plan checks. Capture evidence in staging
at pilot scale and the planned growth workload. The local worker checks are
one part of that evidence.

Before admitting any real pilot workspace, record the reviewed workspace
allowlist, accountable operator, successful two-agency walkthrough, worker
and inbox evidence, current health and recovery drill, and reviewed query
plans. A failed privacy boundary, unresolved maintenance health, or missing
provider evidence keeps onboarding paused. Use the existing workspace
entitlement and consent controls to contain an incident, and verify affected
old links fail closed. Keep the pilot small enough for the operator to follow
each report to resolution.

During the pilot, watch invitation completion, Introduction response
completion, time to first share, delivery failures and unresolved access
reports. Record only role, opaque reference, time and safe outcome.
