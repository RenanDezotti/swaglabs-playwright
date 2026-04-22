/**
 * BASE PAGE — pages/BasePage.ts
 * ==============================
 * WHAT IS THIS?
 * Every page object in this project extends this class.
 * It holds the Playwright `page` object and common methods
 * that all pages share (navigate, waitForLoad, etc.).
 *
 * WHY DO WE NEED A BASE CLASS?
 * Without it, every page object would repeat the same constructor
 * and the same helper methods. The Base Page removes that duplication.
 * This is the DRY principle: Don't Repeat Yourself.
 *
 * PATTERN: Page Object Model (POM)
 * Instead of writing page.click('#login-button') in every test,
 * we encapsulate it inside a class method: loginPage.clickLogin().
 * Tests become readable like plain English sentences.
 */

import { Page, Locator } from '@playwright/test';

export class BasePage {

  // The `page` object is Playwright's main tool.
  // It represents the browser tab and gives access to everything:
  // navigation, clicking, typing, reading text, screenshots, etc.
  protected page: Page;

  /**
   * Constructor — runs every time you create a new page object.
   * @param page - the Playwright Page instance, injected from the test
   */
  constructor(page: Page) {
    this.page = page;
  }

  /**
   * Navigate to a specific URL path.
   * Because baseURL is set in playwright.config.ts,
   * goto('/inventory.html') goes to https://www.saucedemo.com/inventory.html
   *
   * @param path - the URL path to navigate to (e.g. '/', '/inventory.html')
   */
  async goto(path: string = '/'): Promise<void> {
    await this.page.goto(path);
  }

  /**
   * Wait until the page has finished loading all network requests.
   * Useful after navigation or after submitting a form.
   */
  async waitForPageLoad(): Promise<void> {
    await this.page.waitForLoadState('networkidle');
  }

  /**
   * Get the current page title.
   * Useful for assertions: expect(await page.getTitle()).toBe('...')
   */
  async getTitle(): Promise<string> {
    return this.page.title();
  }

  /**
   * Get the current URL.
   * Useful to assert navigation happened correctly.
   */
  getCurrentUrl(): string {
    return this.page.url();
  }

  /**
   * Take a screenshot and save it to a file.
   * Useful for debugging failures.
   *
   * @param name - the filename for the screenshot (without extension)
   */
  async takeScreenshot(name: string): Promise<void> {
    await this.page.screenshot({
      path: `./test-results/screenshots/${name}.png`,
      fullPage: true,
    });
  }
}
