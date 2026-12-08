import { createHmac } from "node:crypto";

import { expect, test, type APIRequestContext } from "@playwright/test";

/**
 * The payment page, driven the way it will really be used.
 *
 * The unit tests prove the signing maths. These prove the page built on it
 * behaves: that a link the practice generated shows the right figure, that a
 * link somebody edited is refused out loud rather than quietly showing a
 * different one, and that none of it appears on a site where PayPal has not
 * been configured.
 *
 * The secret here must match the one playwright.config.ts starts the server
 * with, or every signature check fails and the suite proves nothing.
 */
// These mirror the defaults playwright.config.ts starts the server with.
// If they drift apart every signature check fails, so one test below does
// nothing but prove they still match.
const SECRET = process.env.PAYMENT_LINK_SECRET ?? "e2e-only-secret-not-used-anywhere-real-01";
const HANDLE = process.env.PAYPAL_ME_HANDLE ?? "merlinspirithouse";

/**
 * Whether the server under test actually has PayPal switched on.
 *
 * Asked of the running site rather than guessed from this process's
 * environment, because the suite can be pointed at any server with
 * E2E_BASE_URL — and a staging site with payments off should skip these,
 * not fail them.
 */
async function paymentsLive(request: APIRequestContext): Promise<boolean> {
  const body = await (await request.get("/pay/?tier=basic-ritual")).text();
  return body.includes("paypalme");
}

function link(amount: string, reference: string, description: string, secret = SECRET) {
  const sig = createHmac("sha256", secret)
    .update([amount, reference, description].join("\u0000"))
    .digest("base64url");
  const params = new URLSearchParams({ amount, ref: reference, for: description, sig });
  return `/pay/?${params.toString()}`;
}

test.describe("the payment page", () => {
  test("asks for nothing when the URL asks for nothing", async ({ page }) => {
    await page.goto("/pay/");
    await expect(page.getByRole("heading", { name: /nothing to pay here yet/i })).toBeVisible();
    await expect(page.locator("a[href*='paypal']")).toHaveCount(0);
  });

  test("never lets itself be indexed", async ({ page }) => {
    await page.goto("/pay/");
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);
  });

  test("states plainly that nothing is charged here", async ({ page }) => {
    await page.goto("/pay/");
    await expect(page.getByText(/nothing on this page is charged automatically/i)).toBeVisible();
  });

  test("carries the consumer cancellation right, for a site selling into the UK and EU", async ({ page }) => {
    await page.goto("/pay/");
    await expect(page.getByText(/statutory right to cancel/i)).toBeVisible();
    await expect(page.getByText(/14 days/i).first()).toBeVisible();
  });

  test("refuses a custom amount with no signature, and shows no figure", async ({ page }) => {
    await page.goto("/pay/?amount=450&ref=ACDE-FGHJ&for=Work");
    await expect(page.getByRole("heading", { name: /this link will not do/i })).toBeVisible();
    await expect(page.getByText("$450")).toHaveCount(0);
    await expect(page.locator("a[href*='paypal']")).toHaveCount(0);
  });

  test("refuses a reference that is not one", async ({ page }) => {
    await page.goto("/pay/?amount=450&ref=hello&for=Work&sig=anything");
    await expect(page.getByRole("heading", { name: /this link will not do/i })).toBeVisible();
  });

  test("tells the payer not to pay on the strength of a bad link", async ({ page }) => {
    await page.goto("/pay/?amount=450&ref=ACDE-FGHJ&for=Work&sig=forged");
    await expect(page.getByText(/do not pay anything on the strength of it/i)).toBeVisible();
  });
});

test.describe("tier links", () => {
  test("/pay/?tier=basic-ritual shows the figure from the practice's own data", async ({ page, request }) => {
    await page.goto("/pay/?tier=basic-ritual");
    await expect(page.getByText("$97", { exact: false }).first()).toBeVisible();
    // The figure comes from knowledge.json either way; only the PayPal link
    // depends on configuration.
    await expect(page.locator("a[href*='paypal']")).toHaveCount(
      (await paymentsLive(request)) ? 1 : 0,
    );
  });

  test("the signing secret the tests use matches the one the server runs with", async ({ page, request }) => {
    test.skip(!(await paymentsLive(request)), "this server has PayPal switched off");
    // Proves the two files above have not drifted: a correctly signed link
    // must be accepted. If this fails, every other signed-link test here is
    // passing for the wrong reason.
    await page.goto(link("97", "ACDE-FGHJ", "Drift check"));
    await expect(page.getByRole("heading", { name: /this link will not do/i })).toHaveCount(0);
  });

  test("an unknown tier asks for nothing rather than guessing", async ({ page }) => {
    await page.goto("/pay/?tier=free-money");
    await expect(page.getByRole("heading", { name: /nothing to pay here yet/i })).toBeVisible();
  });

  test("the free consultation is not payable", async ({ page }) => {
    await page.goto("/pay/?tier=starter-consultation");
    await expect(page.getByRole("heading", { name: /nothing to pay here yet/i })).toBeVisible();
  });

  test("a custom quote has no figure to pay", async ({ page }) => {
    await page.goto("/pay/?tier=deep-ancestral-work");
    await expect(page.getByRole("heading", { name: /nothing to pay here yet/i })).toBeVisible();
  });
});

