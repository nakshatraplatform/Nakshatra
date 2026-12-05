// Run from the repository after installing its development dependencies.
// This exercises only the loopback-only fictional prototype, never live services.
import { chromium, expect } from "@playwright/test";
import { mkdir } from "node:fs/promises";
import path from "node:path";

const screenshotDir = process.env.DEMO_SCREENSHOT_DIR;
if (screenshotDir) await mkdir(screenshotDir, { recursive: true });
async function capture(name) {
  if (screenshotDir) await page.screenshot({ path: path.join(screenshotDir, `${name}.png`), fullPage: true });
}

const browser = await chromium.launch({ args: ["--disable-gpu"] });
const context = await browser.newContext({ viewport: { width: 1440, height: 1000 } });
const page = await context.newPage();
page.setDefaultTimeout(10_000);
const pageErrors = [];
const externalRequests = [];
await context.route("**/*", async (route) => {
  const url = new URL(route.request().url());
  if (url.protocol === "data:" || (url.origin === "http://127.0.0.1:3100")) return route.continue();
  externalRequests.push(`${url.origin}${url.pathname}`);
  return route.abort();
});
page.on("pageerror", (error) => pageErrors.push(error.message));
const base = "http://127.0.0.1:3100";

async function navigateFromLink(name, screen) {
  await page.getByRole("link", { name, exact: true }).click();
  await page.waitForURL((url) => url.searchParams.get("screen") === screen);
}

async function scenario(value) {
  await page.getByLabel("Review an access scenario").selectOption(value);
  await page.waitForURL((url) => url.searchParams.get("access") === value);
}

