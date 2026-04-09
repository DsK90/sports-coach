import { test, expect } from "@playwright/test";

const email = process.env.E2E_USER_EMAIL ?? "e2e@sports-coach.local";
const password = process.env.E2E_USER_PASSWORD ?? "E2E_Test_Pass_2025!";

test.describe("auth critical path", () => {
  test("login reaches dashboard", async ({ page }) => {
    await page.goto("/login");
    await page.locator('input[name="email"]').fill(email);
    await page.locator('input[name="password"]').fill(password);
    await page.getByRole("button", { name: "Anmelden" }).click();
    await expect(page).toHaveURL(/\/dashboard/, { timeout: 20_000 });
    await expect(page.getByRole("heading", { name: "Dashboard" })).toBeVisible();
  });
});
