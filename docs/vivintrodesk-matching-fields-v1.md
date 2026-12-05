# Historical matching proposal: fields, validation and acceptance

**Superseded on 29 November 2026. The entire proposal below is historical.**
Do not implement its reciprocal Must have engine or mandatory gotra gate for V1.
The current [broker filter contract](./vivintrodesk-matching-criteria-contract.md)
records the owner's replacement scope and the actual B2C form review. The old
77 fixtures are historical expectations, not the new filter acceptance suite.

18 November 2026 historical proposal:
The [criteria contract](./vivintrodesk-matching-criteria-contract.md) owns the
business decisions; this document defines the proposed field-level contract.
No schema, application form, API or matching logic is changed by this document.

## Confirmed product rules

- Customer-confirmed preferences are authoritative. Broker filters are temporary.
- A confirmed Must have mismatch in either direction blocks an Introduction.
- For the applicable Arya Vysya male/female pair, both paternal gotras must be
  confirmed and resolve to different identities. Missing/unresolved gotra blocks
  creation until confirmed. The broker cannot override this gate.
- The owner clarified that existing **Gotra** means **paternal gotra** in this
  product: `vitals.gotra` maps to paternal, while `astrology.maternal_gotra`
  stays maternal. No duplicate paternal field or paternal/maternal-choice prompt
  is needed. Confirm the actual value, not a role the product already defines.
- Family participation, consent and the 15/30-day clocks retain their existing
  contracts. Matching neither creates an Introduction automatically nor grants access.

## 1. Common types and ownership

| Type | Exact proposed contract |
| --- | --- |
| Importance | `must`, `preferred`, `any`; no implicit default on a submitted criterion |
| Fact quality | `known`, `missing`, `unresolved`, `undisclosed` |
| Fact envelope | `{ value, quality }`; `known` requires a valid non-null normalized value; other qualities require `value:null` |
| Criterion absent | Stored as `null`, meaning unset/unconfirmed; distinguish from explicit `{importance:"any"}` |
| `any` criterion | Contains only `importance`; reject retained bounds/codes/places |
| Range criterion | `{importance, minYears, maxYears}` or `{importance, minCm, maxCm}` for `must`/`preferred`; both bounds required in V1 |
| Category criterion | `{importance, acceptedCodes}` for `must`/`preferred`; 1–10 distinct active codes, no wildcards, no unknown/undisclosed acceptance code |
| Reference | Reuse current branded workspace/relationship/publication validators; do not add name/email identifiers |
| Confirmation | Server-owned `confirmedBy`, `confirmedAt`, source-publication reference and source kind; never accepted as browser authority |

All object shapes are strict: reject unknown keys. Normalize surrounding
whitespace for labels; never guess a numeric unit, identity or preference.
Client-supplied expected revisions are concurrency fences only.
Ordinary known facts come from the owner-controlled published source; known
means usable declared data, not independent identity or biography verification.
The server carries the current publication and provenance; brokers cannot
create those facts by submitting a candidate-shaped object.

**Source of truth:** canonical customer portfolio facts and customer-confirmed
structured preferences. A query projection is derived/read-only. Physical
tables/indexes remain the next design step, not a second editable profile.

## 2. Normalized server-side facts

These fields are internal evaluation inputs. They are not a public response
schema and cannot be supplied by a broker as facts about a customer.

| Field | Type / constraint | Existing source / normalization |
| --- | --- | --- |
| `relationshipRef` | Current `bcr` branded reference | Agency relationship; server resolves the candidate and authority |
| `portfolioVersionRef` | Current `pvr` branded reference | Current immutable published version |
| `ageYears` | Fact envelope, integer 18–120 | Derive from valid customer-supplied DOB at one server `asOfDate`; DOB stays private. Conflicting/invalid data is unresolved. A legacy declared age needs an applicable as-of date; never guess a birthday. |
| `heightCm` | Fact envelope, decimal 50.00–300.00, max 2 decimal places | `vitals.height`; explicit cm or validated feet/inches syntax only. One inch = 2.54 cm exactly; 5'5" = 165.10 cm. Reject ambiguous conversions as unresolved, not guessed cm. |
| `maritalStatus` | Fact envelope, marital code below | `personal.marital_status` |
| `diet` | Fact envelope, diet code below | `lifestyle.diet` |
| `smoking` | Fact envelope, smoking code below | `lifestyle.smoking` |
| `drinking` | Fact envelope, drinking code below | `lifestyle.drinking` |
| `currentLocation` | Fact envelope, country-qualified place below | Published coarse location; no address/postal-distance inference |
| `relocation` | Fact envelope, relocation intent below | Explicit relocation answer; unsupported narrative stays unresolved |
| `gender` | Fact envelope: `male`, `female`, `non_binary`, `other` | `personal.gender`; Prefer not to say is undisclosed, never inferred |
| `communityCode` | Fact envelope, active community-catalog code | `personal.community`; explicit Not applicable has a distinct known code, not Arya Vysya |
| `paternalGotra` | Gotra object below | `vitals.gotra`, defined as paternal by the owner |
| `maternalGotra` | Separate optional fact | `astrology.maternal_gotra`; never used as fallback for paternal |

