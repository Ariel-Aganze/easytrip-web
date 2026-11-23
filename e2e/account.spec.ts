import { readFileSync } from "node:fs";
import { expect, test } from "@playwright/test";
import { DEMO, PASSWORD, login, loginViaForm, watchForErrors } from "./helpers";

// In dev the backend prints SMS codes to its console (config/settings/local.py).
// Point E2E_API_LOG at that output to run the SMS-code tests.
const API_LOG = process.env.E2E_API_LOG;

function latestCode(phoneLocal: string): string {
  const log = readFileSync(API_LOG!, "utf8");
  const lines = log.split("\n").filter((l) => l.includes(`[SMS] -> +243${phoneLocal}`));
  const match = lines.at(-1)?.match(/code is (\d{6})/);
  if (!match) throw new Error("No SMS code found in the API log");
  return match[1];
}

test.describe("account", () => {
  test("forgot password: SMS code, new password, log in", async ({ page }) => {
    test.skip(!API_LOG, "set E2E_API_LOG to the runserver log to read SMS codes");
    const noErrors = watchForErrors(page);
    await page.goto("/login/");
    await page.getByRole("link", { name: "Forgot password?" }).click();
    await expect(page.getByRole("heading", { name: "Reset your password" })).toBeVisible();
    await page.fill("#phone", DEMO.customer);
    await page.getByRole("button", { name: "Text me a code" }).click();
    await expect(page.getByText("a code was sent by SMS")).toBeVisible();

    await page.waitForTimeout(500);
    await page.getByLabel("6-digit code").fill(latestCode(DEMO.customer));
    await page.fill("#new-password", PASSWORD); // same demo password, so other tests still log in
    await page.getByRole("button", { name: "Set new password" }).click();
    await expect(page.getByText("Password updated. You can now log in.")).toBeVisible();

    await page.getByRole("link", { name: "Go to log in" }).click();
    await loginViaForm(page, "customer");
    noErrors();
  });

  test("account page: edit profile from the user menu", async ({ page }) => {
    const noErrors = watchForErrors(page);
    await login(page, "operator");
    await page.getByRole("button", { name: /Jean Mukendi/ }).click();
    await page.getByRole("menuitem", { name: "My account" }).click();
    await expect(page.getByRole("heading", { name: "My account" })).toBeVisible();
    await expect(page.getByText("Verified", { exact: true })).toBeVisible();

    const profile = page.getByRole("region", { name: "Profile" });
    await profile.getByLabel("Full name").fill("Jean Mukendi K.");
    await profile.getByRole("button", { name: "Save profile" }).click();
    await expect(profile.getByText("Profile saved.")).toBeVisible();
    await profile.getByLabel("Full name").fill("Jean Mukendi");
    await profile.getByRole("button", { name: "Save profile" }).click();
    await expect(profile.getByText("Profile saved.")).toBeVisible();
    noErrors();
  });
});
