# VivIntroDesk broker filters and profile-data contract

29 November 2026. The six approved broker filters are wired to published profiles in the application workspace. Pilot deployment and WhatsApp acceptance are tracked separately.
The [MVP contract](./vivintrodesk-mvp-contract.md) remains authoritative.
Scope: the broker's own authorized customer book. No cross-broker discovery.

## Decisions superseding the 18 November matching proposal

- Customers must complete the existing mandatory profile requirements. Reuse
  current publication/readiness validation rather than adding another checklist.
- Gotra is not a broker filter or a creation/compatibility decision factor.
  Same or missing paternal gotra never blocks an otherwise eligible Introduction.
  Customers review it, choose Interested or Not interested and may comment.
- The fictional VivIntro Matchmaking Centre demo uses Arya Vysya sample
  records. The customer book is scoped to its own workspace, and the six
  filters do not use community. Rahul retains his supplied public facts.
- Gender, height, current location, education, zodiac sign and Nakshatra are
  broker-selected search filters for this release. They are not new customer
  Must have rules and do not create a reciprocal compatibility engine.
- The owner confirmed the existing Moon sign (Rashi) field. Nakshatra remains
  the separate Birth star field. No new Sun-sign field or calculation.
- Existing customer preferences remain customer data for human review. This
  scope does not turn their narrative into automatic exclusions or delete it.
- Introductions remain deliberate broker actions. No scores, AI ranking,
  automatic horoscope interpretation or automatic Introduction sending.

The earlier reciprocal Must/Preferred/Any model, compulsory Arya Vysya gate
and 77 synthetic matching examples are historical, not current V1 acceptance.
See [the historical field proposal](./vivintrodesk-matching-fields-v1.md).

## Actual B2C form review

Reviewed against fetched main `7e31f49` on 29 November. The inspected worktree's
form/validation files match that main baseline. No B2C code was changed.

| Filter | Actual source and form control | Normalization recommendation |
| --- | --- | --- |
| Gender | `personal.gender`; dropdown and stored enum | Reuse stable values such as `female`/`male`. Preserve Other/Prefer not to say; never infer from name/photo |
| Height | `vitals.height`; required dropdown storing feet/inches | Derive numeric centimetres/inches for range queries from the stored value. Use exact conversion, not the rounded label: 5 ft 5 in = 165.10 cm |
| Current location | `personal.country_code`, `region_code`, `city_geoname_id`, `city` and `location_source`; autocomplete/manual controls | Reuse country/subdivision codes and confirmed city ID where present. Manual city text remains manual; use only a country/state-qualified exact or reviewed mapping, never a guessed global city identity |
| Education | `education.qualification_level`; dropdown with a bounded self-described option; `education.degree` is free text | Filter by highest qualification category first. Preserve degree/institution as display text; do not guess that arbitrary text means a Master's or invent degree-prestige ordering |
| Rashi | `astrology.rashi`; Moon sign dropdown and enum keys such as `mesha` | Reuse its canonical key; this field is confirmed. Do not calculate from DOB or relabel as a different astrological field |
| Nakshatra | `astrology.nakshatra`; Birth star dropdown with closed choices on new authoring | Reuse current choices. Preserve unsupported historical answers for display; any future spelling alias mapping must be explicit and reviewed |

For the first height-range UI, reuse the existing feet/inches choices and
compare total inches (or exact centimetres) internally. Do not use a rounded
centimetre label as the exact range boundary; a displayed 165 cm answer stores
5 ft 5 in, which converts to 165.10 cm.

The shared readiness checklist requires first/last name, adult DOB, gender,
marital status, valid dropdown height, country/state/city/ZIP-or-PIN, current
profession, short description and a shareable primary photo. Server publication
also checks readiness/consent/verification under its existing contract.
Education is Recommended; Rashi and Nakshatra are Optional. Therefore 'all
mandatory fields complete' does not mean every possible broker filter has a
value. No new B2C mandatory field is introduced by this contract.

## Finalized V1 filter controls

Exactly six groups, all defaulting to Any:

| Group | Control | Behavior |
| --- | --- | --- |
| Gender | Single selection using existing declared codes | Exact selected value, no inferred partner gender |
| Height range | Optional minimum and maximum using the existing 4 ft–7 ft choices | Inclusive, exact numeric comparison; one-sided bounds allowed; reversed ranges rejected |
| Current location | State and country plus city | Case-insensitive exact match on the stored city within the selected state and country; no distance or relocation inference |
| Highest qualification | One existing category | Exact category, no inferred degree hierarchy |
| Rashi | One existing canonical Rashi key | No compatibility calculation |
| Nakshatra | One existing birth-star choice | No compatibility calculation |

