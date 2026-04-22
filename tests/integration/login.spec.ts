/**
 * LOGIN INTEGRATION TESTS — tests/integration/login.spec.ts
 * ===========================================================
 * TESTING PYRAMID — LAYER 2 (middle layer)
 * =========================================
 *
 * WHAT ARE INTEGRATION TESTS?
 * Integration tests check how two or more components work TOGETHER.
 * Unlike unit tests, they DO use a browser.
 * Unlike E2E tests, they focus on a specific feature (login),
 * not a full user journey (login → shop → checkout → confirm).
 *
 * WHAT DO WE TEST HERE?
 * The login feature of Swag Labs:
 *   - Successful login with valid credentials
 *   - Failed login with wrong credentials
 *   - Failed login with a locked-out account
 *   - Validation errors (missing username, missing password)
 *
 * IMPORT FROM fixtures/index.ts (not from @playwright/test)
 * Our custom `test` includes the `loginPage` fixture.
 * Our custom `expect` is the same as Playwright's expect.
 */

import { test, expect } from '../../fixtures';
import { USERS, MESSAGES } from '../../test-data/users';

// ─── SUCCESSFUL LOGIN ─────────────────────────────────────────────────────────
test.describe('Login — successful scenarios', () => {

  test('should login with valid credentials and redirect to inventory page', async ({ loginPage, page }) => {
    // ARRANGE: loginPage fixture already navigated to the login page

    // ACT: perform login using the standard user credentials
    await loginPage.login(USERS.STANDARD.username, USERS.STANDARD.password);

    // ASSERT: the URL should change to /inventory.html after login
    // toContain() checks that the URL includes this string
    await expect(page).toHaveURL(/inventory/);
  });

  test('should show the Products page title after successful login', async ({ loginPage, inventoryPage }) => {
    // ACT
    await loginPage.login(USERS.STANDARD.username, USERS.STANDARD.password);

    // ASSERT: the page title locator should contain "Products"
    // toHaveText() waits automatically for the text to appear (up to the timeout)
    await expect(inventoryPage.getTitleLocator()).toHaveText('Products');
  });
});

// ─── FAILED LOGIN ─────────────────────────────────────────────────────────────
test.describe('Login — failed scenarios', () => {

  test('should show error message when credentials are incorrect', async ({ loginPage }) => {
    // ACT
    await loginPage.login(USERS.INVALID.username, USERS.INVALID.password);

    // ASSERT: error message should be visible
    await expect(loginPage.getErrorLocator()).toBeVisible();

    // ASSERT: error message should contain the expected text
    const errorText = await loginPage.getErrorMessage();
    expect(errorText).toContain(MESSAGES.LOGIN_WRONG_CREDENTIALS);
  });

  test('should show locked-out error when locked_out_user tries to login', async ({ loginPage }) => {
    // ACT
    await loginPage.login(USERS.LOCKED_OUT.username, USERS.LOCKED_OUT.password);

    // ASSERT
    const errorText = await loginPage.getErrorMessage();
    expect(errorText).toContain(MESSAGES.LOGIN_LOCKED_OUT);
  });

  test('should show error when username is empty', async ({ loginPage }) => {
    // ACT: click login without entering any credentials
    await loginPage.clickLogin();

    // ASSERT
    const errorText = await loginPage.getErrorMessage();
    expect(errorText).toContain(MESSAGES.LOGIN_MISSING_USERNAME);
  });

  test('should show error when password is empty', async ({ loginPage }) => {
    // ACT: enter only the username, leave password empty
    await loginPage.enterUsername(USERS.STANDARD.username);
    await loginPage.clickLogin();

    // ASSERT
    const errorText = await loginPage.getErrorMessage();
    expect(errorText).toContain(MESSAGES.LOGIN_MISSING_PASSWORD);
  });

  test('should dismiss error message when X button is clicked', async ({ loginPage }) => {
    // ARRANGE: trigger an error
    await loginPage.clickLogin();
    await expect(loginPage.getErrorLocator()).toBeVisible();

    // ACT: close the error
    await loginPage.closeErrorMessage();

    // ASSERT: error should no longer be visible
    await expect(loginPage.getErrorLocator()).not.toBeVisible();
  });
});

// ─── LOGIN PAGE ELEMENTS ──────────────────────────────────────────────────────
test.describe('Login — page elements', () => {

  test('should display the login button on the login page', async ({ loginPage }) => {
    // ASSERT: the login button should be visible and enabled
    await expect(loginPage.getLoginButtonLocator()).toBeVisible();
    await expect(loginPage.getLoginButtonLocator()).toBeEnabled();
  });
});
