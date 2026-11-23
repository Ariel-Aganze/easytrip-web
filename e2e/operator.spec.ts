import { expect, test } from "@playwright/test";
import { login, watchForErrors } from "./helpers";

test.describe("operator portal", () => {
  test("drivers: add, edit, delete", async ({ page }) => {
    const noErrors = watchForErrors(page);
    await login(page, "operator");
    await page.goto("/operator/drivers/");
    await expect(page.getByText("Patrick Bahati")).toBeVisible();

    const name = `E2E Driver ${Date.now()}`;
    await page.getByRole("button", { name: "Add driver" }).click();
    await page.getByLabel("Full name").fill(name);
    await page.getByLabel("Licence number").fill(`E2E-${Date.now()}`);
    await page.getByRole("button", { name: "Save" }).click();
    const row = page.getByRole("listitem").filter({ hasText: name });
    await expect(row).toBeVisible();

    await row.getByRole("button", { name: "Edit" }).click();
    await page.getByLabel("Status").selectOption("INACTIVE");
    await page.getByRole("button", { name: "Save" }).click();
    await expect(row.getByText("Inactive")).toBeVisible();

    page.once("dialog", (d) => d.accept());
    await row.getByRole("button", { name: "Delete" }).click();
    await expect(row).toHaveCount(0);
    noErrors();
  });

  test("trips: assign a driver to a published trip, edit a draft", async ({ page }) => {
    const noErrors = watchForErrors(page);
    await login(page, "operator");
    await page.goto("/operator/trips/");

    const published = page.getByRole("listitem").filter({ hasText: "Published" }).first();
    const assign = async (label: string) => {
      await published.getByRole("button", { name: "Driver" }).click();
      const dialog = page.getByRole("dialog", { name: "Assign a driver" });
      await dialog.getByLabel("Driver").selectOption({ label });
      await dialog.getByRole("button", { name: "Save" }).click();
      await expect(dialog).toHaveCount(0);
    };
    await assign("No driver assigned");
    await expect(published.getByText("Driver: Patrick Bahati")).toHaveCount(0);
    await assign("Patrick Bahati");
    await expect(published.getByText("Driver: Patrick Bahati")).toBeVisible();

    const draft = page.getByRole("listitem").filter({ hasText: "Draft" }).first();
    await draft.getByRole("button", { name: "Edit" }).click();
    const form = page.getByRole("dialog", { name: "Edit draft trip" });
    await expect(form).toBeVisible();
    await form.getByLabel("Price").fill("22.50");
    await form.getByRole("button", { name: "Save changes" }).click();
    await expect(draft.getByText("22.50 USD")).toBeVisible();
    // put it back for the next run
    await draft.getByRole("button", { name: "Edit" }).click();
    await form.getByLabel("Price").fill("20.00");
    await form.getByRole("button", { name: "Save changes" }).click();
    await expect(draft.getByText("20.00 USD")).toBeVisible();
    noErrors();
  });

  test("bookings, payouts and reviews load real data", async ({ page }) => {
    const noErrors = watchForErrors(page);
    await login(page, "operator");
    await page.goto("/operator/bookings/");
    await expect(page.getByText("Joel Mapendo")).toBeVisible();
    await page.getByLabel("Status").selectOption("CANCELLED");
    await expect(page.getByText("Sarah Kahindo")).toBeVisible();
    await expect(page.getByText("Joel Mapendo")).toHaveCount(0);

    await page.goto("/operator/payouts/");
    await expect(page.getByText("Your earnings")).toBeVisible();
    await page.goto("/operator/reviews/");
    await expect(page.getByText("Clean bus, left on time. Recommended!")).toBeVisible();
    noErrors();
  });

  test("cancellation policy: customise, validate, reset", async ({ page }) => {
    const noErrors = watchForErrors(page);
    await login(page, "operator");
    await page.goto("/operator/settings/");
    await expect(page.getByText("EASYTRIP default")).toBeVisible();

    await page.getByRole("button", { name: "Set your own policy" }).click();
    // invalid: a later tier refunding more than an earlier one
    await page.locator("#tier-hours-0").fill("48");
    await page.locator("#tier-percent-0").fill("50");
    await page.locator("#tier-hours-1").fill("2");
    await page.locator("#tier-percent-1").fill("80");
    await page.getByRole("button", { name: "Save policy" }).click();
    await expect(page.getByText("Cancelling later can't refund more")).toBeVisible();

    await page.locator("#tier-percent-1").fill("10");
    await page.getByRole("button", { name: "Save policy" }).click();
    await expect(page.getByText("Cancellation policy saved.")).toBeVisible();
    await expect(page.getByText("Your policy")).toBeVisible();
    await expect(page.getByText("Cancelled 48h or more before departure → 50% refunded")).toBeVisible();

    page.once("dialog", (d) => d.accept());
    await page.getByRole("button", { name: "Use the EASYTRIP default" }).click();
    await expect(page.getByText("EASYTRIP default")).toBeVisible();
    noErrors();
  });
});
