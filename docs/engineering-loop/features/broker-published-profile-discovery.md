# Published broker profile discovery

29 November 2026. Implemented in the VivIntroDesk worktree. Refer to the
[broker filter and profile-data contract](../../vivintrodesk-matching-criteria-contract.md)
for the accepted product rules.

## Flow

1. A broker opens a customer and sees suggested profiles when the customer
   has a ready published portfolio and a current mandate for the broker.
2. The broker can narrow the list by Gender, Height range, Current location,
   Highest qualification, Rashi, and Nakshatra. Profiles must satisfy every
   selected filter. Clear filters returns to Any.
3. The broker chooses a card and creates an Introduction. The existing
   creation transaction checks both candidates, the company's permissions,
   current mandates, published versions, and pairs already in progress.
4. The broker opens Introduction actions, activates the link, and chooses
   Share on WhatsApp. The caption and preview use the agency's public brand.
   The family signs in to see candidate details and respond.

## Access and performance

- Profile search reads the authorized company's active customer book. The
  query uses published portfolio facts and reuses current readiness, assignment,
  entitlement, and mandate checks. Drafts have no effect until publication.
- Twelve profiles are returned per page with an opaque relationship cursor.
  Filtering and exclusion of an active Introduction pair happen before
  rendering. All approved filters are optional and independent of gotra.
- Photo cards reserve layout space and load thumbnails lazily. An authenticated
  image request checks the source and target scope again, then returns only a
  clear, currently public hero from the published manifest. The thumbnail must
  belong to that hero. Profiles with other photo settings use a placeholder.
- The WhatsApp crawler sees the agency display name and a sign-in prompt. It
  can retrieve a generic preview for an unavailable link. Candidate disclosure
  happens in the authenticated Introduction. The response is non-indexable
  and no-store. WhatsApp may retain a preview already fetched.
- The existing readable personal link, guest access, editor and publication
  use the same files and contracts on main. This work introduces no separate
  broker copy of the profile.
- Qualified city text is compared exactly within the state and country.
  Future city disambiguation can use a canonical city picker if needed.
  Before expanding beyond pilot-sized books, capture plans on representative
  customer counts and selective filters to decide whether to add an index.

## Release

Deploy the discovery migration before serving this screen in staging. Use two
test companies and sample portfolios to rehearse account activation, filtering,
photo visibility, Introduction creation, forwarded-link handling and revocation.
Check the preview in actual WhatsApp on one phone before the broker demo. The
local browser test verifies the metadata and generated image independently of
WhatsApp's preview cache.

The worktree already contained unrelated pilot readiness and demo edits. Keep
those separate when preparing the broker discovery review. The existing Next.js
16.4.3 pin is affected by the
[November 2026 security release](https://nextjs.org/blog/november-2026-security-release).
The upgrade belongs in a separately reviewed shared dependency change.

## Verification on 29 November

- Lint, type checking, and Git whitespace checks passed.
- The repository dependency audit passed its high/critical threshold. It
  reported 12 affected packages at moderate severity in the full audit.
- Full unit run passed across 240 files and 2,015 tests. Coverage checks
  passed for 77 feature files and 21 protected boundaries.
- Clean local Supabase replay and 2,307 pgTAP assertions passed. Generated
  public types matched the schema. The local email webhook and concurrency
  checks passed for readable links, approval/retry, Family Viewers, photo
  limits and retirement, and Introduction sharing and consent.
- The production build and 15 targeted Playwright checks passed in a separate
  scratch checkout with Next.js 16.4.5. This included the signed-out preview
  crawler and existing guest portfolio viewing across desktop, tablet and mobile.
- The checked-in Next.js 16.4.3 pin reported its security advisory during the
  production build and browser startup. The full hosted Playwright matrix and
  actual WhatsApp preview checks remain pending for the release candidate.
