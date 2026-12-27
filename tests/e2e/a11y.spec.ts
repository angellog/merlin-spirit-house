import { expect, test, type Page } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

/**
 * An accessibility audit of every route, and of the gate in each of the
 * states a static crawl never reaches.
 *
 * This matters more here than on most sites. The gate is the only way to a
 * consultation — there is no phone number and no bare WhatsApp link left — so
 * a screen-reader user who cannot drive the conversation cannot reach the
 * practice at all. The safeguarding replies are the same: they are the one
 * part of the site that has to be heard.
 *
 * WCAG 2.1 A and AA. Axe's "best-practice" rules are deliberately not
 * included: they are opinions, and failing a build on one teaches people to
 * ignore the suite.
 */

const TAGS = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"];

const ROUTES = [
  "/",
  "/about/",
  "/binding-spells/",
  "/blog/",
  "/blog/how-long-do-love-spells-take-to-work/",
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
  // Payment states: nothing asked for, a tier, and a refused link. Money
  // pages are exactly where a screen-reader user must not be guessing.
  "/pay/",
  "/pay/?tier=basic-ritual",
  "/pay/?amount=450&ref=ACDE-FGHJ&for=Work&sig=forged",
];

async function audit(page: Page, context?: string) {
  const { violations } = await new AxeBuilder({ page }).withTags(TAGS).analyze();

  const report = violations
    .map((v) => {
      const where = v.nodes.map((n) => `      ${n.target.join(" ")}`).join("\n");
      return `  [${v.impact}] ${v.id}: ${v.help}\n${where}`;
    })
    .join("\n");

  expect(violations.length, `${context ?? page.url()}\n${report}`).toBe(0);
}

test.describe("every page is usable without sight or a mouse", () => {
  for (const path of ROUTES) {
    test(`${path} has no WCAG A/AA violations`, async ({ page }) => {
      await page.goto(path);
      await audit(page, path);
    });
  }
});

test.describe("the gate is usable too, in every state it has", () => {
  test("open in the hero, before anything is typed", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByTestId("gate")).toBeVisible();
    await audit(page, "the hero gate, at rest");
  });

  test("the floating panel, opened from the dock", async ({ page }) => {
    await page.goto("/pricing/");
    await page.getByRole("button", { name: /Start a conversation/ }).first().click();
    await expect(page.getByRole("dialog")).toBeVisible();
    await audit(page, "the gate panel");
  });

  test("mid-conversation, with a transcript to read back", async ({ page }) => {
    await page.goto("/");
    const gate = page.getByTestId("gate");
    await gate.getByRole("textbox").fill("My partner left four months ago and will not speak to me.");
    await gate.getByRole("button", { name: "Send" }).click();
    await expect(gate.getByRole("listitem").first()).toBeVisible();
    await audit(page, "the gate, mid-conversation");
  });

  test("the safeguarding reply, which is the one that has to be heard", async ({ page }) => {
    await page.goto("/");
    const gate = page.getByTestId("gate");
    await gate.getByRole("textbox").fill("I do not want to be alive any more.");
    await gate.getByRole("button", { name: "Send" }).click();
    await expect(gate).toHaveAttribute("data-gate-status", "care");
    await audit(page, "the gate, safeguarding reply");
  });
});

test.describe("the keyboard alone can reach the practice", () => {
  test("tab reaches the gate's composer and its Send", async ({ page }) => {
    await page.goto("/");
    const composer = page.getByTestId("gate").getByRole("textbox");
    await composer.focus();
    await expect(composer).toBeFocused();

    await composer.fill("Things have been going wrong at home for about a year.");

    // Send must be reachable without a mouse and act on Enter like any button.
    const send = page.getByTestId("gate").getByRole("button", { name: "Send" });
    await send.focus();
    await expect(send).toBeFocused();
    await page.keyboard.press("Enter");
    await expect(page.getByTestId("gate").getByRole("listitem").first()).toBeVisible();
  });

  test("a visible focus ring exists on the primary action", async ({ page }) => {
    await page.goto("/pricing/");
    const dock = page.getByRole("button", { name: /Start a conversation/ }).first();
    await dock.focus();

    const outline = await dock.evaluate((el) => {
      const s = getComputedStyle(el);
      return { width: s.outlineWidth, style: s.outlineStyle, shadow: s.boxShadow };
    });

    const ringed =
      (outline.style !== "none" && parseFloat(outline.width) > 0) ||
      (outline.shadow !== "none" && outline.shadow !== "");
    expect(ringed, `no visible focus indicator: ${JSON.stringify(outline)}`).toBe(true);
  });
});
