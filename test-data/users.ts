/**
 * TEST DATA — test-data/users.ts
 * ================================
 * WHAT IS THIS?
 * This file stores all test data in one place.
 * Tests import their data from here instead of having hardcoded strings.
 *
 * WHY CENTRALISE TEST DATA?
 * Imagine you have 20 tests using the password "secret_sauce".
 * If Swag Labs changes the password, you update ONE file, not 20 tests.
 * This is the Single Source of Truth principle.
 *
 * SWAG LABS USERS:
 * The app provides several built-in test accounts, each with different behaviour.
 * This is a great real-world example of test data covering different scenarios.
 */

// ─── USER TYPE DEFINITION ─────────────────────────────────────────────────────
// TypeScript interface: defines the shape of a user object.
// Every user object MUST have these exact properties with these types.
// If you add a user without one of these, TypeScript will show an error.
export interface User {
  username: string;
  password: string;
  description: string; // explains what this user is for in tests
}

// ─── SWAG LABS TEST USERS ─────────────────────────────────────────────────────
export const USERS = {

  /**
   * STANDARD USER — the main happy-path user.
   * Use this in most tests where you just need to be logged in.
   */
  STANDARD: {
    username: 'standard_user',
    password: 'secret_sauce',
    description: 'Standard user — full access, normal behaviour',
  } as User,

  /**
   * LOCKED OUT USER — login is blocked for this account.
   * Use this to test the "locked out" error message scenario.
   */
  LOCKED_OUT: {
    username: 'locked_out_user',
    password: 'secret_sauce',
    description: 'Locked out user — login should be rejected',
  } as User,

  /**
   * PROBLEM USER — some images and buttons are broken.
   * Use this to test how the app behaves with broken elements.
   */
  PROBLEM: {
    username: 'problem_user',
    password: 'secret_sauce',
    description: 'Problem user — some UI elements are intentionally broken',
  } as User,

  /**
   * PERFORMANCE GLITCH USER — the app responds very slowly for this user.
   * Use this to test timeouts and loading states.
   */
  PERFORMANCE_GLITCH: {
    username: 'performance_glitch_user',
    password: 'secret_sauce',
    description: 'Performance glitch user — app is intentionally slow',
  } as User,

  /**
   * INVALID USER — does not exist in the system.
   * Use this to test the "wrong credentials" error message.
   */
  INVALID: {
    username: 'invalid_user',
    password: 'wrong_password',
    description: 'Invalid user — should trigger wrong credentials error',
  } as User,
} as const;

// ─── CHECKOUT DATA ────────────────────────────────────────────────────────────
export interface CheckoutInfo {
  firstName: string;
  lastName: string;
  postalCode: string;
}

export const CHECKOUT_INFO = {
  VALID: {
    firstName: 'John',
    lastName: 'Doe',
    postalCode: 'D01 ABC',
  } as CheckoutInfo,

  MISSING_FIRST_NAME: {
    firstName: '',
    lastName: 'Doe',
    postalCode: 'D01 ABC',
  } as CheckoutInfo,

  MISSING_POSTAL_CODE: {
    firstName: 'John',
    lastName: 'Doe',
    postalCode: '',
  } as CheckoutInfo,
} as const;

// ─── PRODUCT DATA ─────────────────────────────────────────────────────────────
export const PRODUCTS = {
  BACKPACK: 'Sauce Labs Backpack',
  BIKE_LIGHT: 'Sauce Labs Bike Light',
  BOLT_SHIRT: 'Sauce Labs Bolt T-Shirt',
  FLEECE_JACKET: 'Sauce Labs Fleece Jacket',
  ONESIE: 'Sauce Labs Onesie',
  RED_SHIRT: 'Test.allTheThings() T-Shirt (Red)',
} as const;

// ─── EXPECTED MESSAGES ────────────────────────────────────────────────────────
// Store expected error/success messages here so tests don't have hardcoded strings.
export const MESSAGES = {
  LOGIN_LOCKED_OUT: 'Epic sadface: Sorry, this user has been locked out.',
  LOGIN_WRONG_CREDENTIALS: 'Epic sadface: Username and password do not match any user in this service',
  LOGIN_MISSING_USERNAME: 'Epic sadface: Username is required',
  LOGIN_MISSING_PASSWORD: 'Epic sadface: Password is required',
  ORDER_CONFIRMATION: 'Thank you for your order!',
  CHECKOUT_MISSING_FIRST_NAME: 'Error: First Name is required',
  CHECKOUT_MISSING_POSTAL_CODE: 'Error: Postal Code is required',
} as const;