Numeric bounds are technical normalization guards, not proof of legal
eligibility, age, height or identity. Existing readiness/eligibility policy
still applies. Liveness does not verify those facts.
Date input must be a real calendar `YYYY-MM-DD`, not merely a regex match;
future dates and unsupported age bounds are unresolved matching facts. Height
normalization initially recognizes the existing `5'5"` feet/inches format
(inches 0–11) or explicit `165.10 cm`. Bare unitless strings and unsupported
forms such as `5'12"` are unresolved; typed numeric `heightCm` already has an
explicit unit through its schema.

### Exact initial category codes

| Field | Accepted known codes / existing mappings |
| --- | --- |
| Marital status | `never_married` ← Single / Never married; `divorced`; `widowed`; `separated`; `married`. Preserve distinctions. This taxonomy does not authorize a legally ineligible Introduction or create a new marital-eligibility policy. |
| Diet | `vegetarian`, `non_vegetarian`, `vegan`, `flexitarian`, `pescatarian`, `lacto_ovo_vegetarian` |
| Smoking | `never`, `former`, `occasional`, `regular`; legacy `socially` remains a distinct supported legacy code, not Never |
| Drinking | `never`, `occasional`, `socially`, `regular` |

Prefer not to say → undisclosed; Will share later/blank → missing; unsupported
Other/self-described value → unresolved until explicitly mapped. Preserve
original text for owner review. Never collapse two Other answers into a match.
Category matching is explicit set membership: Vegetarian does not silently
accept Vegan or Flexitarian. The customer may select multiple accepted codes.

### Country-qualified place and relocation

`Place` is a strict tagged object:

- `{level:"country", countryCode}`;
- `{level:"subdivision", countryCode, subdivisionCode}`; or
- `{level:"city", countryCode, subdivisionCode, cityGeonameId}`.

Reuse existing country/region registries. Initially machine-evaluate only
supported IN/US references; unsupported countries remain visible for manual
review, with location-rule evaluation unresolved rather than misclassified.
Subdivision must belong to country, city to subdivision/country. City IDs are
positive integers resolved server-side. A display city name is not identity.

A country target accepts descendants in that country; subdivision accepts its
cities; city accepts that exact city ID. If required granularity is absent,
the result is unknown. A known different country is a definite mismatch.
Accepted places are an OR set: one confirmed match passes, all confirmed
non-matches fail, and otherwise an unresolved alternative leaves the result
unknown. Do not let an unknown alternative erase an established matching place.

Relocation intent is `{willingness:"yes"|"no"|"conditional", destinationScope:
"any"|"listed"|"unspecified", destinations:Place[]}`. `listed` requires 1–20
distinct places; other scopes require an empty array. `no` requires
`unspecified`. `conditional` is a discussion/unknown result when a move is
needed, never assumed yes. These are customer statements, not visa
or legal permission assessments.

## 3. Customer preference document

Server-owned metadata: `schemaVersion:1`, positive `revision`, canonical
candidate binding, source-publication version, `confirmationState` and
confirmation provenance. Draft edits do not replace effective published or
confirmed preferences. Activation must use the existing customer publication
boundary or a separately approved equivalent; no broker-owned write copy.