test.describe("a signed link, end to end", () => {
  test.beforeEach(async ({ request }) => {
    test.skip(!(await paymentsLive(request)), "this server has PayPal switched off");
  });

  test("shows the agreed figure, the reference, and a PayPal link carrying both amount and currency", async ({
    page,
  }) => {
    await page.goto(link("450", "ACDE-FGHJ", "Curse removal, staged"));

    await expect(page.getByRole("heading", { name: "Curse removal, staged" })).toBeVisible();
    await expect(page.getByText("$450", { exact: false }).first()).toBeVisible();
    await expect(page.getByText("ACDE-FGHJ")).toBeVisible();

    const pay = page.locator("a[href*='paypal']");
    await expect(pay).toHaveCount(1);
    const href = await pay.getAttribute("href");
    expect(href).toContain("450USD");
    expect(href).toContain(HANDLE);
  });

  test("opens PayPal in a new tab rather than navigating away mid-payment", async ({ page }) => {
    await page.goto(link("97", "ACDE-FGHJ", "Basic ritual"));
    const pay = page.locator("a[href*='paypal']");
    await expect(pay).toHaveAttribute("target", "_blank");
    await expect(pay).toHaveAttribute("rel", /noopener/);
  });

  test("REFUSES the same link with the amount edited down", async ({ page }) => {
    const good = link("450", "ACDE-FGHJ", "Curse removal, staged");
    const tampered = good.replace("amount=450", "amount=1");

    await page.goto(tampered);
    await expect(page.getByRole("heading", { name: /this link will not do/i })).toBeVisible();
    await expect(page.getByText(/changed since it was made/i)).toBeVisible();
    await expect(page.locator("a[href*='paypal']")).toHaveCount(0);
  });

  test("refuses a link signed with somebody else's secret", async ({ page }) => {
    await page.goto(link("450", "ACDE-FGHJ", "Curse removal", "a-different-secret-entirely-abcdef"));
    await expect(page.getByRole("heading", { name: /this link will not do/i })).toBeVisible();
  });

  test("a tampered link cannot fall back to a tier price", async ({ page }) => {
    const good = link("450", "ACDE-FGHJ", "Curse removal, staged");
    await page.goto(`${good.replace("amount=450", "amount=1")}&tier=basic-ritual`);
    await expect(page.getByRole("heading", { name: /this link will not do/i })).toBeVisible();
    await expect(page.getByText("$97")).toHaveCount(0);
  });
});

test.describe("the pricing page", () => {
  test("offers to pay only the tiers that have a figure", async ({ page, request }) => {
    await page.goto("/pricing/");
    const payLinks = page.locator('a[href^="/pay/?tier="]');

    if (!(await paymentsLive(request))) {
      await expect(payLinks).toHaveCount(0);
      return;
    }

    await expect(payLinks).toHaveCount(2);
    const hrefs = await payLinks.evaluateAll((els) => els.map((e) => e.getAttribute("href")));
    expect(hrefs).toContain("/pay/?tier=basic-ritual");
    expect(hrefs).toContain("/pay/?tier=full-spiritual-work");
    expect(hrefs.join(" ")).not.toContain("starter-consultation");
    expect(hrefs.join(" ")).not.toContain("deep-ancestral-work");
  });

  test("still says the price is agreed in conversation first", async ({ page }) => {
    await page.goto("/pricing/");
    await expect(page.getByText(/the exact figure is settled in the free consultation/i)).toBeVisible();
  });
});

test.describe("nothing floats over the payment page", () => {
  /**
   * Found at 1280x720, where the floating dock sat on top of "The practice
   * will never message you asking for a payment you were not expecting" —
   * the anti-fraud line, on the page about money. The dock is suppressed on
   * /pay/ entirely; this proves it, at the width where it went wrong.
   */
  for (const size of [
    { width: 1440, height: 900 },
    { width: 1280, height: 720 },
    { width: 1024, height: 768 },
  ]) {
    test(`no fixed element covers the guidance at ${size.width}x${size.height}`, async ({ page }) => {
      await page.setViewportSize(size);
      await page.goto("/pay/?tier=basic-ritual");

      const covered = await page.evaluate(() => {
        const fixed = [...document.querySelectorAll("body *")].filter(
          (el) => getComputedStyle(el).position === "fixed" && el.getBoundingClientRect().width > 0,
        );
        const problems: string[] = [];
        for (const el of fixed) {
          const r = el.getBoundingClientRect();
          if (r.bottom < 0 || r.top > window.innerHeight) continue;
          const under = document.elementsFromPoint(r.left + r.width / 2, r.top + r.height / 2);
          const text = under.find(
            (u) => u !== el && !el.contains(u) && ["P", "LI", "H1", "H2"].includes(u.tagName),
          );
          if (text) problems.push(`${el.tagName} covers "${(text.textContent || "").trim().slice(0, 60)}"`);
        }
        return problems;
      });

      expect(covered, `something is floating over the payment copy`).toEqual([]);
    });
  }

  test("the dock is gone from /pay/ but still there on the rest of the site", async ({ page }) => {
    // Counted by what it is — a fixed-position element — rather than by its
    // words, which also appear in the panel's title and in page copy.
    const fixedDocks = () =>
      page.evaluate(
        () =>
          [...document.querySelectorAll("body *")].filter(
            (el) =>
              getComputedStyle(el).position === "fixed" &&
              /talk to the practice|carry on where you stopped/i.test(el.textContent || ""),
          ).length,
      );

    await page.goto("/pay/?tier=basic-ritual");
    expect(await fixedDocks(), "no floating dock belongs on the payment page").toBe(0);

    await page.goto("/pricing/");
    expect(await fixedDocks(), "the dock should still be everywhere else").toBeGreaterThan(0);
  });
});
