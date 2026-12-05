# VivIntro Matchmaking Centre · VivIntroDesk demo

The 29 November revision uses exactly six broker filters. Gotra is information
for customers to review, never a filter or creation gate. The fictional customer book uses Arya Vysya sample records for the existing
filter walkthrough. All other profile details remain local to the sample workspace.

Local responsive wireframe app preserved from Stage B and continued under
NAK-208. Product and design decisions, source references, component-system
rules, and validation are in [the NAK-208 UI contract](../../brokerdesk/nak-208-vivintrodesk-ui-contract.md).

The app uses local demo state and one broker agency. Rahul's public profile
and portrait are reused with his explicit permission; other people and all
mandates, verification events and Introductions are fictional. No live
authentication, Supabase, Resend or WhatsApp integration is called.

From this directory:

```powershell
npm ci
npm run dev
```

Open [the workflow guide](http://127.0.0.1:3100). For a compiled local preview, stop the development server first, run `npm run build`, then `npm run start`.

The initial screen is a six-step workflow guide. Start with **Start Rahul's
invitation** to prepare a fictional invitation, preview sign-in, accept the
demo mandate, review public portfolio details, preview liveness and publish.
Rahul stays ineligible until the final publication step. Continue from
**Open Rahul's broker profile → Find profiles → Review pair → Create
Introduction**. All broker, candidate and family scenarios belong to one sample
workspace named VivIntro Matchmaking Centre. No broker-to-broker
communication, real staff assignment or business verification is performed.

For prepared fictional examples, follow **Customers → Open
customer → Find profiles → Review pair → Create Introduction → Share separately
with each side → Record each decision**. Use a candidate or candidate-authorized
parent as the source, choose the conversation channel, and confirm disclosure
consent for Interested. No second in-app confirmation is required. An informal
family note stays separate from the final decision.

Use **Preview candidate view** and **Preview family view** inside Introduction
detail to see the same local scenario before and after mutual interest. The
family preview is read only. Switch between the two sides using the labelled
review controls. The access-scenario selector covers forwarded links, signed-out
viewing, expiry, mandate pause/renewal, viewer removal, and viewers added after
mutual interest. These are fictional scenarios, not real authentication or
authorization checks. Broker family setup shows counts and generic proposal
acknowledgements only, never roster identities or proposal history.

Direct links with initial sample data:

- [Broker Today](http://127.0.0.1:3100/?screen=today)
- [Rahul invitation/readiness walkthrough](http://127.0.0.1:3100/?screen=onboarding)
- [Introduction workspace](http://127.0.0.1:3100/?screen=introduction&intro=bir_N8pH4x)
- [Candidate preview](http://127.0.0.1:3100/?screen=candidate&intro=bir_N8pH4x&side=a)
- [Family preview](http://127.0.0.1:3100/?screen=family&intro=bir_N8pH4x&side=a)
- [Mutual family preview](http://127.0.0.1:3100/?screen=family&intro=bir_R5dV9q&side=a)
- [Forwarded link](http://127.0.0.1:3100/?screen=family&intro=bir_N8pH4x&side=a&access=forwarded)

Review controls switch
Admin/Advisor/Coordinator/Viewer and normal/loading/empty/error/long-text
examples. The sample scenario is fixed at 28 November 2026; it is not a live
clock. All changes reset on reload or through **Reset demo → Restart demo**.
Cancelling reset preserves the current review. Most portraits are placeholders;
Rahul's authorized public photo is held locally at
`public/demo/rahul-public-portrait.webp`. It was copied from the user-supplied
public profile on 17 November 2026. No signed storage URL or provider token is
stored in source. Protected contacts and unpublished fields are omitted. The
share example uses `.invalid`; no
email or WhatsApp message is sent.

This app has its own Next.js layout, Tailwind v4 configuration, dependency lock and Radix Dialog primitive. It imports no production services and installs no route into VivIntro. Component ownership:

- `components/workspace.jsx`: sample session, navigation, dialogs, role preview and lifecycle actions.
- `components/workspace-screens.jsx`: customer book/detail, Today, Introduction list/detail, Team and Settings.
- `components/matching.jsx`: pinned-reference discovery and shared responsive pair comparison.
- `components/record-response.jsx`: attested off-app broker decision form.
- `components/customer-onboarding.jsx`: controlled invitation, mandate, review, liveness and publication storyboard.
- `components/workflow-preview.jsx`: six-step guide and separate candidate/family viewing scenarios.
- `components/ui.jsx`: accessible controls, status badges, portraits, panels, dialogs, feedback and exception views.
- `lib/sample-data.js`: bounded synthetic data and proposed compatibility fixtures. Never reuse its client checks as production authorization or matching policy.
- `lib/demo-config.js`: agency display context, Arya Vysya company scope and fixed demo dates.
- `lib/broker-filters.mjs`: six filter groups, range/category checks and local evaluation.
- `components/broker-filters.jsx`: draft filter dialog; apply or cancel predictably.
- `app/globals.css`: exact named palette, font and motion tokens through Tailwind v4 `@theme`.

From the repository root, check the JavaScript prototype with the existing linter and explicit undefined-symbol checking:

```powershell
npx eslint design/prototypes/nak-200-stage-b/app/*.jsx design/prototypes/nak-200-stage-b/components/*.jsx design/prototypes/nak-200-stage-b/lib/*.js design/prototypes/nak-200-stage-b/lib/*.mjs design/prototypes/nak-200-stage-b/scripts/*.mjs design/prototypes/nak-200-stage-b/*.mjs --max-warnings=0 --rule 'no-undef: error'
```

With the preview server running and the repository development dependencies
installed, run the workflow checks from the repository root:

```powershell
node design/prototypes/nak-200-stage-b/scripts/check-workflows.mjs
```

This uses the repository's existing Playwright dependency. It checks the
fictional workflow, disclosure copy, closed-access screens and responsive
layouts. It does not exercise or certify production authorization.

No deployment, real matching decisions, external delivery or production readiness is established by this prototype.

## Filters and presentation

Start Rahul's invitation, allow sharing, review and publish the sample profile,
then open Find profiles. Choose any of these optional groups:

1. Gender
2. Height range (minimum/maximum, inclusive)
3. Current location (country/state-qualified city)
4. Highest qualification
5. Rashi (existing Moon sign)
6. Nakshatra (existing Birth star)

Groups combine with AND; Any leaves that group unrestricted. Optional blank
answers do not match a selected value, but remain available when that filter
is cleared. Show profiles applies choices; Escape discards unsubmitted changes.
No compatibility ranking or gotra processing runs.

Try Rahul with Kavya (same paternal gotra) or Nitya (gotra not provided): creation
is permitted after the normal review/readiness checks. In candidate preview,
choose Interested or Not interested and optionally comment for the broker.
The comment stays out of family/opposite previews. For a successful example,
share Rahul/Sravani separately and record two consented Interested decisions.
Candidate/family previews show Full profile and contact placeholders for 30 days.

Focused local rules check from the repository root:

```powershell
node --test design/prototypes/nak-200-stage-b/scripts/test-broker-filters.mjs
```

The [presenter script](../../../docs/vivintrodesk-broker-poc-brief.md#presenter-script-for-the-local-demo)
covers rehearsal. Set `DEMO_SCREENSHOT_DIR` to a local output directory for
optional workflow screenshots. The Chromium harness uses software rendering
for reliable Windows captures. No real messages/authentication/database calls.
