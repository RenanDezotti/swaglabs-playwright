/**
 * CART PAGE — pages/CartPage.ts
 * ===============================
 * WHAT IS THIS?
 * This class represents the shopping cart page (/cart.html).
 * Users land here after clicking the cart icon on the inventory page.
 */

import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class CartPage extends BasePage {

  private readonly pageTitle: Locator;
  private readonly cartItems: Locator;
  private readonly checkoutButton: Locator;
  private readonly continueShoppingButton: Locator;

  constructor(page: Page) {
    super(page);

    this.pageTitle             = page.locator('.title');
    this.cartItems             = page.locator('.cart_item');
    this.checkoutButton        = page.getByRole('button', { name: 'Checkout' });
    this.continueShoppingButton = page.getByRole('button', { name: 'Continue Shopping' });
  }

  // ─── ACTIONS ──────────────────────────────────────────────────────────────

  async navigate(): Promise<void> {
    await this.goto('/cart.html');
    await this.waitForPageLoad();
  }

  /**
   * Click the Checkout button to proceed to checkout.
   */
  async clickCheckout(): Promise<void> {
    await this.checkoutButton.click();
  }

  /**
   * Click Continue Shopping to go back to the inventory page.
   */
  async clickContinueShopping(): Promise<void> {
    await this.continueShoppingButton.click();
  }

  /**
   * Remove a specific item from the cart by its product name.
   *
   * @param productName - the exact product name to remove
   */
  async removeItem(productName: string): Promise<void> {
    await this.cartItems
      .filter({ hasText: productName })
      .getByRole('button', { name: /remove/i })
      .click();
  }

  // ─── GETTERS ──────────────────────────────────────────────────────────────

  /**
   * Count how many items are currently in the cart.
   */
  async getCartItemCount(): Promise<number> {
    return this.cartItems.count();
  }

  /**
   * Get the name of a cart item by its index (0-based).
   */
  async getItemName(index: number): Promise<string | null> {
    return this.cartItems
      .nth(index)
      .locator('.inventory_item_name')
      .textContent();
  }

  /**
   * Get the price of a cart item by its index (0-based).
   */
  async getItemPrice(index: number): Promise<string | null> {
    return this.cartItems
      .nth(index)
      .locator('.inventory_item_price')
      .textContent();
  }

  /**
   * Check if a specific product is in the cart.
   *
   * @param productName - the product name to look for
   */
  async isItemInCart(productName: string): Promise<boolean> {
    const count = await this.cartItems
      .filter({ hasText: productName })
      .count();
    return count > 0;
  }

  getPageTitleLocator(): Locator {
    return this.pageTitle;
  }

  getCheckoutButtonLocator(): Locator {
    return this.checkoutButton;
  }
}
