/**
 * FIXTURES — fixtures/index.ts
 * ==============================
 * WHAT IS A FIXTURE?
 * A fixture is setup code that runs before your test and teardown
 * code that runs after. Playwright has built-in fixtures (page, browser, context)
 * but you can create your own custom fixtures.
 *
 * WHAT PROBLEM DO FIXTURES SOLVE?
 * Without fixtures, every test that needs to be logged in would repeat:
 *   await page.goto('/')
 *   await page.fill('#username', 'standard_user')
 *   await page.fill('#password', 'secret_sauce')
 *   await page.click('#login-button')
 *
 * With the `authenticatedPage` fixture below, tests just declare:
 *   test('...', async ({ inventoryPage }) => { ... })
 * ...and they are already logged in. Clean and DRY.
 *
 * HOW DOES IT WORK?
 * Playwright's `test.extend()` lets you add new fixtures to the default `test` object.
 * You export your own `test` function that includes the extra fixtures.
 * Tests import from this file instead of from '@playwright/test'.
 */

import { test as base } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';
import { CartPage } from '../pages/CartPage';
import { CheckoutPage } from '../pages/CheckoutPage';
import { USERS } from '../test-data/users';

// ─── FIXTURE TYPE DEFINITION ──────────────────────────────────────────────────
// TypeScript requires us to define the shape of our custom fixtures.
// This tells TypeScript: "our extended test has these extra properties available."
type CustomFixtures = {
  loginPage: LoginPage;
  inventoryPage: InventoryPage;
  cartPage: CartPage;
  checkoutPage: CheckoutPage;
  authenticatedInventoryPage: InventoryPage; // pre-logged-in version
};

// ─── EXTENDED TEST OBJECT ─────────────────────────────────────────────────────
export const test = base.extend<CustomFixtures>({

  /**
   * loginPage fixture
   * Creates a LoginPage instance and navigates to the login page.
   * Use in tests that need to test the login form itself.
   *
   * Usage: test('...', async ({ loginPage }) => { ... })
   */
  loginPage: async ({ page }, use) => {
    const loginPage = new LoginPage(page);
    await loginPage.navigate();
    // `use` passes the fixture to the test.
    // Code AFTER use() runs after the test finishes (teardown).
    await use(loginPage);
  },

  /**
   * inventoryPage fixture
   * Creates an InventoryPage instance. Does NOT log in automatically.
   * Use in integration tests where you manage login yourself.
   */
  inventoryPage: async ({ page }, use) => {
    const inventoryPage = new InventoryPage(page);
    await use(inventoryPage);
  },

  /**
   * cartPage fixture
   * Creates a CartPage instance.
   */
  cartPage: async ({ page }, use) => {
    const cartPage = new CartPage(page);
    await use(cartPage);
  },

  /**
   * checkoutPage fixture
   * Creates a CheckoutPage instance.
   */
  checkoutPage: async ({ page }, use) => {
    const checkoutPage = new CheckoutPage(page);
    await use(checkoutPage);
  },

  /**
   * authenticatedInventoryPage fixture
   * Logs in as the standard user and lands on the inventory page.
   * Use in tests that need a logged-in starting point.
   *
   * This is the most commonly used custom fixture in this project.
   *
   * Usage: test('...', async ({ authenticatedInventoryPage }) => { ... })
   */
  authenticatedInventoryPage: async ({ page }, use) => {
    // 1. Navigate to login page
    const loginPage = new LoginPage(page);
    await loginPage.navigate();

    // 2. Log in as the standard user
    await loginPage.login(USERS.STANDARD.username, USERS.STANDARD.password);

    // 3. Create and return the InventoryPage (we are now on it)
    const inventoryPage = new InventoryPage(page);
    await use(inventoryPage);
  },
});

// Re-export expect so tests can import both from this file
export { expect } from '@playwright/test';
