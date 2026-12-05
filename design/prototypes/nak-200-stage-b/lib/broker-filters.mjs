// Local demo search only. Production must query authorized published profile facts.
export const filterKeys = ["gender", "heightMin", "heightMax", "location", "education", "rashi", "nakshatra"];
export const retiredFilterKeys = ["diet", "manglik", "region", "marital", "visa", "community", "subCaste", "ageBand", "heightBand"];
export const genderOptions = [
  ["female", "Female"], ["male", "Male"], ["non_binary", "Non-binary"],
  ["other", "Other"], ["prefer_not_to_say", "Prefer not to say"],
];
export const educationOptions = [
  ["High School", "Secondary / high school"], ["Diploma/Associate Degree", "Diploma / associate degree"],
  ["Bachelor's Degree", "Bachelor’s degree"], ["Master's Degree", "Master’s degree"],
  ["Professional Specialization", "Professional qualification"], ["Doctorate", "Doctorate / PhD"],
  ["Other", "Other"], ["Prefer not to say", "Prefer not to say"],
];
export const rashiOptions = [
  ["mesha", "Mesha (Aries)"], ["vrishabha", "Vrishabha (Taurus)"], ["mithuna", "Mithuna (Gemini)"],
  ["karka", "Karka (Cancer)"], ["simha", "Simha (Leo)"], ["kanya", "Kanya (Virgo)"],
  ["tula", "Tula (Libra)"], ["vrishchika", "Vrishchika (Scorpio)"], ["dhanu", "Dhanu (Sagittarius)"],
  ["makara", "Makara (Capricorn)"], ["kumbha", "Kumbha (Aquarius)"], ["meena", "Meena (Pisces)"],
];
export const nakshatraOptions = [
  "Anuradha", "Ardra", "Ashlesha", "Ashwini", "Bharani", "Chitra", "Dhanishta", "Hasta",
  "Jyeshtha", "Krittika", "Magha", "Mrigashira", "Mula", "Punarvasu", "Purva Ashadha",
  "Purva Bhadrapada", "Purva Phalguni", "Pushya", "Revati", "Rohini", "Shatabhisha",
  "Shravana", "Swati", "Uttara Ashadha", "Uttara Bhadrapada", "Uttara Phalguni", "Vishakha",
].map((value) => [value, value]);
export const heightOptions = Array.from({ length: 37 }, (_, index) => {
  const inches = index + 48;
  const centimetres = inches * 254 / 100;
  return [centimetres.toFixed(2), `${Math.floor(inches / 12)}′${inches % 12}″ (${Math.round(centimetres)} cm)`];
});

export function heightInCm(value) {
  const cm = /^(\d+(?:\.\d{1,2})?)\s*cm$/.exec(value || "");
  if (cm) return Number(cm[1]);
  const feet = /^(\d)'([0-9]|1[01])"$/.exec(value || "");
  // Calculate integer hundredths first so equal bounds cannot drift by a fraction.
  return feet ? (Number(feet[1]) * 12 + Number(feet[2])) * 254 / 100 : null;
}
export function readFilters(params) {
  return Object.fromEntries(filterKeys.map((key) => [key, params.get(key) || ""]));
}
export function locationOptionsFor(customers) {
  return [...new Map(customers.filter((person) => person.locationKey)
    .map((person) => [person.locationKey, [person.locationKey, person.location]])).values()]
    .sort((a, b) => a[1].localeCompare(b[1]));
}
export function filterDefinitions(locations) {
  return [
    { key: "gender", label: "Gender", options: genderOptions },
    { key: "height", label: "Height range", options: heightOptions },
    { key: "location", label: "Current location", options: locations },
    { key: "education", label: "Highest qualification", options: educationOptions },
    { key: "rashi", label: "Rashi", options: rashiOptions },
    { key: "nakshatra", label: "Nakshatra", options: nakshatraOptions },
  ];
}
export function filterError(filters, locations) {
  for (const definition of filterDefinitions(locations)) {
    const keys = definition.key === "height" ? ["heightMin", "heightMax"] : [definition.key];
    if (keys.some((key) => filters[key] && !definition.options.some(([value]) => value === filters[key]))) {
      return "Choose a value from the list, or select Any.";
    }
  }
  return filters.heightMin && filters.heightMax && Number(filters.heightMin) > Number(filters.heightMax)
    ? "Maximum height must be the same as or greater than minimum height." : "";
}
export function matchesBrokerFilters(person, filters) {
  const height = heightInCm(person.height);
  return (!filters.gender || person.gender === filters.gender)
    && (!filters.heightMin || height !== null && height >= Number(filters.heightMin))
    && (!filters.heightMax || height !== null && height <= Number(filters.heightMax))
    && (!filters.location || person.locationKey === filters.location)
    && (!filters.education || person.qualification === filters.education)
    && (!filters.rashi || person.rashi === filters.rashi)
    && (!filters.nakshatra || person.nakshatra === filters.nakshatra);
}
export function activeFilterLabels(filters, locations) {
  return filterDefinitions(locations).flatMap((definition) => {
    if (definition.key === "height") {
      if (!filters.heightMin && !filters.heightMax) return [];
      const label = (key, fallback) => heightOptions.find(([value]) => value === filters[key])?.[1] || fallback;
      return [`Height: ${label("heightMin", "Any minimum")} to ${label("heightMax", "Any maximum")}`];
    }
    const label = definition.options.find(([value]) => value === filters[definition.key])?.[1];
    return label ? [`${definition.label}: ${label}`] : [];
  });
}
export function optionLabel(options, value) {
  return options.find(([key]) => key === value)?.[1] || "Not provided";
}
