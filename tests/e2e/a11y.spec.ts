import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";
import {
  choose,
  openBookingForm,
  openExtras,
  openNotes,
  resetWorld,
} from "./support/helpers";

test.beforeEach(resetWorld);
test.setTimeout(60_000);

// react-day-picker announces full dates on buttons that show only the day number.
const KNOWN = new Set(["label-content-name-mismatch"]);

// White on Messenger Blue is 4.1:1. The color belongs to the partner brand.
const MESSENGER = 'a[href*="messenger.com"], a[href*="m.me"]';

async function scan(page: Page, label: string) {
  const results = await new AxeBuilder({ page })
    .exclude(MESSENGER)
    .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
    .analyze();
  const blocking = results.violations
    .filter(
      (v) =>
        (v.impact === "serious" || v.impact === "critical") && !KNOWN.has(v.id)
    )
    .map((v) => `${v.id}: ${v.nodes[0]?.target.join(" ")}`);
  expect(blocking, label).toEqual([]);
}

test("public pages have no serious accessibility problems", async ({
  page,
}) => {
  for (const url of [
    "/",
    "/faq",
    "/get-your-price",
    "/privacy",
    "/admin/login",
  ]) {
    await page.goto(url);
    await scan(page, url);
  }
});

test("the booking form, its dialogs and the calendar have none", async ({
  page,
}) => {
  await openBookingForm(page);
  await scan(page, "form");
  const extras = await openExtras(page);
  await scan(page, "extras dialog");
  await extras.getByRole("button", { name: "Done" }).click();
  const notes = await openNotes(page);
  await scan(page, "notes dialog");
  await notes.getByRole("button", { name: "Done" }).click();
  await choose(page, "Day", /Choose a date/);
  await scan(page, "calendar");
});

test("the estimate details have none", async ({ page, isMobile }) => {
  test.skip(!isMobile, "The estimate bar is not on wide screens");
  await openBookingForm(page);
  await page.getByRole("button", { name: /Your estimate/ }).click();
  await expect(
    page.getByRole("dialog", { name: "Your estimate" })
  ).toBeVisible();
  await scan(page, "estimate details");
});
