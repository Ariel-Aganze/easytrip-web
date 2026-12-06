import { expect, test } from "@playwright/test";
import { login, watchForErrors } from "./helpers";

const API_URL = process.env.E2E_API_URL ?? "http://localhost:8000/api/v1";

/** Next date (YYYY-MM-DD) with an agent departure, found through the API. */
async function nextAgentDay(access: string): Promise<string> {
  for (let i = 0; i < 14; i++) {
    const d = new Date(Date.now() + i * 86_400_000).toISOString().slice(0, 10);
    const res = await fetch(`${API_URL}/agent/trips/?date=${d}`, { headers: { Authorization: `Bearer ${access}` } });
    if (res.ok && ((await res.json()) as unknown[]).length) return d;
  }
  throw new Error("seed_demo has no agent departures in the next two weeks");
}

test("agent: departures with boarding counts and passenger list", async ({ page }) => {
  const noErrors = watchForErrors(page);
  await login(page, "agent");
  const access = await page.evaluate(() => window.localStorage.getItem("easytrip.access") ?? "");
  const day = await nextAgentDay(access);

  await page.goto("/agent/trips/");
  await page.getByLabel("Date").fill(day);
  const first = page.locator("li", { hasText: "boarded" }).first();
  await expect(first).toBeVisible();
  await expect(first).toContainText(/UTC\+\d/); // shown in the departure city's time
  await first.getByRole("button", { name: "Passengers" }).click();
  await expect(page.getByRole("dialog")).toBeVisible();
  noErrors();
});

test("login page and API messages follow the FR toggle", async ({ page }) => {
  await page.addInitScript(() => window.localStorage.setItem("locale", "fr"));
  await page.goto("/login/");
  await expect(page.getByRole("heading", { name: "Se connecter à EASYTRIP" })).toBeVisible();
  await page.fill("#phone", "900000099");
  await page.fill("#password", "wrong-password");
  const reply = page.waitForResponse((r) => r.url().includes("/auth/login/"));
  await page.click('button[type="submit"]');
  const req = (await reply).request();
  expect(req.headers()["accept-language"]).toBe("fr");
  await expect(page.getByRole("button", { name: "Se connecter" })).toBeEnabled();
});

test("signup page is translated", async ({ page }) => {
  await page.addInitScript(() => window.localStorage.setItem("locale", "fr"));
  await page.goto("/signup/");
  await expect(page.getByRole("heading", { name: "Créer votre compte" })).toBeVisible();
  await expect(page.getByText("Je veux")).toBeVisible();
  await expect(page.getByLabel("Numéro de téléphone")).toBeVisible();
});

test("operator trip form explains the time zone", async ({ page }) => {
  const noErrors = watchForErrors(page);
  await login(page, "operator");
  await page.goto("/operator/trips/");
  await expect(page.getByText(/UTC\+\d/).first()).toBeVisible();
  noErrors();
});
