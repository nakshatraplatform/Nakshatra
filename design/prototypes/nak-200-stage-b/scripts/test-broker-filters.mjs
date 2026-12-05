import { test } from "node:test";
import assert from "node:assert/strict";
import { readFilters, filterDefinitions, filterError, heightInCm, heightOptions, matchesBrokerFilters, activeFilterLabels, locationOptionsFor } from "../lib/broker-filters.mjs";
import { customers, customerByRef, pairAssessment, isAssigned } from "../lib/sample-data.js";

const empty = readFilters(new URLSearchParams());
const sravani = customerByRef("bcr_demoSravani");
const kavya = customerByRef("bcr_demoKavya");
const nitya = customerByRef("bcr_demoNitya");
const rahul = customerByRef("bcr_demoRahul");
const locations = locationOptionsFor(customers.filter((person) => person.readiness === "ready"));
const filters = (values) => ({ ...empty, ...values });

test("exactly six filter groups; gotra and community are not filters", () => {
  assert.deepEqual(filterDefinitions(locations).map((item) => item.key), ["gender", "height", "location", "education", "rashi", "nakshatra"]);
});
test("Any includes a ready profile with missing optional answers", () => assert.equal(matchesBrokerFilters(nitya, empty), true));
test("gender uses declared codes", () => {
  assert.equal(matchesBrokerFilters(sravani, filters({ gender: "female" })), true);
  assert.equal(matchesBrokerFilters(sravani, filters({ gender: "male" })), false);
});
test("height conversion retains exact boundaries and rejects unsupported units", () => {
  assert.equal(heightInCm('5\'5"'), 165.1);
  assert.equal(heightInCm("165.10 cm"), 165.1);
  for (const value of ["165", "Not provided", '5\'12"', "invalid"]) assert.equal(heightInCm(value), null);
  assert.equal(matchesBrokerFilters(kavya, filters({ heightMin: "165.10", heightMax: "165.10" })), true);
  assert.equal(matchesBrokerFilters({ ...kavya, height: "165.11 cm" }, filters({ heightMax: "165.10" })), false);
});
test("height choice labels never become rounded query boundaries", () => assert.equal(heightOptions.find(([key]) => key === "165.10")[1], "5′5″ (165 cm)"));
test("all 37 existing height choices pass their exact inclusive equal bounds", () => {
  heightOptions.forEach(([bound], index) => {
    const inches = index + 48;
    const height = `${Math.floor(inches / 12)}'${inches % 12}"`;
    assert.equal(heightInCm(height), Number(bound), height);
    assert.equal(matchesBrokerFilters({ ...sravani, height }, filters({ heightMin: bound, heightMax: bound })), true, height);
  });
});
test("inverted or unsupported filter values are rejected", () => {
  assert.ok(filterError(filters({ heightMin: "177.80", heightMax: "165.10" }), locations));
  assert.ok(filterError(filters({ gender: "invented" }), locations));
  assert.ok(filterError(filters({ location: "unknown" }), locations));
});
test("location identities are country/state qualified", () => {
  assert.equal(matchesBrokerFilters(sravani, filters({ location: "IN|IN-TG|hyderabad" })), true);
  assert.equal(matchesBrokerFilters({ ...sravani, locationKey: "US|US-TX|hyderabad" }, filters({ location: "IN|IN-TG|hyderabad" })), false);
});
test("education uses qualification, not degree text or inferred hierarchy", () => {
  assert.equal(matchesBrokerFilters(sravani, filters({ education: "Bachelor's Degree" })), true);
  assert.equal(matchesBrokerFilters(sravani, filters({ education: "Master's Degree" })), false);
  assert.equal(matchesBrokerFilters({ ...nitya, education: "M.Sc" }, filters({ education: "Master's Degree" })), false);
});
test("Rashi and Nakshatra filter separately without deriving one from the other", () => {
  assert.equal(matchesBrokerFilters(sravani, filters({ rashi: "kanya", nakshatra: "Hasta" })), true);
  assert.equal(matchesBrokerFilters(sravani, filters({ rashi: "mesha" })), false);
  assert.equal(matchesBrokerFilters(sravani, filters({ nakshatra: "Ashwini" })), false);
});
test("selected optional filters exclude blanks; clearing includes them", () => {
  for (const entry of [{ rashi: "kanya" }, { nakshatra: "Hasta" }, { education: "Bachelor's Degree" }]) assert.equal(matchesBrokerFilters(nitya, filters(entry)), false);
  assert.equal(matchesBrokerFilters(nitya, empty), true);
});
test("all selected groups combine with AND; height counts as one group", () => {
  const all = filters({ gender: "female", heightMin: "157.48", heightMax: "165.10", location: "IN|IN-TG|hyderabad", education: "Bachelor's Degree", rashi: "kanya", nakshatra: "Hasta" });
  assert.equal(filterError(all, locations), "");
  assert.equal(matchesBrokerFilters(sravani, all), true);
  assert.equal(matchesBrokerFilters(kavya, all), false);
  assert.equal(activeFilterLabels(all, locations).length, 6);
});
test("same, missing or different gotra never affects Introduction eligibility", () => {
  for (const candidate of [kavya, nitya, sravani]) {
    assert.equal(pairAssessment(rahul, candidate, []).state, "ready");
    assert.equal(pairAssessment(candidate, rahul, []).state, "ready");
  }
});
test("company scope, readiness and unordered active-pair checks remain", () => {
  const outsider = { ...sravani, community: "Another community" };
  assert.equal(isAssigned(outsider, "Admin"), false);
  assert.equal(pairAssessment(rahul, outsider, []).state, "blocked");
  assert.equal(pairAssessment(rahul, { ...nitya, readiness: "invited" }, []).state, "blocked");
  assert.equal(pairAssessment(rahul, kavya, [{ a: kavya.ref, b: rahul.ref, state: "shared" }]).state, "blocked");
  assert.equal(pairAssessment(rahul, rahul, []).state, "blocked");
});
test("only fictional sample facts are adapted to the company; real astrology stays unknown", () => {
  assert.ok(customers.every((person) => person.community === "Arya Vysya"));
  assert.equal(rahul.rashi, "");
  assert.equal(rahul.nakshatra, "");
});