- Different selected groups combine with AND. Multiselect/OR is deferred.
- Changes apply only after Show profiles. Clear filters restores Any without changing
  profile facts. The list refreshes after the broker creates or revokes an Introduction.
- Defaults are Any; filters never edit a customer's saved profile.
- An empty optional value is not a match for a selected concrete value. With
  that filter cleared, the ready customer remains available for review.
- Missing optional education/astrology alone must not block Introduction creation.
- Only published facts permitted by Broker Standard may drive broker search.
  Draft edits must not change broker results before publication. Draft saves
  also synchronize candidate relational records, so those records cannot be
  treated as published facts without checking the publication source/version.
- A derived search projection is read-only and tied to a published version;
  it is not another profile to edit. Use current permission/readiness checks
  even if a derived index/cache has not yet refreshed.
- Search results are not a compatibility claim. The broker reviews profile
  preferences and chooses. Changing a search filter is not a consent override.

## Backend and database boundaries

Reuse current session, role/assignment, agency, permission-to-share, readiness,
active unordered pair, idempotency and pinned-version checks. Creation does not
acquire a default gotra or reciprocal-preference blocker under this scope.
Recheck authority and current publication state when creating an Introduction.

The customer detail screen loads the first 12 suggestions on the server.
The broker endpoint
`GET /api/v1/brokerdesk/workspaces/{workspaceRef}/customers/{relationshipRef}/profiles`
applies the selected filters and accepts an `after` relationship reference.
The read RPC looks ahead one row, uses an opaque reference for stable ordering,
and returns no count or compatibility score. Current Introduction pairs are
excluded under the existing active-pair rule. The existing creation RPC remains
authoritative for duplicate, consent, and publication changes after the list loads.

The location filter derives country from the selected subdivision and matches
the stored city label. Same-named places within one subdivision can both match,
and aliases are not resolved. This keeps the first broker control usable for
manually entered and structured legacy locations without querying a geocoding
provider. Canonical city selection is a follow-up if pilot results warrant it.

Cards show published name, age, profession or qualification, location and
height when present. A photo requires a clear hero in the published disclosure
manifest, current public visibility and a canonical thumbnail derived from
that hero's storage path. The authenticated endpoint checks the broker's
permissions and the customer's mandate again before returning image bytes.
Protected photos, contact fields and raw storage paths stay outside cards and
the search response.

The private Introduction URL provides a generic title and a preview image
with the company's trading/display name when an active share resolves. Both
WhatsApp caption and image use the same server-resolved brand. Preview crawlers
can fetch the card before anyone signs in. The preview image and caption
therefore contain the company name and sign-in instructions. Candidate names,
photos, age, job, location and Protected Contact belong in the authorized
VivIntro view. Forwarding the link cannot confer access.

## Source and validation evidence

Inspected `src/components/portfolio/BlueprintForm.tsx`, `LocationFields.tsx`,
`src/types/portfolio.ts`, `src/features/portfolio/{blueprint-options,readiness,
form-contract,authoring-choices,canonical-geography}.ts`, dashboard save and
publication readiness services, location contracts and database field validation.
Existing broad historical read schemas and bounded self-described answers are
intentional; dropdown appearance alone is not proof every stored answer is an enum.

Focused existing tests passed on 29 November: 100 tests across BlueprintForm,
portfolio form contract, authoring choices, readiness and location contract.
Command: `npx vitest run tests/portfolio-form-contract.test.ts tests/portfolio-readiness.test.ts tests/portfolio-authoring-choices.test.ts tests/blueprint-form.test.tsx tests/location-contract.test.ts --reporter=dot`.
This is form-review evidence, not a full application/database test run or a
working production filter engine.

## Demo and next step

The local 29 November demo now replaces all gotra cases with the six broker
filters and short display wording. Same/missing gotra passes creation when
company/readiness/duplicate checks pass. An optional customer response comment
is demonstrated as visible to that candidate and the authorized broker team,
not Family Viewers or the opposite candidate. Production comment-audience
changes are not implemented or authorized by this demo alone.

The standalone wireframes still simulate discovery. Use the authenticated broker customer detail screen for an end-to-end staging rehearsal. The [implementation record](./engineering-loop/features/broker-published-profile-discovery.md) captures verification, open checks, and release steps.
