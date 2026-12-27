import { expect, test, type Page } from "@playwright/test";

/**
 * The gate, in a real browser.
 *
 * What matters here is not that the panel looks right but that the
 * practitioner's number is unreachable until the five questions are answered,
 * and that a disclosure stops the funnel instead of continuing it.
 */

const SITUATION =
  "My partner left in March for a colleague and has not spoken to me since.";
const OUTCOME =
  "To know whether there is anything left to save, and to stop waiting.";

/** Every assertion is scoped to the gate: the page talks about the same
 * services elsewhere, and a loose selector would pass on the footer. */
const gate = (page: Page) => page.getByTestId("gate").last();

async function answer(page: Page, text: string) {
  const field = page.locator("textarea[data-gate-focus]");
  await field.fill(text);
  await page.getByRole("button", { name: "Send" }).click();
}

async function choose(page: Page, label: string) {
  await page.getByRole("button", { name: label, exact: true }).click();
}

test.describe("the hero conversation", () => {
  test("no wa.me link exists anywhere until the questions are answered", async ({
    page,
  }) => {
    await page.goto("/");
    await expect(page.locator('a[href*="wa.me"]')).toHaveCount(0);
    await expect(page.getByText("Question 1 of 5")).toBeVisible();
  });

  test("walks the five questions and hands over a prefilled message", async ({
    page,
  }) => {
    await page.goto("/");

    await answer(page, SITUATION);
    await expect(page.getByText("Question 2 of 5")).toBeVisible();
    await choose(page, "Months");
    await choose(page, "Counselling or therapy");
    await choose(page, "A partner or ex");
    await answer(page, OUTCOME);
    await choose(page, "United Kingdom");
    await answer(page, "Marta");

    // The consent step, and nothing sent before it.
    await expect(page.locator('a[href*="wa.me"]')).toHaveCount(0);
    const consent = page.getByRole("button", {
      name: /Send what I have told you/,
    });
    await expect(consent).toBeVisible();
    await consent.click();

    const link = page.locator('a[href*="wa.me"]');
    await expect(link).toHaveCount(1);
    const href = await link.getAttribute("href");
    const body = decodeURIComponent(href!.split("?text=")[1]);
    expect(body).toContain("this is Marta writing from United Kingdom");
    expect(body).toContain(SITUATION);
    expect(body).toContain(OUTCOME);
    expect(body).toContain("What I have tried: Counselling or therapy");
    expect(body).not.toMatch(/guarantee/i);

    // One service named, with a "from" price and a range.
    const named = gate(page).getByRole("definition");
    await expect(named.filter({ hasText: "Love Spells" })).toBeVisible();
    await expect(named.filter({ hasText: "From $97" })).toBeVisible();
    await expect(gate(page)).toHaveAttribute("data-gate-status", "handoff");
  });

  test("a visitor who stops is never given the number", async ({ page }) => {
    await page.goto("/");
    await answer(page, SITUATION);
    await page.getByRole("button", { name: "Stop here" }).click();
    await expect(gate(page)).toHaveAttribute("data-gate-status", "nurture");
    await expect(gate(page).getByText(/No pressure at all/)).toBeVisible();
    await expect(page.locator('a[href*="wa.me"]')).toHaveCount(0);
    await expect(
      gate(page).getByRole("link", { name: /contact form/i })
    ).toBeVisible();
  });

  test("declining at the last step sends nothing", async ({ page }) => {
    await page.goto("/");
    await answer(page, SITUATION);
    await choose(page, "Months");
    await choose(page, "Nothing yet");
    await choose(page, "Just me");
    await answer(page, OUTCOME);
    await choose(page, "Ireland");
    await answer(page, "Aoife");
    await page.getByRole("button", { name: "Not now" }).click();
    await expect(gate(page)).toHaveAttribute("data-gate-status", "nurture");
    await expect(gate(page).getByText(/Nothing has been sent/)).toBeVisible();
    await expect(page.locator('a[href*="wa.me"]')).toHaveCount(0);
  });
});

