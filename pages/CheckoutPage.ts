/**
 * CHECKOUT PAGE — pages/CheckoutPage.ts
 * ========================================
 * WHAT IS THIS?
 * Swag Labs checkout has two steps:
 *   Step 1 (/checkout-step-one.html)  → Enter personal info (name, postal code)
 *   Step 2 (/checkout-step-two.html) → Review order summary before confirming
 *
 * This single class handles BOTH steps.
 * WHY? Because both steps belong to the same checkout flow.
 * Separating them into two files would be over-engineering for this project.
 */

import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class CheckoutPage extends BasePage {

  // ─── STEP 1 LOCATORS ──────────────────────────────────────────────────────
  private readonly firstNameInput: Locator;
  private readonly lastNameInput: Locator;
  private readonly postalCodeInput: Locator;
  private readonly continueButton: Locator;
  private readonly errorMessage: Locator;

  // ─── STEP 2 LOCATORS ──────────────────────────────────────────────────────
  private readonly itemTotal: Locator;
  private readonly taxAmount: Locator;
  private readonly orderTotal: Locator;
  private readonly finishButton: Locator;
  private readonly cancelButton: Locator;

  // ─── CONFIRMATION PAGE LOCATORS ───────────────────────────────────────────
  private readonly confirmationHeader: Locator;
  private readonly backHomeButton: Locator;

  constructor(page: Page) {
    super(page);

    // Step 1
    this.firstNameInput  = page.getByPlaceholder('First Name');
    this.lastNameInput   = page.getByPlaceholder('Last Name');
    this.postalCodeInput = page.getByPlaceholder('Zip/Postal Code');
    this.continueButton  = page.getByRole('button', { name: 'Continue' });
    this.errorMessage    = page.locator('[data-test="error"]');

    // Step 2
    this.itemTotal   = page.locator('.summary_subtotal_label');
    this.taxAmount   = page.locator('.summary_tax_label');
    this.orderTotal  = page.locator('.summary_total_label');
    this.finishButton = page.getByRole('button', { name: 'Finish' });
    this.cancelButton = page.getByRole('button', { name: 'Cancel' });

    // Confirmation
    this.confirmationHeader = page.locator('.complete-header');
    this.backHomeButton     = page.getByRole('button', { name: 'Back Home' });
  }

  // ─── STEP 1 ACTIONS ───────────────────────────────────────────────────────

  /**
   * Fill in all personal information fields and click Continue.
   * This is the HIGH-LEVEL action for checkout step 1.
   *
   * @param firstName  - buyer's first name
   * @param lastName   - buyer's last name
   * @param postalCode - buyer's postal/zip code
   */
  async fillPersonalInfo(
    firstName: string,
    lastName: string,
    postalCode: string
  ): Promise<void> {
    await this.firstNameInput.fill(firstName);
    await this.lastNameInput.fill(lastName);
    await this.postalCodeInput.fill(postalCode);
    await this.continueButton.click();
  }

  // ─── STEP 2 ACTIONS ───────────────────────────────────────────────────────

  /**
   * Click Finish to place the order.
   * This navigates to the order confirmation page.
   */
  async clickFinish(): Promise<void> {
    await this.finishButton.click();
  }

  /**
   * Click Cancel to abandon the checkout and return to the inventory.
   */
  async clickCancel(): Promise<void> {
    await this.cancelButton.click();
  }

  /**
   * Click Back Home on the order confirmation page.
   */
  async clickBackHome(): Promise<void> {
    await this.backHomeButton.click();
  }

  // ─── GETTERS ──────────────────────────────────────────────────────────────

  /**
   * Get the item subtotal text (e.g. "Item total: $39.99").
   */
  async getItemTotalText(): Promise<string | null> {
    return this.itemTotal.textContent();
  }

  /**
   * Get the order total text (e.g. "Total: $43.19").
   */
  async getOrderTotalText(): Promise<string | null> {
    return this.orderTotal.textContent();
  }

  /**
   * Get the confirmation message on the success page.
   * Expected: "Thank you for your order!"
   */
  async getConfirmationMessage(): Promise<string | null> {
    return this.confirmationHeader.textContent();
  }

  /**
   * Check whether the error message is visible (step 1 validation).
   */
  async isErrorVisible(): Promise<boolean> {
    return this.errorMessage.isVisible();
  }

  async getErrorMessage(): Promise<string | null> {
    return this.errorMessage.textContent();
  }

  getConfirmationHeaderLocator(): Locator {
    return this.confirmationHeader;
  }

  getErrorLocator(): Locator {
    return this.errorMessage;
  }
}