try {
  await page.goto(base);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("From first invitation to a family conversation");
  await expect(page).toHaveTitle(/VivIntro Matchmaking Centre/);
  await expect(page.getByLabel("Demo notice")).toContainText("VivIntro Matchmaking Centre");
  await expect(page.getByLabel("Demo notice")).toContainText("Filters use sample data. Sign-in, sharing and access are simulated");
  await expect(page.getByText("Saathi Matchmakers", { exact: true })).toHaveCount(0);
  await capture("agency-guide-desktop");
  // Prepared fictional scenario remains useful alongside the new Rahul journey.
  await page.goto(`${base}/?screen=matches&customer=bcr_6GvT8p`);
  await page.waitForURL("**screen=matches**");
  await page.getByRole("link", { name: "Review pair", exact: true }).first().click();
  await page.waitForURL("**screen=review**");
  await page.getByRole("button", { name: "Create Introduction", exact: true }).first().click();
  let dialog = page.getByRole("dialog");
  await expect(dialog.getByRole("button", { name: "Create Introduction", exact: true })).toBeDisabled();
  await dialog.getByRole("checkbox").check();
  await dialog.getByRole("button", { name: "Create Introduction", exact: true }).click();
  await page.waitForURL("**screen=introduction**");
  const introductionUrl = page.url();
  await expect(page.getByText("Two email notices queued in this demo.")).toBeVisible();
  await expect(page.getByRole("button", { name: "Record Aditi’s decision", exact: true })).toBeEnabled();
  await expect(page.getByText("Not shared", { exact: true })).toHaveCount(2);
  for (const mode of ["candidate", "family"]) {
    await navigateFromLink(`Preview ${mode} view`, mode);
    await expect(page.getByText("Profile preview", { exact: true })).toBeVisible();
    await expect(page.getByText(/Horoscope attachment/).last()).toBeVisible();
    await expect(page.getByText("Contact details are hidden", { exact: true })).toBeVisible();
    const respond = page.getByRole("button", { name: "Review and respond", exact: true });
    if (mode === "family") await expect(respond).toHaveCount(0);
    else await expect(respond).toBeVisible();
    await navigateFromLink("Back to broker view", "introduction");
  }
  // Native history follows review URLs and preserves the already active pair.
  await page.evaluate(() => window.history.pushState(null, "", "/?screen=family&intro=bir_N8pH4x&side=a"));
  await page.waitForURL("**screen=family**");
  await expect(page.getByRole("heading", { name: "Introductions for Aditi", exact: true })).toBeVisible();
  const createdRef = new URL(introductionUrl).searchParams.get("intro");
  await expect(page.getByText(`Introduction · ${createdRef.slice(-6)}`, { exact: true })).toBeVisible();
  await page.evaluate((href) => window.history.pushState(null, "", href), introductionUrl);
  await page.waitForURL("**screen=introduction**");
  await page.getByRole("button", { name: "Share on WhatsApp", exact: true }).first().click();
  const preview = page.getByRole("region", { name: "WhatsApp link preview" });
  await expect(preview).toContainText("VivIntro Matchmaking Centre");
  await expect(preview).not.toContainText(/Aditi|Rohan/);
  await expect(dialog.getByText("Choose the family group in WhatsApp and tap Send.")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.getByText("Not shared", { exact: true })).toHaveCount(2);
  await page.getByRole("button", { name: "Share on WhatsApp", exact: true }).first().click();
  await page.getByRole("dialog").getByRole("button", { name: "Share on WhatsApp", exact: true }).click();
  await expect(page.getByText("Not shared", { exact: true })).toHaveCount(1);
  await page.getByRole("button", { name: "Sharing actions", exact: true }).click();
  await page.getByRole("dialog").getByRole("button", { name: "I shared with this family", exact: true }).click();
  await expect(page.getByRole("region", { name: "Aditi Rao sharing" })).toContainText("Broker confirmed shared");
  await expect(page.getByRole("region", { name: "Rohan Iyer sharing" })).toContainText("Not shared");

  await page.getByRole("button", { name: "Record family update", exact: true }).first().click();
  dialog = page.getByRole("dialog");
  await dialog.getByLabel("Reported by").fill("Mother");
  await dialog.getByLabel("Private broker note (optional)").fill("Discuss this profile over the weekend.");
  await dialog.getByRole("button", { name: "Record family update", exact: true }).click();
  await expect(page.getByLabel("Customer decisions").getByText("Waiting for reply", { exact: true })).toHaveCount(2);
  await expect(page.getByText("Private note · Discuss this profile over the weekend.", { exact: true })).toHaveCount(2);
  await page.getByRole("button", { name: "Add family note", exact: true }).first().click();
  dialog = page.getByRole("dialog");
  await dialog.getByLabel("Private broker note (optional)").fill("Family asked for a call on Monday.");
  await dialog.getByRole("button", { name: "Record family update", exact: true }).click();
  await expect(page.getByText("Private note · Discuss this profile over the weekend.", { exact: true })).toHaveCount(1);
  await expect(page.getByText("Private note · Family asked for a call on Monday.", { exact: true })).toHaveCount(2);

  for (const name of ["Aditi", "Rohan"]) {
    await page.getByRole("button", { name: `Record ${name}’s decision`, exact: true }).click();
    dialog = page.getByRole("dialog");
    await expect(dialog.getByRole("button", { name: "Record Interested", exact: true })).toBeDisabled();
    await dialog.getByLabel("Who gave this decision?").selectOption({ label: name === "Aditi" ? "A parent authorized by the candidate" : "The candidate" });
    await dialog.getByLabel("How did they tell you?").selectOption("Phone call");
    await dialog.getByLabel("Private broker note (optional)").fill(`${name} agreed during the call.`);
    await dialog.getByRole("checkbox").check();
    await dialog.getByRole("button", { name: "Record Interested", exact: true }).click();
    await expect(page.getByRole("button", { name: `Record ${name}’s decision`, exact: true })).toBeDisabled();
    if (name === "Aditi") await expect(page.getByText("Both are interested", { exact: true })).toHaveCount(0);
  }
  await expect(page.getByText("Both are interested", { exact: true })).toBeVisible();
  await navigateFromLink("Preview family view", "family");
  await expect(page.getByText("Contact details are available", { exact: true })).toBeVisible();
  await expect(page.getByRole("button", { name: "Review and respond", exact: true })).toHaveCount(0);
  await scenario("expired");
  await expect(page.getByText("Contact details are available", { exact: true })).toBeVisible();
  for (const value of ["late", "removed", "paused", "renewed", "complete-expired"]) {
    await scenario(value);
    await expect(page.getByText(["removed", "paused"].includes(value) ? "This Introduction is unavailable" : "Profile access is closed", { exact: true })).toBeVisible();
    await expect(page.getByText("Contact details are available", { exact: true })).toHaveCount(0);
    if (["removed", "paused"].includes(value)) await expect(page.getByText("Rohan Iyer", { exact: true })).toHaveCount(0);
  }
  await scenario("forwarded");
  await expect(page.getByText("This Introduction is unavailable", { exact: true })).toBeVisible();
  await expect(page.getByText("Aditi Rao", { exact: true })).toHaveCount(0);
  await expect(page.getByText("Rohan Iyer", { exact: true })).toHaveCount(0);

  // A reload deliberately restores fixed fixtures, then check a non-mutual expiry.
  await page.goto(`${base}/?screen=family&intro=bir_N8pH4x&side=a`);
  await expect(page.getByText("Profile preview", { exact: true })).toBeVisible();
  await scenario("expired");
  await expect(page.getByText(/never as a rejection/)).toBeVisible();
  await page.goto(`${base}/?screen=candidate&intro=bir_F1sK7z&side=a&access=expired`);
  await expect(page.getByText(/never as a rejection/)).toBeVisible();
  await expect(page.getByText(/This family viewer was not eligible/)).toHaveCount(0);

  // A direct candidate response and an existing Interested response share one transition.
  await page.goto(`${base}/?screen=candidate&intro=bir_N8pH4x&side=a`);
  await page.getByRole("button", { name: "Review and respond", exact: true }).click();
  dialog = page.getByRole("dialog");
  await expect(dialog.getByRole("button", { name: "Interested", exact: true })).toBeDisabled();
  await dialog.getByRole("checkbox").check();
  await dialog.getByRole("button", { name: "Interested", exact: true }).click();
  await expect(page.getByText("Contact details are available", { exact: true })).toBeVisible();

  for (const width of [1440, 390, 320]) {
    await page.setViewportSize({ width, height: 900 });
    for (const screen of ["guide", "today", "customers", "matches", "review", "introduction", "candidate", "family"]) {
      await page.goto(`${base}/?screen=${screen}&intro=bir_N8pH4x&side=a`);
      await expect(page.getByRole("heading", { level: 1 })).toHaveCount(1);
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
      expect(overflow, `${screen} overflows at ${width}px`).toBe(false);
    }
  }
  await page.getByRole("button", { name: "Open prototype review controls", exact: true }).click();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).toHaveCount(0);
  await expect(page.getByRole("button", { name: "Open prototype review controls", exact: true })).toBeFocused();
  // Recover the saved pair on the same route, with no disclosure or manual sharing before activation.
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.getByRole("button", { name: "Open prototype review controls" }).click();
  await page.getByLabel("Simulate activation failure for the next Introduction").check();
  await page.getByRole("button", { name: "View workspace", exact: true }).click();
  await page.evaluate(() => window.history.pushState(null, "", "/?screen=matches&customer=bcr_6GvT8p"));
  await page.getByRole("link", { name: "Review pair", exact: true }).first().click();
  await page.getByRole("button", { name: "Create Introduction", exact: true }).first().click();
  dialog = page.getByRole("dialog");
  await dialog.getByRole("checkbox").check();
  await dialog.getByRole("button", { name: "Create Introduction", exact: true }).click();
  await page.waitForURL("**screen=introduction**");
  const savedUrl = page.url();
  await expect(page.getByRole("heading", { name: "Activation needs retry" })).toBeVisible();
  await expect(page.getByText("Two email notices queued in this demo.")).toHaveCount(0);
  await expect(page.getByRole("button", { name: "Share on WhatsApp", exact: true })).toHaveCount(0);
  await navigateFromLink("Preview family view", "family");
  await expect(page.getByText("This Introduction is unavailable", { exact: true })).toBeVisible();
  await navigateFromLink("Back to broker view", "introduction");
  await page.getByRole("button", { name: "Retry activation", exact: true }).click();
  await expect(page).toHaveURL(savedUrl);
  await expect(page.getByText("Two email notices queued in this demo.")).toBeVisible();
  await expect(page.getByRole("button", { name: "Retry activation", exact: true })).toHaveCount(0);
  await expect(page.getByRole("button", { name: "Share on WhatsApp", exact: true })).toHaveCount(2);
  await expect(page.getByText("Not shared", { exact: true })).toHaveCount(2);
  expect(pageErrors).toEqual([]);
  // The public profile reference alone cannot bypass the local readiness gate.
  await page.goto(`${base}/?screen=matches&customer=bcr_demoRahul`);
  await expect(page.getByRole("heading", { name: "This view is unavailable", exact: true })).toBeVisible();
  await page.goto(base);
  await navigateFromLink("Start Rahul’s invitation", "onboarding");
  await page.getByRole("button", { name: "Prepare demo invitation", exact: true }).click();
  await page.getByRole("button", { name: "Preview customer sign-in", exact: true }).click();
  await expect(page.getByRole("button", { name: "Allow sharing in this demo", exact: true })).toBeDisabled();
  await page.getByRole("checkbox").check();
  await page.getByRole("button", { name: "Allow sharing in this demo", exact: true }).click();
  await page.getByRole("button", { name: "Save demo profile review", exact: true }).click();
  await page.getByRole("button", { name: "Preview completed liveness step", exact: true }).click();
  // Browsing away preserves progress but still cannot make the unpublished profile eligible.
  await navigateFromLink("Back to customers", "customers");
  const rahulCard = page.locator("article").filter({ has: page.getByRole("heading", { name: "Rahul Gollapalli Ranganatha", exact: true }) });
  await expect(rahulCard.getByText("Needs details", { exact: true })).toBeVisible();
  await rahulCard.getByRole("link", { name: "Open customer", exact: true }).click();
  await navigateFromLink("Continue Rahul’s setup", "onboarding");
  await page.getByRole("button", { name: "Publish demo profile", exact: true }).click();
  await navigateFromLink("Open Rahul’s broker profile", "customer");
  await expect(page.getByRole("img", { name: "Authorized public portrait of Rahul Gollapalli Ranganatha", exact: true })).toBeVisible();
  await navigateFromLink("Find profiles", "matches");
  await expect(page.getByLabel("Demo filters")).toContainText("Gotra does not filter profiles or stop an Introduction");
  await page.getByRole("button", { name: "Filters", exact: true }).click();
  dialog = page.getByRole("dialog");
  await expect(dialog.getByRole("combobox")).toHaveCount(7); // Six groups; height has two ends.
  await expect(dialog.getByText(/gotra/i)).toHaveCount(0);
  await dialog.getByLabel("Gender", { exact: true }).selectOption("female");
  await dialog.getByLabel("Minimum height", { exact: true }).selectOption("157.48");
  await dialog.getByLabel("Maximum height", { exact: true }).selectOption("165.10");
  await dialog.getByLabel("Current location", { exact: true }).selectOption("IN|IN-TG|hyderabad");
  await dialog.getByLabel("Highest qualification", { exact: true }).selectOption("Bachelor's Degree");
  await dialog.getByLabel("Rashi", { exact: true }).selectOption("kanya");
  await dialog.getByLabel("Nakshatra", { exact: true }).selectOption("Hasta");
  await dialog.getByRole("button", { name: "Show profiles", exact: true }).click();
  await expect(page.locator("article")).toHaveCount(1);
  await expect(page.locator("article").getByRole("heading", { name: "Sravani K.", exact: true })).toBeVisible();
  await page.getByRole("button", { name: "Filters (6)", exact: true }).click();
  await page.getByRole("dialog").getByLabel("Nakshatra", { exact: true }).selectOption("Ashwini");
  await page.getByRole("dialog").getByRole("button", { name: "Show profiles", exact: true }).click();
  await expect(page.getByRole("heading", { name: "No people in this view", exact: true })).toBeVisible();
  await page.getByRole("button", { name: "Clear filters", exact: true }).click();
  await expect(page.locator("article").getByRole("heading", { name: "Nitya K.", exact: true })).toBeVisible();
  // Editing then dismissing the dialog does not apply its draft choices.
  await page.getByRole("button", { name: "Filters", exact: true }).click();
  await page.getByRole("dialog").getByLabel("Gender", { exact: true }).selectOption("female");
  await page.keyboard.press("Escape");
  await expect(page.locator("article").getByRole("heading", { name: "Rohan Iyer", exact: true })).toBeVisible();
  for (const width of [1440, 390, 320]) {
    await page.setViewportSize({ width, height: 1000 });
    await page.getByRole("button", { name: "Filters", exact: true }).click();
    expect(await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth), `filter dialog overflows at ${width}px`).toBe(false);
    await page.getByRole("dialog").getByLabel("Minimum height", { exact: true }).selectOption("177.80");
    await page.getByRole("dialog").getByLabel("Maximum height", { exact: true }).selectOption("165.10");
    await expect(page.getByRole("dialog").getByRole("button", { name: "Show profiles", exact: true })).toBeDisabled();
    await page.keyboard.press("Escape");
  }
  await page.setViewportSize({ width: 1440, height: 1000 });
  // Missing gotra does not block the creation review.
  await page.locator("article").filter({ has: page.getByRole("heading", { name: "Nitya K.", exact: true }) }).getByRole("link", { name: "Review pair", exact: true }).click();
  await page.getByRole("button", { name: "Create Introduction", exact: true }).first().click();
  await page.getByRole("dialog").getByRole("checkbox").check();
  await expect(page.getByRole("dialog").getByRole("button", { name: "Create Introduction", exact: true })).toBeEnabled();
  await page.keyboard.press("Escape");
  await navigateFromLink("All potential customers", "matches");
  // Same paternal gotra still permits creation; the candidate decides and comments.
  await page.locator("article").filter({ has: page.getByRole("heading", { name: "Kavya K.", exact: true }) }).getByRole("link", { name: "Review pair", exact: true }).click();
  await page.getByRole("button", { name: "Create Introduction", exact: true }).first().click();
  await page.getByRole("dialog").getByRole("checkbox").check();
  await page.getByRole("dialog").getByRole("button", { name: "Create Introduction", exact: true }).click();
  await page.waitForURL("**screen=introduction**");
  await page.getByRole("button", { name: "Share on WhatsApp", exact: true }).first().click();
  await page.getByRole("dialog").getByRole("button", { name: "Share on WhatsApp", exact: true }).click();
  await navigateFromLink("Preview candidate view", "candidate");
  await page.getByRole("button", { name: "Review and respond", exact: true }).click();
  await page.getByRole("dialog").getByLabel("Comment for your broker (optional)").fill("We have the same paternal gotra. I do not wish to continue.");
  await page.getByRole("dialog").getByRole("button", { name: "Not interested", exact: true }).click();
  await expect(page.getByText(/Your comment for the broker/)).toContainText("same paternal gotra");
  await navigateFromLink("Back to broker view", "introduction");
  await expect(page.getByText(/Customer comment/)).toContainText("same paternal gotra");
  await navigateFromLink("Preview family view", "family");
  await expect(page.getByText(/We have the same paternal gotra/)).toHaveCount(0);
  // Preserve setup while selecting the next pair from the broker's list.
  await page.evaluate(() => window.history.pushState(null, "", "/?screen=matches&customer=bcr_demoRahul"));
  await page.locator("article").filter({ has: page.getByRole("heading", { name: "Sravani K.", exact: true }) }).getByRole("link", { name: "Review pair", exact: true }).click();
  await page.waitForURL("**screen=review**");
  for (const width of [1440, 390, 320]) {
    await page.setViewportSize({ width, height: 1000 });
    expect(await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth), `gotra pair review overflows at ${width}px`).toBe(false);
    if (width === 390) await capture("rahul-sravani-review-mobile");
  }
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.getByRole("button", { name: "Create Introduction", exact: true }).first().click();
  await page.getByRole("dialog").getByRole("checkbox").check();
  await page.getByRole("dialog").getByRole("button", { name: "Create Introduction", exact: true }).click();
  await page.waitForURL("**screen=introduction**");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Rahul + Sravani");
  for (let count = 0; count < 2; count++) {
    await page.getByRole("button", { name: "Share on WhatsApp", exact: true }).first().click();
    await page.getByRole("dialog").getByRole("button", { name: "Share on WhatsApp", exact: true }).click();
  }
  for (const name of ["Rahul", "Sravani"]) {
    await page.getByRole("button", { name: `Record ${name}’s decision`, exact: true }).click();
    dialog = page.getByRole("dialog");
    await dialog.getByLabel("Who gave this decision?").selectOption({ label: "A parent authorized by the candidate" });
    await dialog.getByLabel("How did they tell you?").selectOption("WhatsApp");
    await dialog.getByRole("checkbox").check();
    await dialog.getByRole("button", { name: "Record Interested", exact: true }).click();
  }
  await expect(page.getByText("Both are interested", { exact: true })).toBeVisible();
  await expect(page.getByText("28 Dec 2026", { exact: true })).toBeVisible();
  await capture("rahul-sravani-mutual-desktop");
  await navigateFromLink("Preview candidate view", "candidate");
  await expect(page.getByText("Contact details are available", { exact: true })).toBeVisible();
  await navigateFromLink("Back to broker view", "introduction");
  await navigateFromLink("Preview family view", "family");
  await expect(page.getByText("Contact details are available", { exact: true })).toBeVisible();
  await expect(page.getByRole("button", { name: "Review and respond", exact: true })).toHaveCount(0);
  await navigateFromLink("Back to broker view", "introduction");
  await page.getByRole("button", { name: "Reset demo", exact: true }).click();
  await page.getByRole("dialog").getByRole("button", { name: "Keep reviewing", exact: true }).click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Rahul + Sravani");
  await page.getByRole("button", { name: "Reset demo", exact: true }).click();
  await page.getByRole("dialog").getByRole("button", { name: "Restart demo", exact: true }).click();
  await page.waitForURL("**screen=guide**");
  await navigateFromLink("Start Rahul’s invitation", "onboarding");
  await expect(page.getByRole("button", { name: "Prepare demo invitation", exact: true })).toBeVisible();
  for (const width of [1440, 390, 320]) {
    await page.setViewportSize({ width, height: 900 });
    expect(await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth), `onboarding overflows at ${width}px`).toBe(false);
  }
  expect(pageErrors).toEqual([]);
  expect(externalRequests).toEqual([]);
  console.log("PASS: creation activates both candidate views, activation retry preserves the pair, group share stays independent; six broker filters, exact range validation, Any/reset/cancel, same/missing gotra creation and private candidate comment; existing privacy, readiness, separate sharing, mutual/family and reset flows; 33 viewport checks; no external requests.");
  console.log(`Fictional created Introduction checked at ${new URL(introductionUrl).origin}. No external delivery or real authorization was tested.`);
} finally {
  await context.close();
  await browser.close();
}
