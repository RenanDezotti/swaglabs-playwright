/**
 * INVENTORY PAGE — pages/InventoryPage.ts
 * =========================================
 * WHAT IS THIS?
 * This class represents the product listing page (/inventory.html).
 * It is the page users land on after a successful login.
 *
 * NEW CONCEPTS IN THIS FILE:
 * - locator.nth(index): selects the Nth matching element (0-based)
 * - locator.filter(): narrows a list of elements by text or child content
 * - locator.count(): returns how many matching elements exist
 * - chaining locators: page.locator('.parent').locator('.child')
 */

import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class InventoryPage extends BasePage {

  // ─── LOCATORS ─────────────────────────────────────────────────────────────

  // The page title ("Products") — confirms we are on the right page
  private readonly pageTitle: Locator;

  // All product cards on the page
  // .inventory_item matches every product card in the grid
  private readonly productItems: Locator;

  // The shopping cart icon with the item count badge
  private readonly cartIcon: Locator;

  // The cart badge showing number of items (only visible when cart is not empty)
  private readonly cartBadge: Locator;

  // The sort dropdown (A-Z, Z-A, Price low-high, Price high-low)
  private readonly sortDropdown: Locator;

  // The burger menu button (top left hamburger icon)
  private readonly menuButton: Locator;

  constructor(page: Page) {
    super(page);

    this.pageTitle    = page.locator('.title');
    this.productItems = page.locator('.inventory_item');
    this.cartIcon     = page.locator('.shopping_cart_link');
    this.cartBadge    = page.locator('.shopping_cart_badge');
    this.sortDropdown = page.locator('[data-test="product_sort_container"]');
    this.menuButton   = page.getByRole('button', { name: 'Open Menu' });
  }

  // ─── NAVIGATION ───────────────────────────────────────────────────────────

  /**
   * Navigate directly to the inventory page.
   * Note: This only works if the user is already logged in.
   * Playwright stores the browser session between steps in a test.
   */
  async navigate(): Promise<void> {
    await this.goto('/inventory.html');
    await this.waitForPageLoad();
  }

  /**
   * Click the shopping cart icon to go to the cart page.
   */
  async goToCart(): Promise<void> {
    await this.cartIcon.click();
  }

  // ─── PRODUCT ACTIONS ──────────────────────────────────────────────────────

  /**
   * Add a product to the cart by its exact name.
   *
   * HOW THIS WORKS:
   * 1. productItems → finds all .inventory_item elements
   * 2. .filter({ hasText: productName }) → keeps only the one containing that name
   * 3. .getByRole('button', { name: /add to cart/i }) → finds the button inside it
   * 4. .click() → clicks it
   *
   * The regex /add to cart/i makes the match case-insensitive.
   *
   * @param productName - the exact product name visible on the page
   */
  async addProductToCart(productName: string): Promise<void> {
    await this.productItems
      .filter({ hasText: productName })
      .getByRole('button', { name: /add to cart/i })
      .click();
  }

  /**
   * Remove a product from the cart (on the inventory page, after adding it).
   * The button text changes from "Add to cart" to "Remove" after adding.
   *
   * @param productName - the exact product name to remove
   */
  async removeProductFromCart(productName: string): Promise<void> {
    await this.productItems
      .filter({ hasText: productName })
      .getByRole('button', { name: /remove/i })
      .click();
  }

  /**
   * Get the name of the Nth product in the list (0-based index).
   * Useful for dynamic tests that do not hardcode product names.
   *
   * @param index - 0 = first product, 1 = second, etc.
   */
  async getProductNameByIndex(index: number): Promise<string | null> {
    return this.productItems
      .nth(index)
      .locator('.inventory_item_name')
      .textContent();
  }

  /**
   * Get the price of a product by its name.
   * Returns the price as a string including the $ sign (e.g. "$29.99").
   *
   * @param productName - the product name to look up
   */
  async getProductPrice(productName: string): Promise<string | null> {
    return this.productItems
      .filter({ hasText: productName })
      .locator('.inventory_item_price')
      .textContent();
  }

  /**
   * Sort the product list using the dropdown.
   *
   * @param option - one of: 'az' | 'za' | 'lohi' | 'hilo'
   *   az   = Name (A to Z)
   *   za   = Name (Z to A)
   *   lohi = Price (low to high)
   *   hilo = Price (high to low)
   */
  async sortProductsBy(option: 'az' | 'za' | 'lohi' | 'hilo'): Promise<void> {
    await this.sortDropdown.selectOption(option);
  }

  // ─── GETTERS ──────────────────────────────────────────────────────────────

  /**
   * Get the page title text. Should be "Products".
   */
  async getPageTitle(): Promise<string | null> {
    return this.pageTitle.textContent();
  }

  /**
   * Count how many products are currently visible on the page.
   * Expected: 6 products for a standard Swag Labs account.
   */
  async getProductCount(): Promise<number> {
    return this.productItems.count();
  }

  /**
   * Get the number shown on the cart badge (e.g. "2" when 2 items are in cart).
   * Returns null if the badge is not visible (cart is empty).
   */
  async getCartBadgeCount(): Promise<string | null> {
    const isVisible = await this.cartBadge.isVisible();
    if (!isVisible) return null;
    return this.cartBadge.textContent();
  }

  /**
   * Return the page title Locator — for use in expect() assertions.
   */
  getTitleLocator(): Locator {
    return this.pageTitle;
  }

  /**
   * Return the cart badge Locator — for use in expect() assertions.
   */
  getCartBadgeLocator(): Locator {
    return this.cartBadge;
  }
}
