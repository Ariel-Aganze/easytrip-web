import { defineConfig, devices } from "@playwright/test";

/**
 * End-to-end tests against a running stack:
 *   backend:  python manage.py seed_demo --reset && python manage.py runserver
 *   web:      npm run dev
 *   tests:    npm run e2e
 * They use the demo accounts created by `seed_demo` and leave the data as
 * they found it where possible (each test cleans up what it creates).
 */
export default defineConfig({
  testDir: "./e2e",
  timeout: 45_000,
  expect: { timeout: 10_000 },
  fullyParallel: false, // tests share one demo database
  workers: 1,
  retries: 0,
  reporter: [["list"]],
  use: {
    baseURL: process.env.E2E_BASE_URL ?? "http://localhost:3000",
    trace: "retain-on-failure",
    screenshot: "only-on-failure",
  },
  projects: [{ name: "chromium", use: { ...devices["Desktop Chrome"] } }],
});
