/**
 * E2E TESTS — tests/e2e/purchase-journey.spec.ts
 * =================================================
 * TESTING PYRAMID — LAYER 3 (top / narrowest layer)
 * ===================================================
 *
 * WHAT ARE E2E TESTS?
 * End-to-End tests simulate a complete real user journey through the application.
 * They test the ENTIRE flow from start to finish — exactly as a user would do it.
 *
 * KEY DIFFERENCES FROM INTEGRATION TESTS:
 * - Integration tests: test one FEATURE (e.g. login, cart)
 * - E2E tests: test one complete USER JOURNEY (e.g. visit site → login → add item → checkout → confirm)
 *
 * HOW MANY E2E TESTS SHOULD I HAVE?
 * FEW. E2E tests are the most expensive:
 *   - Slowest to run (they go through the full browser)
 *   - Most brittle (one UI change can break many tests)
 *   - Hardest to debug when they fail
 *
 * Focus E2E tests on CRITICAL PATHS — the journeys that must always work:
 *   - The main purchase flow
 *   - The login/logout flow
 *   - The most important business-critical scenarios
 *
 * ANNOTATIONS:
 * @tag: used to filter tests from the command line
 *   npx playwright test --grep @smoke   → runs only smoke tests
 *   npx playwright test --grep @e2e     → runs only E2E tests
 */

import { test, expect } from '../../fixtures';
import { USERS, PRODUCTS, CHECKOUT_INFO, MESSAGES } from '../../test-data/users';

// ─── COMPLETE PURCHASE JOURNEY ────────────────────────────────────────────────
test.describe('Complete purchase journey @e2e', () => {

  /**
   * SMOKE TEST: The most critical path.
   * If this test fails, something fundamental is broken.
   *
   * Journey:
   *   1. Visit site
   *   2. Log in
   *   3. Add a product to cart
   *   4. Go to cart
   *   5. Proceed to checkout
   *   6. Fill in personal info
   *   7. Confirm order
   *   8. See success page
   */
  test('should complete a full purchase from login to order confirmation @smoke', async ({
    page,
    loginPage,
    inventoryPage,
    cartPage,
    checkoutPage,
  }) => {
    // ── STEP 1: Login ────────────────────────────────────────────────────────
    await loginPage.navigate();
    await loginPage.login(USERS.STANDARD.username, USERS.STANDARD.password);

    // Verify we are on the inventory page before continuing
    await expect(page).toHaveURL(/inventory/);

    // ── STEP 2: Add a product to cart ────────────────────────────────────────
    await inventoryPage.addProductToCart(PRODUCTS.BACKPACK);

    // Verify the cart badge shows 1 item
    await expect(inventoryPage.getCartBadgeLocator()).toHaveText('1');

    // ── STEP 3: Go to cart ───────────────────────────────────────────────────
    await inventoryPage.goToCart();
    await expect(page).toHaveURL(/cart/);

    // Verify the product is in the cart
    expect(await cartPage.isItemInCart(PRODUCTS.BACKPACK)).toBe(true);

    // ── STEP 4: Start checkout ───────────────────────────────────────────────
    await cartPage.clickCheckout();
    await expect(page).toHaveURL(/checkout-step-one/);

    // ── STEP 5: Fill personal information ───────────────────────────────────
    const { firstName, lastName, postalCode } = CHECKOUT_INFO.VALID;
    await checkoutPage.fillPersonalInfo(firstName, lastName, postalCode);

    // Should move to step 2 automatically after clicking Continue
    await expect(page).toHaveURL(/checkout-step-two/);

    // ── STEP 6: Review and confirm ───────────────────────────────────────────
    // Verify there is an order total shown before confirming
    const total = await checkoutPage.getOrderTotalText();
    expect(total).not.toBeNull();
    expect(total).toContain('Total');

    await checkoutPage.clickFinish();

    // ── STEP 7: Verify order confirmation ───────────────────────────────────
    await expect(page).toHaveURL(/checkout-complete/);
    await expect(checkoutPage.getConfirmationHeaderLocator()).toHaveText(
      MESSAGES.ORDER_CONFIRMATION
    );
  });

  /**
   * Journey with multiple products.
   * Tests that multi-item orders work correctly end-to-end.
   */
  test('should complete a purchase with multiple products @e2e', async ({
    page,
    loginPage,
    inventoryPage,
    cartPage,
    checkoutPage,
  }) => {
    // Login
    await loginPage.navigate();
    await loginPage.login(USERS.STANDARD.username, USERS.STANDARD.password);

    // Add two products
    await inventoryPage.addProductToCart(PRODUCTS.BACKPACK);
    await inventoryPage.addProductToCart(PRODUCTS.BIKE_LIGHT);
    await expect(inventoryPage.getCartBadgeLocator()).toHaveText('2');

    // Go to cart, verify both items present
    await inventoryPage.goToCart();
    expect(await cartPage.getCartItemCount()).toBe(2);

    // Checkout
    await cartPage.clickCheckout();
    await checkoutPage.fillPersonalInfo(
      CHECKOUT_INFO.VALID.firstName,
      CHECKOUT_INFO.VALID.lastName,
      CHECKOUT_INFO.VALID.postalCode
    );
    await checkoutPage.clickFinish();

    // Confirm success
    await expect(checkoutPage.getConfirmationHeaderLocator()).toHaveText(
      MESSAGES.ORDER_CONFIRMATION
    );
  });
});

// ─── CHECKOUT VALIDATION ──────────────────────────────────────────────────────
test.describe('Checkout validation @e2e', () => {

  test('should show error when first name is missing during checkout', async ({
    loginPage,
    inventoryPage,
    cartPage,
    checkoutPage,
  }) => {
    // Setup: login and add item
    await loginPage.navigate();
    await loginPage.login(USERS.STANDARD.username, USERS.STANDARD.password);
    await inventoryPage.addProductToCart(PRODUCTS.BACKPACK);
    await inventoryPage.goToCart();
    await cartPage.clickCheckout();

    // ACT: submit without first name
    await checkoutPage.fillPersonalInfo(
      CHECKOUT_INFO.MISSING_FIRST_NAME.firstName,
      CHECKOUT_INFO.MISSING_FIRST_NAME.lastName,
      CHECKOUT_INFO.MISSING_FIRST_NAME.postalCode
    );

    // ASSERT
    await expect(checkoutPage.getErrorLocator()).toBeVisible();
    const errorText = await checkoutPage.getErrorMessage();
    expect(errorText).toContain(MESSAGES.CHECKOUT_MISSING_FIRST_NAME);
  });
});
