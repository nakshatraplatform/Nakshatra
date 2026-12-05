# NAK-207 VivIntroDesk pilot readiness

Initial baseline `9f822b7`. Reconciled with `main` at `7e31f49` on 14 November 2026. Critical database maintenance change on
`security/nak-207-brokerdesk-pilot-hardening`.

## Release evidence

PR [#146](https://github.com/nakshatraplatform/Nakshatra/pull/146) delivered
NAK-205 and NAK-206. The [production database run](https://github.com/nakshatraplatform/Nakshatra/actions/runs/42412556198)
applied both migrations and verified 129 applied migrations with none
pending. [Vercel](https://vercel.com/nakshatra10/nakshatra/14E8PVyniyAtd1T8R7fzqR18UQCf)
reported a successful production deployment for the same revision. The
product owner reported that all five production smoke checks passed on
7 November 2026. This covers single and mutual responses, frozen viewer
access, pause and renewal, and the signed-out personal sharing check.

## Pilot hardening slice

The established broker maintenance worker now scrubs up to 100 expired,
unconsumed Family Viewer invitations per invocation. It retires the pending
viewer, frees the roster slot for a new invitation and records an audit
event without personal or token data. It retains terminal invitation
metadata for investigation. Active family grants and accepted or replacement
invitations remain governed by their original rules.

Candidate row locks use the same ordering boundary as the existing roster
commands. Busy candidates are skipped for the next batch. The worker
rechecks selected invitations before updating. The cleanup RPC requires service-role authority and returns only a count.
The existing worker calls it in a separate transaction after Introduction
maintenance to keep the lock sets independent.

The change belongs to the existing Broker Introduction Maintenance workflow,
which has a dedicated production environment. There are no new app routes,
changes to the personal sharing flow, or changes to shared maintenance
activation. See the [pilot runbook](../../broker-pilot-test-runbook.md) for
operator checks, recovery and criteria for admission.

## Production pilot gate remains open

As observed on 8 November 2026, the latest
[Broker Introduction Maintenance run](https://github.com/nakshatraplatform/Nakshatra/actions/runs/42430570825)
on `9f822b7` skipped its processing job. The latest
[Production Maintenance Health run](https://github.com/nakshatraplatform/Nakshatra/actions/runs/42438746745)
on that revision reported HTTP 503. The public run evidence does not
identify the failing health condition. Use the existing private operator
procedure to diagnose it. A successful database deployment and product
smoke test do not establish worker delivery or operational health.

The existing Introduction-expiry and notification sweeps keep their current
semantics. The 100-row cap applies to the new Family Viewer cleanup, not
those older sweeps. Before rollout, capture the remaining interaction and
worker plans at the documented pilot and growth workloads. Then complete
the two-agency staging, provider delivery, and recovery checks in the
runbook. Record an explicit operator go/no-go before admitting pilot agencies.

## Local validation

- Clean Supabase PostgreSQL 17 replay and generated public type comparison
  passed. All 2,275 pgTAP assertions across 75 files passed, along with the
  email integration and the existing concurrency suite. The Family Viewer
  concurrency check held a candidate lock and an invitation lock in separate
  sessions and verified that the next pass recovered skipped work.
- The real worker against disposable Supabase returned 100, then 1, then 0
  scrubs. A separate loopback HTTP check on the CI runtime (Node 26/Linux)
  verified the missing-RPC skip and fatal handling of authorization and
  malformed results. The Windows Node 24 harness had a process-exit
  assertion while simulating failure. The Linux runner passed the same check.
- The worker's selection query used the partial invitation expiry index
  followed by a 100-row limit on both 10,000 and 100,000 synthetic invitations.
  Each fixture included 101 expired invitations. These were local plans for
  the worker selector only. Hosted query budgets and the remaining pilot
  and growth query plans are still open.
- Lint, type checking, 1,989 unit tests, coverage (75 feature files and
  21 protected boundaries), the dependency audit and production build passed.
  The last full browser matrix passed for #146. This worker-only slice
  changed no browser runtime routes. Hosted CI remains a review gate.
- Independent review resolved the migration scope, account-deletion lock
  order and old-schema rollout findings. The review made no changes to
  production. This branch is local pending review.

## Production diagnosis on 14 November 2026

The branch was reconciled with `main` at `7e31f49`, preserving the personal
approved-file and mail recovery changes from PR #147. These observations came
from authenticated read-only health RPCs, aggregate SQL and an authenticated
GET of the production health endpoint.

| Signal | Observation | Interpretation |
| --- | --- | --- |
| Shared worker | Enabled, latest run completed successfully, no failed batch, retention fresh with zero overdue rows | The scheduler is operating |
| Relationship mail | 31 failed jobs, all `STALE_NOTIFICATION_REVIEW_REQUIRED` | Historical mail requires operator disposition |
| Delivery registry | Two October 21 records still `sent`, both with provider IDs and no matching signed receipts | Provider acceptance has no delivery receipt in this database |
| Guest mail | Three `DELIVERY_WINDOW_EXPIRED` terminal rows, two receipts and one approved-access message | The retry window closed before delivery |
| Broker worker | Repository enable variable absent and environment missing | Scheduled processing is skipped before its first step |
| Broker data | Zero Introductions, zero due expiry rows and zero broker notifications | Existing mail failures are outside the broker queue |
| Database history | Latest applied migration is `20261109120000` | PR #147's later personal-file migration and local NAK-207 cleanup are unapplied |

The authenticated endpoint returned HTTP 503 with mail configuration ready,
expiry-reminder health true, 31 held messages, two unresolved deliveries and
three guest terminal failures. Changing HTTP status or disabling these checks
would hide the recorded failures.

The investigation made no queue disposition, resend, grant or production schema
change. An attempt to configure the missing broker environment was rejected by
GitHub with HTTP 403, `Must have admin rights to Repository`. The owner chose
written setup instructions.

### Owner setup for the broker worker

1. In the repository settings, open **Environments**, create
   `broker-introduction-worker-production`, and under deployment branches
   choose selected branches with `production` as the only permitted branch once
   PR #148 is released to `production`. The prior release runs the job from
   `main` until that cutover.
2. Add environment secrets `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY`
   for the approved Nakshatra project. The URL is
   `https://xizzzczzhqzabcipbgep.supabase.co`. Use the existing server-only
   service-role credential from the approved project and save it directly in
   GitHub's secret field.
3. Under **Secrets and variables → Actions → Variables**, add the repository
   variable `BROKER_INTRODUCTION_WORKER_ENABLED=true`. It must be a repository
   variable because the workflow evaluates its job condition before the
   environment is entered.
4. Under **Actions → Broker Introduction Maintenance**, run the workflow on
   `production` after the PR #148 cutover. Confirm the job executes, uses the
   intended project and logs its
   aggregate Introduction result. After NAK-207 is merged and its migration
   applied, also require a Family Viewer scrub completion log. A
   missing-routine skip is evidence of a pending migration.
5. Observe the next scheduled run. To stop new broker runs, set the same
   repository variable to `false`. The dedicated job queues normal expiry
   notifications but does not send mail itself.

### Mail recovery decisions

Twenty-five of the 31 held messages point to currently rejected or closed
requests. Five point to new or approved requests, and one is a historical
publication message. All six held access-approval messages point to revoked
grants. These aggregates guide review and do not authorize bulk disposition.

Use a protected operator session to review each held notification reference.
For obsolete messages, the existing single-notification suppression RPC records
an operator disposition without claiming delivery. Its older allowlist does
not cover `interest_received` or `vivara_published`, so those three messages
need a separately reviewed B2C operator recovery path. Retrying an old
notification can contact real users and must follow the delivery policy.

Reconcile the two unresolved provider IDs against Resend records through the
operator account. Preserve the distinction between sent, delivered and
unknown. The three guest failures remain suppressed. A fresh request or
renewed approval uses the normal customer workflow with fresh intent rather
than replaying the old message.

Before any production apply, preview the entire pending migration list. The
already-merged PR #147 migration,
`20261109161700_signed_in_approved_portfolio_files.sql`, is pending independently
of NAK-207. Review that B2C deployment with its owner. The local NAK-207 migration
will become pending only after it is merged. Their ordering and review cannot
be inferred from the older #146 deployment.

### Safer watchdog diagnostics

`scripts/check-production-health.mjs` keeps the fixed authenticated GET,
20-second timeout and fail-closed status. It prints only known Boolean flags
and aggregate counts from an allowlist. Credential values, payloads,
addresses and provider identifiers are omitted. The existing workflow runs
this script so future failures explain which health category needs attention.
The tests cover healthy/unhealthy HTTP results, missing credentials, invalid
responses, transport errors and logging of private fields.

### Verification at the November baseline

On the `7e31f49` baseline, the clean database replay and generated-type
comparison passed with 2,288 pgTAP assertions across 75 files. All existing
database concurrency and local email integration gates passed. The complete
unit run passed 2,004 tests across 239 files, including the diagnostic
privacy and HTTP-status regressions. Lint, type checking, coverage and the
dependency audit and production build passed.

Independent review found no material issue in the watchdog or owner
instructions and confirmed that PR #147's runtime and migration source
remains preserved. The diagnostic output identifies known categories. Some
quota, retention or freshness failures still need protected operator
inspection.

This is a local correction pending review and deployment. The production
health endpoint remains unhealthy until the recorded mail failures are
reconciled. No provider delivery outcome has been fabricated or inferred.