test.describe("safeguarding", () => {
  test("a crisis stops the sale and shows a helpline", async ({ page }) => {
    await page.goto("/");
    await answer(
      page,
      "I have been thinking about suicide for weeks and cannot see a way out."
    );
    await expect(gate(page)).toHaveAttribute("data-gate-status", "care");
    await expect(gate(page).getByText("Where to get help now")).toBeVisible();
    await expect(page.getByRole("link", { name: "116 123" })).toBeVisible();
    await expect(page.locator('a[href*="wa.me"]')).toHaveCount(0);
    await expect(page.locator("textarea[data-gate-focus]")).toHaveCount(0);
  });

  test("a request to harm someone is declined, and the work offered changes", async ({
    page,
  }) => {
    await page.goto("/");
    await answer(
      page,
      "I want to punish him for what he did and make her suffer the same way."
    );
    await expect(gate(page).getByText(/injure or punish anyone/)).toBeVisible();
    await choose(page, "Months");
    await choose(page, "Nothing yet");
    await choose(page, "A partner or ex");
    await answer(page, "For them to feel what I felt.");
    await choose(page, "Germany");
    await answer(page, "Jan");
    await page.getByRole("button", { name: /Send what I have told you/ }).click();
    await expect(
      gate(page).getByRole("definition").filter({ hasText: "Protection Spells" })
    ).toBeVisible();
  });
});

test.describe("the panel", () => {
  test("opens from a service page and knows which page it was", async ({
    page,
  }) => {
    await page.goto("/curse-removal/");
    await expect(page.locator('a[href*="wa.me"]')).toHaveCount(0);
    await page
      .getByRole("button", { name: /Start a conversation/ })
      .first()
      .click();
    const dialog = page.getByRole("dialog", { name: "Talk to the practice" });
    await expect(dialog).toBeVisible();
    await expect(dialog.getByText(/You were reading about curse removal/)).toBeVisible();
  });

  test("closes on Escape and gives focus back", async ({ page }) => {
    await page.goto("/pricing/");
    await page
      .getByRole("button", { name: /Start a conversation/ })
      .first()
      .click();
    await expect(page.getByRole("dialog")).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(page.getByRole("dialog")).toHaveCount(0);
  });

  test("carries the conversation across a page change", async ({ page }) => {
    await page.goto("/");
    await answer(page, SITUATION);
    await page.getByRole("link", { name: "Prices" }).first().click();
    await page.waitForURL("**/pricing/");
    await page
      .getByRole("button", { name: /Start a conversation/ })
      .first()
      .click();
    const dialog = page.getByRole("dialog");
    await expect(dialog.getByText(SITUATION)).toBeVisible();
    await expect(dialog.getByText("Question 2 of 5")).toBeVisible();
  });
});

test.describe("the practice's copy is sent once per conversation", () => {
  /**
   * The one-send guard used to be a per-mount ref while the handoff state
   * persisted in sessionStorage, so finishing on one page and then opening
   * another with the inline gate posted the whole disclosure again.
   */
  test("navigating to a page with the inline gate does not re-send it", async ({ page }) => {
    const posts: string[] = [];
    await page.route("**/api/gate/lead", async (route) => {
      posts.push(route.request().url());
      await route.fulfill({ status: 200, body: JSON.stringify({ success: true }) });
    });

    await page.goto("/");
    await answer(page, SITUATION);
    await choose(page, "Months");
    await choose(page, "Counselling or therapy");
    await choose(page, "A partner or ex");
    await answer(page, OUTCOME);
    await choose(page, "United Kingdom");
    await answer(page, "Marta");
    await page.getByRole("button", { name: /Send what I have told you/ }).click();

    await expect(gate(page)).toHaveAttribute("data-gate-status", "handoff");
    await expect.poll(() => posts.length, { timeout: 5000 }).toBe(1);

    // The home page mounts the inline gate, so the handoff block remounts
    // with the restored state.
    await page.goto("/pricing/");
    await page.goto("/");
    await expect(gate(page)).toHaveAttribute("data-gate-status", "handoff");
    await page.waitForTimeout(800);

    expect(posts.length, "the disclosure was sent again on another page").toBe(1);
  });
});
