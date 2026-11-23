import { expect, test } from "@playwright/test";
import { login, watchForErrors } from "./helpers";

test.describe("admin portal", () => {
  test("vehicles: verify then remove verification (audited)", async ({ page }) => {
    const noErrors = watchForErrors(page);
    await login(page, "admin");
    await page.goto("/admin/vehicles/");
    // Start from "not verified", whatever state earlier manual testing left it in.
    await page.getByLabel("Verification").selectOption("true");
    const maybeVerified = page.getByRole("listitem").filter({ hasText: "Toyota Hiace" });
    await page.waitForLoadState("networkidle");
    if (await maybeVerified.count()) {
      page.once("dialog", (d) => d.accept("e2e reset"));
      await maybeVerified.getByRole("button", { name: "Remove verification" }).click();
      await expect(maybeVerified.getByText("Not verified")).toBeVisible();
    }
    await page.getByLabel("Verification").selectOption("false");
    const van = page.getByRole("listitem").filter({ hasText: "Toyota Hiace" });
    await expect(van.getByText("Not verified")).toBeVisible();
    await van.getByRole("button", { name: "Verify" }).click();
    await expect(van.getByText("Verified", { exact: true })).toBeVisible(); // stays in view, now verified

    await page.getByLabel("Verification").selectOption("true");
    const verified = page.getByRole("listitem").filter({ hasText: "Toyota Hiace" });
    page.once("dialog", (d) => d.accept("e2e: put back in the queue"));
    await verified.getByRole("button", { name: "Remove verification" }).click();
    await expect(verified.getByText("Not verified")).toBeVisible();

    await page.goto("/admin/audit/");
    await page.getByLabel("Action starts with").fill("vehicle.");
    await page.getByRole("button", { name: "Search" }).click();
    await expect(page.getByText("vehicle.unverify").first()).toBeVisible();
    await expect(page.getByText("vehicle.verify").first()).toBeVisible();
    noErrors();
  });

  test("users: filter by role, suspend and reactivate", async ({ page }) => {
    const noErrors = watchForErrors(page);
    await login(page, "admin");
    await page.goto("/admin/users/");
    await page.getByLabel("Role").selectOption("AGENT");
    const agent = page.getByRole("listitem").filter({ hasText: "Grace Uwase" });
    await expect(agent).toBeVisible();
    page.once("dialog", (d) => d.accept("e2e test"));
    await agent.getByRole("button", { name: "Suspend" }).click();
    await expect(agent.getByText("Suspended")).toBeVisible();
    await agent.getByRole("button", { name: "Reactivate" }).click();
    await expect(agent.getByText("Active", { exact: true })).toBeVisible();
    noErrors();
  });

  test("operators: review documents one by one", async ({ page }) => {
    const noErrors = watchForErrors(page);
    await login(page, "admin");
    await page.goto("/admin/operators/");
    await page.getByRole("listitem").filter({ hasText: "Kivu Express" }).getByRole("button", { name: "Review" }).click();
    const doc = page.getByRole("listitem").filter({ hasText: "National ID" });
    page.once("dialog", (d) => d.accept("Photo is blurry"));
    await doc.getByRole("button", { name: "Reject" }).click();
    await expect(doc.getByText("Photo is blurry")).toBeVisible();
    await doc.getByRole("button", { name: "Approve" }).click();
    await expect(doc.getByRole("button", { name: "Approve" })).toHaveCount(0);
    noErrors();
  });

  test("finance pages and reconciliation", async ({ page }) => {
    const noErrors = watchForErrors(page);
    await login(page, "admin");
    await page.goto("/admin/payments/");
    await expect(page.getByText("PAY-").first()).toBeVisible();
    await page.goto("/admin/payouts/");
    await expect(page.getByText("ABC Transport").first()).toBeVisible();
    await page.goto("/admin/refunds/");
    await expect(page.getByText("Change of plans")).toBeVisible();
    await page.goto("/admin/reconciliation/");
    await expect(page.getByRole("region", { name: "USD" }).getByText("Balanced")).toBeVisible();
    await expect(page.getByText("No anomalies.")).toBeVisible();
    noErrors();
  });
});

test("agent: an unknown ticket is rejected", async ({ page }) => {
  const noErrors = watchForErrors(page);
  await login(page, "agent");
  await page.goto("/agent/check-in/");
  await page.getByLabel("Ticket QR token").fill("not-a-real-token");
  await page.locator('form button[type="submit"]').click();
  await expect(page.getByText("Ticket not found.")).toBeVisible();
  noErrors();
});
