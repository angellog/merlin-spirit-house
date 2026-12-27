import { expect, test, type ConsoleMessage, type Page } from "@playwright/test";

/**
 * Nothing on this site may log an error or request something that is not
 * there.
 *
 * Typecheck and lint see the source; the a11y and gate suites drive the
 * behaviour. Neither notices a hydration mismatch, an image whose path lost
 * a directory in a rename, or a font that 404s and silently falls back to
 * Times — the kind of defect that only exists in the browser, at runtime,
 * and that a human usually finds after launch.
 */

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
];

/**
 * Noise this repository has decided it will tolerate. Keep it empty if it
 * can be — an allowance here is how a real error gets through later.
 */
const TOLERATED = [
  // React's own dev-only warnings never reach a production build, but
  // Playwright can attach before the page settles on a slow runner.
  /Download the React DevTools/,
];

function collect(page: Page) {
  const problems: string[] = [];

  page.on("console", (msg: ConsoleMessage) => {
    if (msg.type() !== "error" && msg.type() !== "warning") return;
    const text = msg.text();
    if (TOLERATED.some((p) => p.test(text))) return;
    problems.push(`console.${msg.type()}: ${text}`);
  });

  page.on("pageerror", (err) => problems.push(`uncaught: ${err.message}`));

  page.on("requestfailed", (req) => {
    const failure = req.failure()?.errorText ?? "unknown";
    if (failure.includes("ERR_ABORTED")) return; // a navigation that superseded it
    problems.push(`request failed (${failure}): ${req.url()}`);
  });

  page.on("response", (res) => {
    if (res.status() >= 400) problems.push(`HTTP ${res.status()}: ${res.url()}`);
  });

  return problems;
}

test.describe("nothing is broken at runtime", () => {
  for (const path of ROUTES) {
    test(`${path} loads clean`, async ({ page }) => {
      const problems = collect(page);
      await page.goto(path, { waitUntil: "networkidle" });
      expect(problems, `${path}\n  ${problems.join("\n  ")}`).toEqual([]);
    });
  }

  test("a whole conversation through the gate logs nothing", async ({ page }) => {
    const problems = collect(page);
    await page.goto("/", { waitUntil: "networkidle" });

    const gate = page.getByTestId("gate");
    await gate.getByRole("textbox").fill("My partner left and will not speak to me.");
    await gate.getByRole("button", { name: "Send" }).click();
    await expect(gate.getByRole("listitem").first()).toBeVisible();

    expect(problems, `the gate\n  ${problems.join("\n  ")}`).toEqual([]);
  });
});

test.describe("every image the pages ask for actually arrives", () => {
  for (const path of ["/", "/about/", "/love-spells/"]) {
    test(`${path} renders every image it declares`, async ({ page }) => {
      await page.goto(path, { waitUntil: "networkidle" });

      // Images below the fold are lazy, so an unscrolled page reports them
      // as naturalWidth 0 whether they are broken or simply not wanted yet.
      // Walk the page to the bottom and let them all be asked for.
      await page.evaluate(async () => {
        const step = window.innerHeight;
        for (let y = 0; y < document.body.scrollHeight; y += step) {
          window.scrollTo(0, y);
          await new Promise((r) => setTimeout(r, 120));
        }
        window.scrollTo(0, 0);
      });
      await page.waitForLoadState("networkidle");

      // Assert the asset exists rather than that the browser has finished
      // decoding it. `complete`/`naturalWidth` race with lazy loading and
      // with the optimiser resizing a 2048px source on first request, which
      // makes them flaky without telling you anything extra: a URL that
      // answers 200 is not a broken image.
      const sources = await page.evaluate(() =>
        [...document.querySelectorAll("img")].map((img) => ({
          src: img.currentSrc || img.getAttribute("src") || "",
          alt: img.getAttribute("alt"),
        }))
      );

      expect(sources.length, `${path} declares no images at all`).toBeGreaterThan(0);

      const missing: string[] = [];
      for (const { src } of sources) {
        if (!src) {
          missing.push("(an <img> with no src)");
          continue;
        }
        const res = await page.request.get(src);
        if (!res.ok()) missing.push(`HTTP ${res.status()}: ${src}`);
      }
      expect(missing, `broken images on ${path}`).toEqual([]);

      // An <img> with no alt attribute at all is a different defect from
      // alt="", which is the correct marking for a decorative image.
      const unlabelled = sources.filter((s) => s.alt === null).map((s) => s.src);
      expect(unlabelled, `images with no alt attribute on ${path}`).toEqual([]);
    });
  }
});
