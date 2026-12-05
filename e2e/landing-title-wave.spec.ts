import { expect, test } from "@playwright/test";

test("section title fills on entry once and preserves its readable name", async ({ page }) => {
  await page.goto("/");
  const heading = page.locator("#vivara-heading");
  await expect(heading).toHaveAccessibleName("Why we call it a Vivara");
  await heading.evaluate(el => el.scrollIntoView({ block: "center", behavior: "instant" }));
  await expect(heading).toHaveCSS("background-image", /linear-gradient/);
  // A gradient can be present even if its fill edge never travels across the letters.
  await expect.poll(() => heading.evaluate(el => {
    const edge = parseFloat(getComputedStyle(el).getPropertyValue("--landing-wave-edge"));
    return edge > 0 && edge < 100;
  }), { intervals: [50] }).toBe(true);
  await expect(heading).toHaveAccessibleName("Why we call it a Vivara");
  await expect(heading).toHaveCSS("background-image", "none");
  await page.locator("#top").evaluate(el => el.scrollIntoView({ behavior: "instant" }));
  await heading.evaluate(el => el.scrollIntoView({ block: "center", behavior: "instant" }));
  await expect(heading).toHaveCSS("background-image", "none");
});

test("reduced motion renders section titles in their final color", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/#vivara");
  const heading = page.locator("#vivara-heading");
  await expect(heading).toBeInViewport();
  await expect(heading).toHaveCSS("background-image", "none");
  await expect(heading).not.toHaveCSS("-webkit-text-fill-color", "rgba(0, 0, 0, 0)");
});
