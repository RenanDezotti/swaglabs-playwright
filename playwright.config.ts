/**
 * PLAYWRIGHT CONFIGURATION FILE
 * ==============================
 * This file controls everything about how Playwright runs your tests.
 * It is the first file Playwright reads when you run `npx playwright test`.
 *
 * KEY CONCEPTS:
 * - projects: define different test "layers" matching the Testing Pyramid
 * - use: default settings shared by all tests (browser, viewport, base URL)
 * - reporter: how test results are displayed and saved
 */

import { defineConfig, devices } from '@playwright/test';

export default defineConfig({

  // ─── WHERE ARE THE TESTS? ─────────────────────────────────────────────────
  // Playwright will look for test files inside this folder recursively.
  testDir: './tests',

  // ─── PARALLEL EXECUTION ───────────────────────────────────────────────────
  // fullyParallel: true → all test files run at the same time (faster).
  // In CI environments this is always a good idea.
  fullyParallel: true,

  // ─── FAIL FAST IN CI ──────────────────────────────────────────────────────
  // forbidOnly: in CI, if someone accidentally commits a `.only` test
  // (which would run only that one test), the pipeline will fail loudly.
  // process.env.CI is automatically set to "true" by GitHub Actions.
  forbidOnly: !!process.env.CI,

  // ─── RETRIES ──────────────────────────────────────────────────────────────
  // In CI: retry a failing test 2 times before marking it as truly failed.
  // Locally: no retries, so you see failures immediately while developing.
  retries: process.env.CI ? 2 : 0,

  // ─── WORKERS ──────────────────────────────────────────────────────────────
  // How many browser instances run at the same time.
  // In CI: 1 worker (safer, avoids resource issues on GitHub Actions runners).
  // Locally: Playwright chooses automatically based on your CPU.
  workers: process.env.CI ? 1 : undefined,

  // ─── REPORTERS ────────────────────────────────────────────────────────────
  // Reporters control how results are shown.
  // - 'html': generates a beautiful visual report in ./playwright-report/
  //   Run `npm run test:report` to open it after the tests finish.
  // - 'list': prints results line by line in the terminal (good for CI logs).
  reporter: [
    ['html', { outputFolder: 'playwright-report', open: 'never' }],
    ['list'],
  ],

  // ─── SHARED SETTINGS ──────────────────────────────────────────────────────
  // These settings apply to ALL tests across ALL projects below.
  use: {
    // baseURL: instead of writing full URLs in tests, you write just the path.
    // page.goto('/') is the same as page.goto('https://www.saucedemo.com/')
    baseURL: 'https://www.saucedemo.com',

    // trace: saves a full recording of the test (network, screenshots, DOM).
    // 'on-first-retry' = only record when a test fails and is being retried.
    // Open traces with: npx playwright show-trace trace.zip
    trace: 'on-first-retry',

    // screenshot: take a screenshot automatically when a test fails.
    screenshot: 'only-on-failure',

    // video: record a video of the browser when a test fails.
    video: 'on-first-retry',
  },

  // ─── TESTING PYRAMID — PROJECTS ───────────────────────────────────────────
  // Each "project" is a separate test suite.
  // We follow the Testing Pyramid: more unit tests, fewer E2E tests.
  //
  //         ▲  E2E tests (few, slow, realistic)
  //        ▲▲▲ Integration tests (medium)
  //      ▲▲▲▲▲ Unit tests (many, fast, isolated)
  //
  projects: [

    // ── LAYER 1: UNIT TESTS ─────────────────────────────────────────────────
    // Test individual functions and logic in complete isolation.
    // No browser needed — these are the fastest tests.
    {
      name: 'unit',
      testDir: './tests/unit',
      use: {
        ...devices['Desktop Chrome'],
      },
    },

    // ── LAYER 2: INTEGRATION TESTS ──────────────────────────────────────────
    // Test how different parts work together (e.g. login → cart → checkout).
    // Uses a real browser but tests focused workflows, not full user journeys.
    {
      name: 'integration',
      testDir: './tests/integration',
      use: {
        ...devices['Desktop Chrome'],
      },
    },

    // ── LAYER 3: E2E TESTS ──────────────────────────────────────────────────
    // Full end-to-end user journeys tested on multiple browsers.
    // These are the slowest — keep them focused on critical paths only.
    {
      name: 'e2e',
      testDir: './tests/e2e',
      use: {
        ...devices['Desktop Chrome'],
      },
    },

    // ── E2E ON FIREFOX ──────────────────────────────────────────────────────
    // Cross-browser testing: run the same E2E tests on Firefox too.
    {
      name: 'e2e-firefox',
      testDir: './tests/e2e',
      use: {
        ...devices['Desktop Firefox'],
      },
    },
  ],
});