| Metadata field | Exact type / write owner |
| --- | --- |
| `schemaVersion` | Literal integer `1` |
| `revision` | Positive safe integer, assigned/incremented by server |
| `candidateBinding` | Internal candidate identity resolved from authenticated authority; omitted from public result |
| `sourcePortfolioVersionRef` | Current branded publication reference resolved by server |
| `confirmationState` | `unconfirmed` or `confirmed` |
| `confirmedAt` | RFC3339 UTC instant or null; required when confirmed |
| `confirmedBy` | Candidate-owner auth-user UUID resolved by server, or null when unconfirmed; never a broker assertion |
| `confirmationSourceRef` | Server-resolved confirmation/publication identifier, 1–80 characters, or null when unconfirmed; backed by the actual source record |

Proposed future activation command fields are exactly `schemaVersion`,
`expectedPreferenceRevision` (nonnegative safe integer; 0 for first creation),
`expectedPortfolioVersionRef` (branded reference, or null only when no publication
exists and the command is part of first publication), `criteria`,
`confirmPreferences:true`, and `idempotencyKey` (existing validator). Candidate
and workspace authority come from the live session and relationship, never
from an editable candidate ID. This body defines intention and stale-write
fences; the server supplies actual confirmation/version metadata. Draft saves
remain non-effective and require the existing draft boundary, not this command.
Null/zero expected values cannot bypass a current publication/preference
version. Confirmed metadata requires actor, timestamp and source evidence;
unconfirmed metadata keeps all three null. Every activated document is bound
to its real effective publication version, including the first one.

`criteria` has **all eight keys** below, each `null` or its specified criterion:

| Key | Non-null value for must/preferred |
| --- | --- |
| `age` | Range with integer `minYears`, `maxYears`, both 18–120 |
| `height` | Range with decimal `minCm`, `maxCm`, both 50.00–300.00 |
| `maritalStatus` | Category criterion using marital codes |
| `diet` | Category criterion using diet codes |
| `smoking` | Category criterion using smoking codes |
| `drinking` | Category criterion using drinking codes |
| `location` | `{importance, acceptedPlaces:Place[]}`; 1–20 distinct valid places |
| `relocation` | `{importance, destination:Place}`; explicit willingness to relocate to that place |

`any` has no extra fields. Range minimum <= maximum; endpoints are inclusive,
including a valid equal-endpoint range. No open-ended ranges in V1. Compare
exact decimals, not display-rounded values. At a strict 165.00 cm maximum,
165.10 cm is outside; the UI must display the difference rather than show both
as 165 cm. No automatic +/- age/height tolerance.

For `relocation.destination`: current residence inside the destination satisfies
the location requirement without requiring a move. Otherwise `yes` with
`destinationScope:any` or an explicit listed destination with a non-empty
intersection with the requested place satisfies it;
`no` is a mismatch; missing, conditional or unspecified willingness/destination
is unknown. A match says nothing about immigration or work eligibility.
For example, willingness to move to one city inside the requested country
satisfies that broad country requirement; two different known countries do not
overlap. Do not infer willingness to move merely from current residence.
Explicit `yes` with a resolved listed destination set having no overlap is a
mismatch; a country-only current fact is not enough to claim residence in a
particular city or subdivision.

Religion/community partner preferences, education/profession strict filters,
general astrology scores, income and private package fields are outside this
V1 preference object. The scoped paternal-gotra gate is server policy plus
confirmed facts, not a ninth editable preference that can be switched off.

**Write validation:** full replacement requires all eight keys to avoid
accidentally clearing an existing Must have through a partial form. Legacy
absence of a structured block hydrates to eight nulls, not eight Any values.
No silent range/free-text migration into confirmed strict preferences.
The future command must reuse current idempotency validation, carry expected
preference/publication fences, and require explicit candidate confirmation.
Reject unknown keys/codes, empty accepted sets, duplicates, invalid locations,
out-of-range numbers, null operands and server-owned metadata in user input.
This specifies a command contract, not a new endpoint or implemented schema.

## 4. Paternal-gotra gate

`paternalGotra` fields:

| Field | Constraint |
| --- | --- |
| `enteredText` | Nullable trimmed text, max 100 characters; retains the existing Gotra answer |
| `canonicalCode` | Nullable active vocabulary code; 1–64 ASCII characters matching `[a-z][a-z0-9_:.-]*`, resolved by server |
| `quality` | Common fact-quality enum; known requires an unambiguous canonical identity |
| `confirmationState` | `unconfirmed` or `confirmed` |
| `confirmedAt`, `confirmationSourceRef` | Server provenance, required when confirmed |
| `vocabularyVersion` | Server-owned 1–64 character version identifier, required when a canonical code is present; included in evaluation freshness |

