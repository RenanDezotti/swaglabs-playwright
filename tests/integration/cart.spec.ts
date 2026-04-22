/**
 * CART INTEGRATION TESTS — tests/integration/cart.spec.ts
 * =========================================================
 * TESTING PYRAMID — LAYER 2 (middle layer)
 *
 * WHAT DO WE TEST HERE?
 * The shopping cart feature:
 *   - Adding a product updates the cart badge
 *   - Multiple products can be added
 *   - Removing a product updates the badge
 *   - Cart page shows correct item details
 *
 * NOTE ON FIXTURES:
 * We use `authenticatedInventoryPage` — this fixture automatically logs in
 * before the test starts. We do not repeat the login steps in every test.
 */

import { test, expect } from '../../fixtures';
import { PRODUCTS } from '../../test-data/users';

test.describe('Shopping cart', () => {

  test('should show cart badge with count 1 after adding one product', async ({
    authenticatedInventoryPage,
  }) => {
    // ACT
    await authenticatedInventoryPage.addProductToCart(PRODUCTS.BACKPACK);

    // ASSERT: badge should now show "1"
    await expect(authenticatedInventoryPage.getCartBadgeLocator()).toHaveText('1');
  });

  test('should increment cart badge when multiple products are added', async ({
    authenticatedInventoryPage,
  }) => {
    // ACT
    await authenticatedInventoryPage.addProductToCart(PRODUCTS.BACKPACK);
    await authenticatedInventoryPage.addProductToCart(PRODUCTS.BIKE_LIGHT);

    // ASSERT: badge shows "2"
    await expect(authenticatedInventoryPage.getCartBadgeLocator()).toHaveText('2');
  });

  test('should hide cart badge when the only product is removed', async ({
    authenticatedInventoryPage,
  }) => {
    // ARRANGE: add then remove
    await authenticatedInventoryPage.addProductToCart(PRODUCTS.BACKPACK);
    await expect(authenticatedInventoryPage.getCartBadgeLocator()).toBeVisible();

    // ACT: remove the product
    await authenticatedInventoryPage.removeProductFromCart(PRODUCTS.BACKPACK);

    // ASSERT: badge should disappear when cart is empty
    await expect(authenticatedInventoryPage.getCartBadgeLocator()).not.toBeVisible();
  });

  test('should show added product in the cart page', async ({
    authenticatedInventoryPage,
    cartPage,
  }) => {
    // ARRANGE: add a product
    await authenticatedInventoryPage.addProductToCart(PRODUCTS.BACKPACK);

    // ACT: navigate to cart
    await authenticatedInventoryPage.goToCart();

    // ASSERT: product should be listed in the cart
    const isInCart = await cartPage.isItemInCart(PRODUCTS.BACKPACK);
    expect(isInCart).toBe(true);
  });

  test('should show correct item count in cart page', async ({
    authenticatedInventoryPage,
    cartPage,
  }) => {
    // ARRANGE: add two products
    await authenticatedInventoryPage.addProductToCart(PRODUCTS.BACKPACK);
    await authenticatedInventoryPage.addProductToCart(PRODUCTS.BIKE_LIGHT);

    // ACT
    await authenticatedInventoryPage.goToCart();

    // ASSERT
    const count = await cartPage.getCartItemCount();
    expect(count).toBe(2);
  });

  test('should allow removing an item directly from the cart page', async ({
    authenticatedInventoryPage,
    cartPage,
  }) => {
    // ARRANGE
    await authenticatedInventoryPage.addProductToCart(PRODUCTS.BACKPACK);
    await authenticatedInventoryPage.addProductToCart(PRODUCTS.BIKE_LIGHT);
    await authenticatedInventoryPage.goToCart();

    // ACT: remove one item from the cart page
    await cartPage.removeItem(PRODUCTS.BACKPACK);

    // ASSERT: only one item remains
    const count = await cartPage.getCartItemCount();
    expect(count).toBe(1);

    // And it should be the bike light, not the backpack
    const isBackpackInCart = await cartPage.isItemInCart(PRODUCTS.BACKPACK);
    expect(isBackpackInCart).toBe(false);
  });
});
