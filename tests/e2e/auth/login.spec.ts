import { instant } from "@next/playwright";

import { test, expect } from "../fixtures/auth.fixture";
import { holdScripts } from "../helpers/hold-scripts";

test.use({ storageState: { cookies: [], origins: [] } });

test.describe("Login", () => {
  test("logs in with valid credentials and redirects to home", async ({
    loginPage,
    page,
    testUser,
  }) => {
    await loginPage.goto();
    await loginPage.login(testUser.email, testUser.password);

    await expect(page).toHaveURL("/", { timeout: 10_000 });
    await expect(page.getByRole("button", { name: /create a workspace/i })).toBeVisible();
  });

  test("keeps the form disabled until it hydrates", async ({ loginPage, page, testUser }) => {
    const releaseScripts = await holdScripts(page);
    await page.goto("/login", { waitUntil: "commit" });
    await loginPage.expectDisabled();

    releaseScripts();
    await loginPage.login(testUser.email, testUser.password);

    await expect(page).toHaveURL("/", { timeout: 10_000 });
  });

  test("shows error with wrong password", async ({ loginPage, page, testUser }) => {
    await loginPage.goto();
    await loginPage.login(testUser.email, "WrongPassword999!");

    await expect(page.locator('[data-slot="form-alert"]')).toContainText(/incorrect/i, {
      timeout: 5000,
    });
  });

  test("shows validation error for invalid email", async ({ loginPage, page }) => {
    await loginPage.goto();

    const emailInput = page.getByLabel("Email");
    await emailInput.click();
    await emailInput.pressSequentially("not-an-email", { delay: 10 });
    await page.getByRole("button", { name: /sign in/i }).click();

    await expect(page.getByText(/valid email/i)).toBeVisible();
  });

  test("shows validation error for empty password", async ({ loginPage, page }) => {
    await loginPage.goto();

    const emailInput = page.getByLabel("Email");
    await emailInput.click();
    await emailInput.pressSequentially("test@example.com", { delay: 10 });
    await page.getByRole("button", { name: /sign in/i }).click();

    await expect(page.getByText(/password is required/i)).toBeVisible();
  });

  test("navigates to signup page", async ({ loginPage, page }) => {
    await loginPage.goto();
    // Next 16.4.6 never finishes a locked navigation that starts while the link's prefetch is in flight.
    await page.waitForLoadState("networkidle");
    await instant(page, async () => {
      await loginPage.getSignUpLink().click();
      await page.waitForURL("/register");
      await expect(page.getByRole("heading", { name: "Create your account" })).toBeVisible();
    });
  });

  test("shows the login shell on initial load", async ({ baseURL, loginPage, page }) => {
    await instant(
      page,
      async () => {
        await loginPage.goto();
        await expect(page.getByRole("heading", { name: "Welcome back" })).toBeVisible();
        await expect(page.getByLabel("Email")).toBeVisible();
      },
      { baseURL },
    );
  });
});
