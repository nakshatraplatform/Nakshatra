# VivIntroDesk family sharing and follow-up

Updated 29 November 2026 after the owner selected manual WhatsApp sharing.
The [MVP contract](./vivintrodesk-mvp-contract.md) governs consent and access.

## Manual sharing decision

Use the same WhatsApp composer handoff as personal VivIntro sharing. After
creating the Introduction, the broker chooses **Share on WhatsApp** for one
family, selects its existing group in WhatsApp and taps **Send** there. The
broker repeats this for the other family. VivIntro does not need a group
identifier, invite link, contact-list import or AiSensy integration. Record
sharing confirmation separately from opening the composer.

The screenshot is a reference for how clearly the group message should explain
the Introduction. Under the private broker sharing contract, the message and
link card can show the agency name, that a new Introduction is ready, and how
to review it. Candidate biodata, photos, birth and horoscope details and
Protected Contact stay in the authorized VivIntro view, because WhatsApp preview
crawlers and forwarded messages can reach people outside the intended group.
Authorized candidates and eligible Family Viewers can open the Broker Standard
Profile after signing in. The existing mutual-interest rule governs Complete
Portfolio and Protected Contact.

Sample composer text for the demo

> VivIntro Matchmaking Centre
>
> A new marriage introduction is ready for your family.
>
> Open the private VivIntro link to review the profile. You can reply in this
> group or respond in VivIntro if you are the candidate.
>
> [Private Introduction link]

The link card shows **VivIntro Matchmaking Centre**, **Private marriage
introduction**, and a sign-in prompt. Check the actual preview on a phone
using a sample Introduction. WhatsApp controls whether and when it renders
the link card, so the prepared message must make sense on its own.

Use sample data for the WhatsApp handoff in the demo. The
[WhatsApp Business Messaging Policy](https://whatsappbusiness.com/policy/)
covers business use and lists dating services as restricted. The public policy
does not establish how Meta would classify live matrimonial brokerage messaging. Confirm
that classification for live business use. App and email provide the
independent delivery path.

## Broker screens

| Screen or state | Broker sees | Primary action |
| --- | --- | --- |
| Customer is getting ready | Preparation status and what remains | Check profile status |
| Customer is ready | Suggested profiles with permitted photos and key published facts. Gender, height range, location, highest qualification, Rashi and Nakshatra are optional filters. | Review profile |
| Broker selects a prospect | Both named customers together inside the agency workspace | Create Introduction |
| Pair already has an open Introduction with this agency | Existing Introduction, wherever the broker started | Open Introduction |
| New Introduction | A separate row for each family with sharing and response status | Share on WhatsApp or Copy link |
| A family needs to reply | Who is waiting, last contact, response deadline and the existing reminder history | Record reply or follow up |
| Both sides are interested | Confirmation that access opened and when it ends | View status |
| Declined, expired or revoked | A clear closure reason and timeline | View history |

Open Introduction for an existing pair is a proposed convenience when the
broker is authorized to see the existing Introduction. Current discovery
excludes these pairs from the suggestion results. Keep them visible in the
existing Introduction history. The creation transaction remains the duplicate
guard when two employees act concurrently.

## One Introduction, two families

1. The broker picks one prospect and selects **Create Introduction**. The
   intended broker experience creates and activates the Introduction in one
   action, reusing the existing readiness, permission, and duplicate rules.
   On successful activation, the Introduction becomes visible in both
   candidates’ dashboards and the existing outbox queues a neutral email to
   each candidate. WhatsApp sharing is available after that success. If
   activation fails after creation, offer to retry that same Introduction
   rather than creating another or claiming that notices were queued.
2. The broker opens the prepared message for one family at a time. WhatsApp’s
   own picker handles group selection and sending. After sending, the broker
   can select **I shared with this family**. The other family’s manual sharing
   status changes only when the broker handles that side.
3. The family may call or reply in its existing conversation. The broker opens
   this Introduction, chooses the correct side and records Interested,
   Not interested, Needs time or Call back. An ambiguous “yes” or a reply
   without a clear Introduction remains a note until the broker clarifies it.
4. Final decisions can be recorded by an authorized broker when received from
   the candidate or a parent already authorized by that candidate for the
   decision. Interested requires the existing disclosure attestation.
   A Family Viewer can review but has no decision authority by default.
5. When both Interested responses include the required consent, the existing
   30-day Complete Portfolio and Protected Contact window opens for both
   candidates and the eligible family viewers covered by the frozen rules.
   The broker sees status and dates. The existing 15-day response window and
   revocation rules continue to apply.

Track sharing opened, broker confirmed sharing and customer responded as
separate events. If the broker opens WhatsApp then cancels or selects the wrong
group, the recipient check still protects the portfolio. Confirmation is
manual. Follow-up is scoped to one unanswered side. An expiry represents
No response where nobody made a final rejection.

## Provider research for a later release

[AiSensy’s Coexistence guide](https://m.aisensy.com/blog/whatsapp-coexistence-guide/)
says existing groups remain in the app and do not sync to Cloud API. The
[Meta Groups API](https://developers.facebook.com/documentation/business-messaging/whatsapp/groups/)
creates new invite-only groups for eligible Official Business Accounts. The
previously researched one-to-one [AiSensy template API](https://wiki.aisensy.com/en/articles/11501889-api-reference-docs)
remains a separate future feature.

## Build and test order

1. Reuse the [published profile discovery work](./engineering-loop/features/broker-published-profile-discovery.md),
   existing [Introduction action workspace](./engineering-loop/features/nak-204-introduction-action-workspace.md),
   and [notification outbox](./engineering-loop/features/nak-80-broker-introduction-notifications.md).
   The worktree already has the composer, manual per-family confirmation,
   and a branded preview route. The existing app activates on a separate step
   or on the first sharing action. Move the activation and notification trigger
   into the broker’s Create Introduction experience and show the two family
   actions immediately after success.
2. Surface the existing [broker response controls](./engineering-loop/features/nak-205-broker-recorded-responses.md)
   directly where staff follow up. Group dashboard work by Share, Follow up
   and Recently closed. These are views of existing state and deadlines.
3. In the guided demo, create a sample pair, prepare the two shares, record
   Needs time for one side, save two consented Interested responses and
   open the account views. Check duplicate handling, unauthorized forwarded
   access, incidental family feedback, expired and revoked links, unrelated
   agencies, and keyboard/mobile operation. Record staff effort to do the same
   tasks today and in the demo.
4. Verify that creating and activating a sample Introduction queues one notice
   for each candidate, that retrying activation creates no duplicate notices,
   and that cancelling the WhatsApp composer leaves both families’ manual
   share confirmations intact. Check the brand and fallback caption on a phone.

The published discovery and branded preview changes are currently in the local
worktree. This update records the approved manual flow and planned notification
timing. Phone verification and implementation of that timing are pending.
