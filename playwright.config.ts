import { defineConfig, devices } from "@playwright/test";

/**
 * End-to-end checks for the gate: the one part of this site where a bug is
 * not a cosmetic problem. They run against the production build so what is
 * tested is what ships.
 */
export default defineConfig({
  testDir: "./tests/e2e",
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? "line" : "list",
  use: {
    baseURL: process.env.E2E_BASE_URL ?? "http://127.0.0.1:3100",
    trace: "off",
    // The container ships Chromium at a fixed path; CHROME_PATH overrides it
    // for a developer machine with its own browsers installed.
    launchOptions: process.env.CHROME_PATH
      ? { executablePath: process.env.CHROME_PATH }
      : {},
  },
  projects: [
    { name: "desktop", use: { ...devices["Desktop Chrome"] } },
    { name: "phone", use: { ...devices["Pixel 7"] } },
  ],
  webServer: process.env.E2E_BASE_URL
    ? undefined
    : {
        // The real deployment path: next start does not work with
        // output:"standalone", so testing against it would test a site with
        // no stylesheet.
        command: "PORT=3100 bash scripts/serve-standalone.sh",
        url: "http://127.0.0.1:3100",
        reuseExistingServer: !process.env.CI,
        timeout: 120_000,
        // Payments are env-gated, so without these the page renders its
        // "not switched on" state and the signed-link tests would skip —
        // passing while proving nothing. These are test values and must
        // stay test values; the real secret lives only in the host's
        // environment and is never committed.
        env: {
          PAYPAL_ME_HANDLE: process.env.PAYPAL_ME_HANDLE ?? "merlinspirithouse",
          PAYMENT_LINK_SECRET:
            process.env.PAYMENT_LINK_SECRET ?? "e2e-only-secret-not-used-anywhere-real-01",
        },
      },
});
