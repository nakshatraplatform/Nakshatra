import { expect, test } from "@playwright/test";

test("the lifecycle rail follows its bead in both layouts and reveals all stages with reduced motion", async ({ page, isMobile }) => {
  await page.goto("/#control");
  const rail = page.locator("#control");
  const steps = rail.locator("li[data-reached]");
  for (const width of [1440, 390]) {
    await page.setViewportSize({ width, height: 900 });
    const horizontal = width === 1440 && !isMobile;
    await expect(rail).toHaveAttribute("data-rail", horizontal ? "horizontal" : "vertical");
    await rail.evaluate(el => window.scrollBy({ top: el.getBoundingClientRect().bottom, behavior: "instant" }));
    await expect(steps).toHaveCount(4);
    await rail.evaluate(el => window.scrollBy({ top: el.getBoundingClientRect().top - innerHeight, behavior: "instant" }));
    await expect(steps).toHaveCount(horizontal ? 0 : 1);
  }
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(rail).not.toHaveAttribute("data-rail", /.+/);
  for (const visual of await rail.locator("article > div:last-child").all()) {
    await expect(visual).toHaveCSS("opacity", "1");
  }
});
