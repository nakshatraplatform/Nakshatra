import { pathToFileURL } from "node:url";

const healthUrl = "https://www.vivintro.com/api/internal/production-health";
const counts = [
  "heldRelationshipNotifications", "horoscopeCleanupOverdue", "overdueQueued",
  "terminalFailures", "failedDelivery", "unresolvedDelivery", "repeatedDeferrals",
  "bounces", "complaints",
];
const flags = ["healthy", "enabled", "lastFailed", "configured", "retentionHealthy"];

/** Emit only known aggregate fields from the authenticated health response. */
export function healthSummary(value) {
  const result = {};
  if (!value || typeof value !== "object" || Array.isArray(value)) return result;
  for (const name of flags) {
    if (typeof value[name] === "boolean") result[name] = value[name];
  }
  for (const name of counts) {
    if (Number.isSafeInteger(value[name]) && value[name] >= 0) result[name] = value[name];
  }
  for (const name of ["expiryReminders", "emailDelivery", "guestViewing"]) {
    if (value[name] && typeof value[name] === "object" && !Array.isArray(value[name])) {
      result[name] = healthSummary(value[name]);
    }
  }
  return result;
}

export async function checkProductionHealth({ secret, fetchImpl = fetch, log = console.log }) {
  if (typeof secret !== "string" || secret.length < 32) {
    log("Maintenance health credential is missing");
    return false;
  }
  try {
    const response = await fetchImpl(healthUrl, {
      headers: { Authorization: `Bearer ${secret}` },
      redirect: "error",
      signal: AbortSignal.timeout(20_000),
    });
    const text = await response.text();
    let health;
    if (text.length <= 65_536) {
      try { health = JSON.parse(text); } catch { /* The HTTP result still fails closed. */ }
    }
    log(JSON.stringify({ httpStatus: response.status, ...healthSummary(health) }));
    return response.status === 200 && health?.healthy === true;
  } catch {
    log("Maintenance health could not be read");
    return false;
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  if (!(await checkProductionHealth({ secret: process.env.PRODUCTION_WORKER_SECRET }))) process.exitCode = 1;
}
