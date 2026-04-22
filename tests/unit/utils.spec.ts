/**
 * UNIT TESTS — tests/unit/utils.spec.ts
 * ========================================
 * TESTING PYRAMID — LAYER 1 (bottom / widest layer)
 * ===================================================
 *
 * WHAT ARE UNIT TESTS?
 * Unit tests test a single function or small piece of logic in complete isolation.
 * They do NOT open a browser. They do NOT make HTTP requests.
 * They are the fastest tests to run.
 *
 * WHAT DO WE TEST HERE?
 * Utility functions — helper functions used by other parts of the project.
 *
 * HOW MANY UNIT TESTS SHOULD I HAVE?
 * The Testing Pyramid says: MANY unit tests.
 * Every function with logic should have unit tests covering:
 *   - the happy path (normal input → expected output)
 *   - edge cases (empty input, zero, null, boundary values)
 *   - error cases (what happens when input is wrong)
 *
 * NAMING CONVENTION:
 * describe('what we are testing') → groups related tests
 * test('should [expected behaviour] when [condition]') → each test case
 */

import { test, expect } from '@playwright/test';
import {
  formatPrice,
  parsePrice,
  isValidEmail,
  truncateText,
  capitalise,
} from '../../utils/helpers';

// ─── formatPrice ──────────────────────────────────────────────────────────────
test.describe('formatPrice', () => {

  test('should format a number as a dollar price string', () => {
    expect(formatPrice(9.99)).toBe('$9.99');
  });

  test('should format a whole number with two decimal places', () => {
    expect(formatPrice(10)).toBe('$10.00');
  });

  test('should format zero as $0.00', () => {
    expect(formatPrice(0)).toBe('$0.00');
  });

  test('should handle prices with more than two decimal places by rounding', () => {
    expect(formatPrice(9.999)).toBe('$10.00');
  });
});

// ─── parsePrice ───────────────────────────────────────────────────────────────
test.describe('parsePrice', () => {

  test('should parse a price string into a number', () => {
    expect(parsePrice('$29.99')).toBe(29.99);
  });

  test('should parse a price string without decimal part', () => {
    expect(parsePrice('$10')).toBe(10);
  });

  test('should return 0 for an empty string', () => {
    expect(parsePrice('')).toBe(0);
  });
});

// ─── isValidEmail ─────────────────────────────────────────────────────────────
test.describe('isValidEmail', () => {

  test('should return true for a valid email address', () => {
    expect(isValidEmail('user@example.com')).toBe(true);
  });

  test('should return false for an email without @ symbol', () => {
    expect(isValidEmail('userexample.com')).toBe(false);
  });

  test('should return false for an empty string', () => {
    expect(isValidEmail('')).toBe(false);
  });

  test('should return false for an email without domain', () => {
    expect(isValidEmail('user@')).toBe(false);
  });
});

// ─── truncateText ─────────────────────────────────────────────────────────────
test.describe('truncateText', () => {

  test('should return the original text when shorter than the limit', () => {
    expect(truncateText('Hello', 10)).toBe('Hello');
  });

  test('should truncate text and add ellipsis when longer than the limit', () => {
    expect(truncateText('Hello World', 5)).toBe('Hello...');
  });

  test('should return an empty string when given an empty string', () => {
    expect(truncateText('', 10)).toBe('');
  });
});

// ─── capitalise ───────────────────────────────────────────────────────────────
test.describe('capitalise', () => {

  test('should capitalise the first letter of a word', () => {
    expect(capitalise('hello')).toBe('Hello');
  });

  test('should return an empty string when given an empty string', () => {
    expect(capitalise('')).toBe('');
  });

  test('should not change a string that is already capitalised', () => {
    expect(capitalise('Hello')).toBe('Hello');
  });
});
