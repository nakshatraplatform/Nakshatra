# VivIntroDesk Introduction workflow wireframe

2 December 2026. First design increment in the standalone VivIntro Matchmaking
Centre prototype. Standard scope. The existing MVP contract remains authoritative.

## Start here

Use the existing invitation and six-filter flows to reach pair review.
The broker’s first complete journey runs from **Create Introduction** through
two family shares and two independently recorded decisions. Review it on a
phone-sized screen before moving to the next slice.

| Moment | Broker sees | Candidate or family sees |
| --- | --- | --- |
| Pair reviewed | Create Introduction with both people in view | No Introduction yet |
| Created and active | Confirmation that both candidates can open it and sample email notices were queued. Two separate sharing actions. | Opposite Profile preview, including published horoscope when present. Approved Family Viewers have a read-only view. |
| Created but activation failed | Activation needs retry. The same Introduction remains open for recovery. | No profile access or notice |
| WhatsApp handoff | Agency-branded card, neutral message, private link and the instruction to select the correct family group in WhatsApp | The link opens the private review experience after sign-in |
| Share prepared or manually confirmed | A status for that family only | Profile access continues independently of the manual share |
| One Interested | The other response still needs attention | Contact details stay hidden |
| Both Interested with disclosure consent | Mutual interest and access end date | Full profile for candidates and eligible Family Viewers in the 30-day window |

The current demo uses separate candidate and family preview controls to show
these audiences. The actual shared link still needs a production handoff
based on verified identity. The sample WhatsApp preview has no audience
selection automation or live sending.

## Components and build order

1. Reuse the broker shell, profile cards, pair review, status badges, side-by-side
   family cards, modal and guest preview. Define clear actions, empty and
   failure states alongside each screen.
2. Review the next broker queues in Today. Prioritize To share, Follow up, and
   Recently closed. Group by the active next action before choosing queries or
   adding any stored state.
3. Review the candidate and Family Viewer handoff on mobile. Use one shared link
   whose actual assignment and disclosure come from the live server session.
4. Map accepted screen states to existing creation, activation, notification
   outbox, and profile read contracts. Specify retry and duplicate behavior.
   Use schema changes only for an evidenced gap after that mapping.

## Acceptance checks

- With a ready pair, creation opens both entitled preview surfaces and represents
  two queued notices before either manual WhatsApp action.
- An activation failure shows recovery on the same Introduction. Neither
  preview nor WhatsApp is actionable until retry succeeds.
- Closing a share preview changes neither family. Confirming a share updates
  only its side. The preview contains no personal profile details.
- The existing tests cover the independent replies and family view before
  and after mutual interest, expiry and forwarding. Run the prototype browser
  suite at desktop and narrow mobile sizes.

## Validation

The standalone browser walkthrough passed on 2 December, including the
new active, activation retry, and per-family sharing assertions. Its 33
viewport checks cover desktop and narrow mobile layouts. The browser made
no external requests. Focused prototype ESLint and whitespace checks passed.

Implementation is in the existing workspace state, Introduction detail,
and share modal. The notification confirmation is a simulation. The next
design review is the Today work list and the single-link family handoff.