The vocabulary records canonical labels, active identities and reviewed alias
relations. Lookup keys use Unicode NFC, surrounding/repeated whitespace
normalization and case-folding. Punctuation and transliteration equivalence
require explicit reviewed aliases, not automatic stripping or phonetic rules.
Exact case/spacing normalization is safe only within that reviewed
mapping. Never use fuzzy spelling, surname inference or an unreviewed
transliteration to decide identity. Unknown text is unresolved. Different raw
strings do not establish different identities; aliases sharing a canonical code
count as the same paternal gotra.

**No extra paternal-role confirmation:** the existing field's meaning is now
defined. Value confirmation is still required. Reuse an auditable owner
publication/confirmation of that same value where available; do not fabricate
confirmation times or actors during migration. Imported/unattributed records
and drafts remain unconfirmed. A new non-empty string is not self-confirming.
Confirmed gotra metadata requires non-empty entered text. Missing/undisclosed
values cannot be marked confirmed. Owner-confirmed text may still be unresolved
if no reviewed canonical mapping exists; it remains blocked in that case.

Applicability is a server result: `applies`, `not_applicable` or `unknown`.
The described rule applies when both declared communities are confirmed Arya
Vysya and the pair is the male/female case specified by the owner. Known facts
that disprove that scope make this rule not applicable; no global same-gotra
rule is added for other communities. Missing/undisclosed facts that prevent a
scope decision make applicability unknown.

For an applicable pair:

| Values | Result | Can create? |
| --- | --- | --- |
| Both confirmed, known and same canonical code | `PATERNAL_GOTRA_SAME` | No |
| Either missing, unresolved or unconfirmed | `PATERNAL_GOTRA_CONFIRMATION_REQUIRED` | No |
| Both confirmed, known and distinct | `PATERNAL_GOTRA_DIFFERENT` | This gate passes; all other gates still apply |

Maternal values, including equal maternal gotras, do not change this rule.
A corrected gotra or alias-vocabulary update invalidates outstanding evaluation
fences. Existing pinned Introduction grants are not silently rewritten; any
retroactive access consequence needs its own approved lifecycle rule.

**Unresolved applicability recommendation:** show Needs details and hold
creation rather than treating an unknown community/gender as a passed rule.
This conservative general applicability policy remains a draft detail, distinct
from the owner's confirmed missing-paternal-gotra rule. Do not deploy an
undisclosed-community policy until its customer experience is reviewed.

## 5. Evaluation and safe output

Evaluate eligibility first, then the applicable domain rule and both directions
of confirmed preferences. Null/unconfirmed preferences create a review warning,
not an inferred strict condition. For a confirmed Must have, a known mismatch
blocks; a missing required fact is Needs details with a proposed creation hold.
Preferred differences or unknowns remain reviewable. Explicit Any is not unknown.

| Result | Creation | Meaning |
| --- | --- | --- |
| `unavailable` | Denied | Actor/scope/readiness/mandate/privacy gate fails; return no counterpart identity or reasons |
| `already_introduced` | Denied | Authorized same-agency active pair exists; may link only that agency's authorized Introduction |
| `outside_requirements` | Denied | Known confirmed Must have or applicable paternal-gotra mismatch |
| `needs_details` | Held | Missing mandatory evidence or unresolved applicability; no claimed pass |
| `needs_review` | Allowed only if all mandatory gates passed | Unset/unconfirmed preferences or flexible differences/unknowns; no compatibility claim |
| `within_requirements` | Allowed only if all mandatory gates passed | All applicable confirmed requirements satisfied, without flexible differences |

Precedence: unavailable → existing pair → known hard mismatch → missing hard
evidence → flexible/unset review → within requirements. Keep all eligible safe
reasons, even when the dominant group is a known mismatch. No percentages or
weights. All-Any confirmed preferences may be Within requirements with the
explanation No partner preferences specified, never 100% compatible.

