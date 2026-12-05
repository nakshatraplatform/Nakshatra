import { readFileSync } from "node:fs";
import { expect, it } from "vitest";

it("checks and alerts on production even when the dispatcher enable variable is absent", () => {
  const workflow = readFileSync(".github/workflows/production-health.yml", "utf8").replace(/\r\n/g, "\n");
  const health = workflow.split("  health:\n")[1]?.split("\n  alert:")[0];
  const alert = workflow.split("\n  alert:\n")[1];
  expect(health).toContain("    if: ${{ github.ref == 'refs/heads/production' }}");
  expect(alert).toContain("    if: ${{ always() && github.ref == 'refs/heads/production' && needs.health.result != 'success' }}");
  expect(workflow).not.toContain("vars.PRODUCTION_WORKER_ENABLED");
  expect(health).toContain("    environment: production");
  expect(health).toContain("run: node scripts/check-production-health.mjs");
  const checker = readFileSync("scripts/check-production-health.mjs", "utf8");
  expect(checker).toContain("https://www.vivintro.com/api/internal/production-health");
  expect(workflow).not.toContain("/api/internal/production-maintenance");
  expect(checker).toContain("secret.length < 32");
  expect(checker).toContain("response.status === 200 && health?.healthy === true");
  expect(health).not.toContain("continue-on-error");
});
