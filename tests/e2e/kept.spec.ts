import { expect, test } from "@playwright/test";

/**
 * The redesign's own safety net.
 *
 * Hallmark's `--kept` check compares the new source against a record of the
 * old one by matching literal strings in the markup. This redesign moved
 * routes into data arrays and form fields onto react-hook-form's `register`,
 * so those literals are gone from the JSX while every destination and every
 * field is still there at runtime. A static comparison cannot tell the
 * difference; this can, so it is the check that actually binds.
 *
 * Every route and field below is read from `.hallmark/before.json`, recorded
 * before a line of the redesign was written.
 */

const ROUTES = [
  "/",
  "/about/",
  "/binding-spells/",
  "/blog/",
  "/consultation/",
  "/contact/",
  "/curse-removal/",
  "/disclaimer/",
  "/faq/",
  "/love-spells/",
  "/money-spells/",
  "/pricing/",
  "/privacy-policy/",
  "/protection-spells/",
  "/spirit-blessings/",
  "/testimonials/",
  "/thank-you/",
  "/traditional-healing/",
  "/voodoo-spells/",
];

const CONTACT_FIELDS = [
  "name",
  "contactMethod",
  "contactValue",
  "situation",
  "honeypot",
];

test.describe("every route the old site had", () => {
  for (const route of ROUTES) {
    test(`${route} still answers`, async ({ page }) => {
      const response = await page.goto(route);
      expect(response?.status(), `${route} should be 200`).toBe(200);
      await expect(page.locator("h1")).toBeVisible();
    });
  }

  test("and every one is still linked from the site", async ({ page }) => {
    await page.goto("/");
    const hrefs = await page.locator("a[href^='/']").evaluateAll((nodes) =>
      nodes.map((n) => n.getAttribute("href"))
    );
    // /thank-you/ is reached after a form submission and is noindex, so it is
    // deliberately not in the navigation.
    const linked = new Set(hrefs);
    for (const route of ROUTES.filter((r) => r !== "/thank-you/")) {
      expect(linked.has(route), `${route} is not linked from the home page`).toBe(
        true
      );
    }
  });
});

test.describe("the contact form kept its wiring", () => {
  for (const page_ of ["/contact/", "/consultation/"]) {
    test(`${page_} posts the same five fields`, async ({ page }) => {
      await page.goto(page_);
      for (const field of CONTACT_FIELDS) {
        await expect(
          page.locator(`[name="${field}"]`).first(),
          `${field} is missing on ${page_}`
        ).toHaveCount(1, { timeout: 5000 });
      }
    });
  }

  test("/consultation/ keeps the anchor its old link pointed at", async ({
    page,
  }) => {
    await page.goto("/consultation/");
    await expect(page.locator("#consultation-form")).toHaveCount(1);
  });

  test("the form still reaches the API and reports the truth", async ({
    page,
  }) => {
    await page.goto("/contact/");
    await page.fill('[name="name"]', "Test Person");
    await page.fill('[name="contactValue"]', "+44 7700 900000");
    await page.fill(
      '[name="situation"]',
      "This is an end-to-end check of the contact endpoint, not a real enquiry."
    );

    const request = page.waitForRequest(
      (r) => r.url().includes("/api/contact") && r.method() === "POST"
    );
    await page.getByRole("button", { name: "Send it" }).click();
    const posted = await request;
    expect(JSON.parse(posted.postData() ?? "{}")).toMatchObject({
      name: "Test Person",
      contactMethod: "whatsapp",
    });

    // With no mail configured the route answers 503, and the form says so and
    // offers the conversation rather than printing a false success.
    await expect(page.getByText(/Email is not set up/)).toBeVisible();
  });
});
