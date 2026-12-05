import { describe, expect, it, vi } from "vitest";
import { checkProductionHealth, healthSummary } from "../scripts/check-production-health.mjs";

const secret = "synthetic-health-secret-for-local-tests-only";

describe("production health diagnostics", () => {
  it("prints only known aggregate fields and keeps unhealthy HTTP responses failing", async () => {
    const payload = {
      healthy: false, enabled: true, heldRelationshipNotifications: 31,
      emailDelivery: { healthy: false, unresolvedDelivery: 2, recipient: "private@example.test" },
      guestViewing: { healthy: false, terminalFailures: 3, token: "private-token" },
      privatePayload: { secret }, lastSucceededAt: "private-test-text",
    };
    const log = vi.fn();
    const fetchImpl = vi.fn().mockResolvedValue(Response.json(payload, { status: 503 }));
    expect(await checkProductionHealth({ secret, fetchImpl, log })).toBe(false);
    expect(fetchImpl).toHaveBeenCalledWith("https://www.vivintro.com/api/internal/production-health",
      expect.objectContaining({ redirect: "error", headers: { Authorization: `Bearer ${secret}` } }));
    expect(JSON.parse(log.mock.calls[0][0])).toEqual({
      httpStatus: 503, healthy: false, enabled: true, heldRelationshipNotifications: 31,
      emailDelivery: { healthy: false, unresolvedDelivery: 2 },
      guestViewing: { healthy: false, terminalFailures: 3 },
    });
    expect(JSON.stringify(log.mock.calls)).not.toMatch(/private|synthetic-health/);
  });

  it("requires both a successful HTTP result and a true health flag", async () => {
    const log = vi.fn();
    for (const [status, healthy, expected] of [[200, true, true], [200, false, false], [503, true, false]] as const) {
      expect(await checkProductionHealth({
        secret, log, fetchImpl: vi.fn().mockResolvedValue(Response.json({ healthy }, { status })),
      })).toBe(expected);
    }
  });

  it("rejects missing credentials before making a request and hides transport errors", async () => {
    const log = vi.fn();
    const fetchImpl = vi.fn().mockRejectedValue(new Error("private-token"));
    expect(await checkProductionHealth({ secret: "", fetchImpl, log })).toBe(false);
    expect(fetchImpl).not.toHaveBeenCalled();
    expect(await checkProductionHealth({ secret, fetchImpl, log })).toBe(false);
    expect(JSON.stringify(log.mock.calls)).not.toContain("private-token");
  });

  it("fails closed on non-JSON and oversized responses without printing their body", async () => {
    const log = vi.fn();
    for (const body of ["private HTML", "x".repeat(65_537)]) {
      expect(await checkProductionHealth({
        secret, log, fetchImpl: vi.fn().mockResolvedValue(new Response(body, { status: 503 })),
      })).toBe(false);
    }
    expect(JSON.stringify(log.mock.calls)).not.toMatch(/private HTML|xxx/);
    expect(healthSummary({ healthy: "true", overdueQueued: -1, terminalFailures: Infinity })).toEqual({});
    expect(healthSummary(null)).toEqual({});
    expect(healthSummary([])).toEqual({});
  });
});
