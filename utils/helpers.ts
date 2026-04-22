/**
 * HELPER UTILITIES — utils/helpers.ts
 * =====================================
 * WHAT IS THIS?
 * Pure utility functions used across the project.
 * "Pure" means: given the same input, always returns the same output.
 * No side effects. No browser interaction. Easy to unit test.
 *
 * These are the functions tested in tests/unit/utils.spec.ts.
 */

/**
 * Format a number as a USD price string.
 * @example formatPrice(9.99) → '$9.99'
 * @example formatPrice(10)   → '$10.00'
 */
export function formatPrice(amount: number): string {
  return `$${amount.toFixed(2)}`;
}

/**
 * Parse a price string (with $ prefix) into a number.
 * @example parsePrice('$29.99') → 29.99
 * @example parsePrice('')       → 0
 */
export function parsePrice(priceString: string): number {
  if (!priceString) return 0;
  const cleaned = priceString.replace('$', '').trim();
  const parsed = parseFloat(cleaned);
  return isNaN(parsed) ? 0 : parsed;
}

/**
 * Validate whether a string is a valid email address.
 * Uses a simple regex — not exhaustive, but covers common cases.
 * @example isValidEmail('user@example.com') → true
 * @example isValidEmail('notanemail')       → false
 */
export function isValidEmail(email: string): boolean {
  if (!email) return false;
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

/**
 * Truncate a string to a maximum length, appending '...' if truncated.
 * @example truncateText('Hello World', 5) → 'Hello...'
 * @example truncateText('Hi', 10)         → 'Hi'
 */
export function truncateText(text: string, maxLength: number): string {
  if (!text) return '';
  if (text.length <= maxLength) return text;
  return text.slice(0, maxLength) + '...';
}

/**
 * Capitalise the first letter of a string.
 * @example capitalise('hello') → 'Hello'
 */
export function capitalise(text: string): string {
  if (!text) return '';
  return text.charAt(0).toUpperCase() + text.slice(1);
}

/**
 * Generate a random string of a given length.
 * Useful for creating unique test data at runtime.
 * @param length - how many characters to generate
 */
export function randomString(length: number): string {
  const chars = 'abcdefghijklmnopqrstuvwxyz0123456789';
  return Array.from({ length }, () =>
    chars.charAt(Math.floor(Math.random() * chars.length))
  ).join('');
}

/**
 * Wait for a given number of milliseconds.
 * Use sparingly — prefer Playwright's built-in waitFor methods.
 * This is useful only when you need a deliberate pause.
 *
 * @param ms - milliseconds to wait
 */
export function sleep(ms: number): Promise<void> {
  return new Promise(resolve => setTimeout(resolve, ms));
}
