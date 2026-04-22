/**
 * LOGIN PAGE — pages/LoginPage.ts
 * =================================
 * WHAT IS THIS?
 * This class represents the Swag Labs login page (https://www.saucedemo.com/).
 * It maps every interactive element on the page to a named property,
 * and wraps every user action in a clearly named method.
 *
 * WHAT IS A LOCATOR?
 * A Locator is Playwright's way of finding an element on the page.
 * It is "lazy" — it does not search for the element immediately.
 * It only searches when you actually use it (click, fill, etc.).
 * This makes locators resilient to timing issues.
 *
 * WHICH LOCATOR STRATEGY SHOULD I USE?
 * Priority order (best → avoid):
 *   1. getByRole()    → finds by ARIA role — most accessible and resilient
 *   2. getByLabel()   → finds form fields by their label text
 *   3. getByText()    → finds by visible text content
 *   4. getByTestId()  → finds by data-testid attribute (when devs add them)
 *   5. locator('css') → CSS selector — last resort, breaks easily
 *
 * WHY AVOID CSS SELECTORS?
 * CSS selectors like '#login-button' break whenever a developer
 * renames a class or id. Role-based locators are tied to the
 * semantic meaning of the element, which changes much less often.
 */

import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class LoginPage extends BasePage {

  // ─── LOCATORS ─────────────────────────────────────────────────────────────
  // Each locator is a private property of this class.
  // Private means only methods inside LoginPage can use them directly.
  // Tests interact with the page through the public methods below.

  // The username input field — found by its placeholder text
  private readonly usernameInput: Locator;

  // The password input field — found by its placeholder text
  private readonly passwordInput: Locator;

  // The login button — found by its role (button) and visible name
  private readonly loginButton: Locator;

  // The error message container — appears when login fails
  private readonly errorMessage: Locator;

  // The error close button (the X icon on the error message)
  private readonly errorCloseButton: Locator;

  /**
   * Constructor — defines all locators for this page.
   * Locators are defined here, not in each method, so they are
   * reusable and easy to update in one place.
   *
   * @param page - the Playwright Page instance
   */
  constructor(page: Page) {
    super(page); // call the BasePage constructor

    this.usernameInput = page.getByPlaceholder('Username');
    this.passwordInput = page.getByPlaceholder('Password');
    this.loginButton   = page.getByRole('button', { name: 'Login' });
    this.errorMessage  = page.locator('[data-test="error"]');
    this.errorCloseButton = page.locator('.error-button');
  }

  // ─── ACTIONS ──────────────────────────────────────────────────────────────
  // Actions are public methods. Tests call these methods, not the locators.
  // Each method does exactly one thing and has a descriptive name.

  /**
   * Navigate to the login page.
   * Swag Labs login is at the root path '/'.
   */
  async navigate(): Promise<void> {
    await this.goto('/');
    await this.waitForPageLoad();
  }

  /**
   * Type a username into the username input field.
   * @param username - the username string to type
   */
  async enterUsername(username: string): Promise<void> {
    await this.usernameInput.fill(username);
  }

  /**
   * Type a password into the password input field.
   * @param password - the password string to type
   */
  async enterPassword(password: string): Promise<void> {
    await this.passwordInput.fill(password);
  }

  /**
   * Click the Login button.
   */
  async clickLogin(): Promise<void> {
    await this.loginButton.click();
  }

  /**
   * HIGH-LEVEL ACTION: Perform a complete login in one step.
   * This combines enterUsername + enterPassword + clickLogin.
   * Most tests will use this method instead of the three separate ones.
   *
   * @param username - the username to log in with
   * @param password - the password to log in with
   */
  async login(username: string, password: string): Promise<void> {
    await this.enterUsername(username);
    await this.enterPassword(password);
    await this.clickLogin();
  }

  /**
   * Click the X button to close the error message banner.
   */
  async closeErrorMessage(): Promise<void> {
    await this.errorCloseButton.click();
  }

  // ─── GETTERS (for assertions in tests) ────────────────────────────────────
  // These methods return values or locators so tests can assert on them.
  // Naming convention: getXxx() returns a value, errorMessageLocator() returns a locator.

  /**
   * Get the text content of the error message.
   * Returns null if no error is visible.
   */
  async getErrorMessage(): Promise<string | null> {
    return this.errorMessage.textContent();
  }

  /**
   * Check whether the error message is currently visible on the page.
   */
  async isErrorVisible(): Promise<boolean> {
    return this.errorMessage.isVisible();
  }

  /**
   * Return the error message Locator directly.
   * Useful when a test wants to use Playwright's expect() assertions
   * directly on the locator: expect(loginPage.getErrorLocator()).toBeVisible()
   */
  getErrorLocator(): Locator {
    return this.errorMessage;
  }

  /**
   * Return the login button Locator.
   * Useful for asserting the button is visible and enabled.
   */
  getLoginButtonLocator(): Locator {
    return this.loginButton;
  }
}