Each result binds `policyVersion`, `vocabularyVersion`, `asOfDate` (server UTC
date), both publication/preference revisions and permitted reason codes.
Age is whole calendar years at that date. For February 29 births, this V1
calendar comparison increments on March 1 in a non-leap year, consistent with
the existing UTC birthday comparison; no legal-age certification is implied.
Preference reasons identify `criterion`, `direction` (`a_to_b` / `b_to_a`),
`outcome` (`pass`, `mismatch`, `unknown`, `not_evaluated`) and effective importance.
Domain reasons have no directional preference owner. The safe response omits
private source text, dates of birth, internal IDs and confirmation actors.
Show comparison bounds only if the authorized projection permits them.

The proposed reason union is strict:

- Preference reason: `kind:"preference"`, one of the eight criterion keys,
  `direction`, `outcome`, `importance` and a controlled code
  (`PREFERENCE_MATCH`, `PREFERENCE_MISMATCH`, `PREFERENCE_FACT_UNKNOWN`,
  `PREFERENCE_UNCONFIRMED`, or `NO_PREFERENCE`). Any uses `not_evaluated`.
- Domain reason: `kind:"domain"`, `rule:"arya_vysya_paternal_gotra_v1"`,
  `outcome` and one of the paternal-gotra/applicability codes shown above.
  Omit preference direction/importance; callers cannot supply this rule result.
- At most one aggregated reason per criterion/direction plus one gotra-domain
  reason: maximum 17 reasons per authorized row. Platform denial returns none.

Full preference-write, normalizer and matching-response runtime validators are
future work. The JSON examples specify expectations rather than importing
production schema or weakening existing endpoint validation.

Sort by result group, normalized display name and opaque relationship reference.
Default page size 25, maximum 50; bind cursors to source/policy/filter context.
Creation rechecks current facts, date, policy/vocabulary, versions, consent,
mandates, readiness and unique pair atomically. An old client or direct create
request cannot bypass the same new rule once enforcement is activated.

## 6. Acceptance examples and remaining inputs

| Example IDs | Given | Expected |
| --- | --- | --- |
| G02 | Both applicable Arya Vysya profiles have the same confirmed paternal identity | Block, regardless of numeric preference alignment |
| G03–G05 | Either paternal value is missing, unresolved or unconfirmed | Block until confirmed; maternal details do not substitute |
| G06–G07 | Two spellings/letter cases resolve to the same reviewed identity | Block as the same gotra |
| G01, G10 | Different confirmed paternal identities; maternal identities equal or missing | Paternal gate passes; all other requirements still apply |
| P04 | B is in A's age range, but A is outside B's Must have age range | Block for the reverse-direction mismatch |
| P09–P10 | Height is 165.10 cm; maximum is 165.00 versus 165.10 | First blocks; exact inclusive second boundary passes |
| P05, P15 | Only a Preferred criterion differs or is unknown | Keep for discussion; do not invent a compatibility score |
| L02 | Same display city label but a different country/identity | Do not match by city name |
| C01–C03 | Publication, preferences or gotra vocabulary changes after shortlist | Refresh and re-evaluate before creation |

The [acceptance fixtures](./contracts/vivintrodesk-matching-v1.acceptance.json)
are proposed expected outcomes, not results from an implemented matcher. Their
gotra identities and aliases are synthetic test data, not a real cultural catalog.
The real reviewed canonical/alias list must come from an accepted domain source
and the first broker's review. Do not promote test codes to production.

Before implementation, review this proposed exact schema and resolve the
flagged general unknown-applicability and strict-unknown details. Then design
physical storage, projections, API compatibility and query plans. Reintroduction
after Decline/90-day cooling remains a separate reconciled lifecycle decision;
ordinary No response does not become rejection. Preserve B2C compatibility.

## Specification verification, 18 November

- Recorded 77 static examples: 40 evaluations, 14 normalizations, 13 invalid
  input fragments and 10 creation/recheck scenarios.
- JSON parsing, unique IDs, proposal-ID references, all replace-path targets,
  complete eight-key base criteria, result shapes, Markdown JSON and local
  document links passed structural checks. Scoped `git diff --check` passed.
- Outcomes were reviewed against this specification but no matcher was run.
  These fixtures must become executable tests when implementation begins.
- This increment changes only documents/acceptance fixtures. No form, runtime
  validator, database migration, profile or production data was modified. Full
  application/database/browser tests were not rerun for this documentation step.
