import { test, expect } from "@playwright/test";

test.describe("public pages", () => {
  test("home shows Sports Coach", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByRole("heading", { name: "Sports Coach" })).toBeVisible();
  });

  test("login page loads", async ({ page }) => {
    await page.goto("/login");
    await expect(page.getByRole("button", { name: "Anmelden" })).toBeVisible();
  });

  test("register page loads", async ({ page }) => {
    await page.goto("/register");
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  });
});
