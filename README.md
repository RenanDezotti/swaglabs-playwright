# Swag Labs — Playwright Automation Project

A portfolio automation project built with **Playwright** and **TypeScript**, following the **Testing Pyramid** and **Page Object Model** patterns, with a full **CI/CD pipeline** via GitHub Actions.

---

## Project overview

This project automates the [Swag Labs](https://www.saucedemo.com) e-commerce demo application. It was built as a portfolio project to demonstrate real-world QA automation skills relevant to the Irish job market.

**What is tested:**
- Login (valid credentials, invalid credentials, locked-out user, validation errors)
- Shopping cart (add items, remove items, cart badge updates)
- Full purchase journey (login → add to cart → checkout → order confirmation)
- Checkout validation (missing required fields)

---

## Tech stack

| Tool | Purpose |
|---|---|
| [Playwright](https://playwright.dev) | Browser automation framework |
| TypeScript | Type-safe JavaScript |
| GitHub Actions | CI/CD pipeline |
| Page Object Model | Test architecture pattern |
| Testing Pyramid | Test strategy (unit → integration → E2E) |

---

## Project structure

```
swaglabs-playwright/
│
├── pages/                    # Page Object Model classes
│   ├── BasePage.ts           # Shared base class for all pages
│   ├── LoginPage.ts          # Login page interactions
│   ├── InventoryPage.ts      # Product listing page
│   ├── CartPage.ts           # Shopping cart page
│   └── CheckoutPage.ts       # Checkout steps 1 and 2
│
├── tests/
│   ├── unit/                 # Layer 1 — fast, isolated logic tests
│   │   └── utils.spec.ts
│   ├── integration/          # Layer 2 — feature-level browser tests
│   │   ├── login.spec.ts
│   │   └── cart.spec.ts
│   └── e2e/                  # Layer 3 — full user journey tests
│       └── purchase-journey.spec.ts
│
├── fixtures/
│   └── index.ts              # Custom Playwright fixtures (reusable setup)
│
├── test-data/
│   └── users.ts              # Centralised test data and constants
│
├── utils/
│   └── helpers.ts            # Pure utility functions
│
├── .github/
│   └── workflows/
│       └── playwright.yml    # CI/CD pipeline definition
│
├── playwright.config.ts      # Playwright configuration
├── tsconfig.json             # TypeScript configuration
└── package.json
```

---

## Testing pyramid

```
        ▲  E2E tests        — few, full user journeys, multiple browsers
       ▲▲▲ Integration tests — feature-level, real browser, focused scope
     ▲▲▲▲▲ Unit tests        — many, fast, no browser, logic only
```

| Layer | Files | What it tests |
|---|---|---|
| Unit | `tests/unit/` | Utility functions in isolation |
| Integration | `tests/integration/` | Login feature, cart feature |
| E2E | `tests/e2e/` | Complete purchase journeys |

---

## How to install

**Prerequisites:** Node.js 18 or higher

```bash
# Clone the repository
git clone https://github.com/your-username/swaglabs-playwright.git
cd swaglabs-playwright

# Install dependencies
npm install

# Install Playwright browsers
npx playwright install
```

---

## How to run the tests

```bash
# Run all tests
npm test

# Run only unit tests (fastest)
npm run test:unit

# Run only integration tests
npm run test:integration

# Run only E2E tests
npm run test:e2e

# Run tests with the browser visible (headed mode)
npm run test:headed

# Run only smoke tests (critical path)
npx playwright test --grep @smoke

# Open the interactive Playwright UI
npm run test:ui
```

---

## View test reports

After running tests, open the HTML report:

```bash
npm run test:report
```

The report shows:
- Pass / fail status per test
- Screenshots on failure
- Video recording on failure
- Full trace viewer (network, DOM, screenshots)

---

## CI/CD pipeline

The GitHub Actions workflow (`.github/workflows/playwright.yml`) runs automatically:

| Trigger | What runs |
|---|---|
| Push to `main` | Unit → Integration → E2E (Chromium + Firefox) |
| Pull request to `main` | Same as above |
| Daily schedule (8am UTC) | Smoke tests only |
| Manual trigger | Any of the above |

**Pipeline stages:**
1. **Unit + Integration** — runs first, fast feedback (~2 min)
2. **E2E on Chromium** — runs in parallel after stage 1 passes
3. **E2E on Firefox** — runs in parallel with Chromium E2E

Test reports are saved as artifacts and available for download from the GitHub Actions tab for 30 days.

---

## Test accounts

Swag Labs provides built-in test accounts:

| Username | Password | Behaviour |
|---|---|---|
| `standard_user` | `secret_sauce` | Normal user — used in most tests |
| `locked_out_user` | `secret_sauce` | Login rejected — used in negative tests |
| `problem_user` | `secret_sauce` | Some UI elements intentionally broken |
| `performance_glitch_user` | `secret_sauce` | App is intentionally slow |

---

## Key design decisions

**Why Page Object Model?**
POM separates test logic from page interaction. When the UI changes, you update one class — not every test. Tests read like user actions: `loginPage.login(user, pass)` instead of `page.fill('#user-input', user)`.

**Why custom fixtures?**
Fixtures avoid repeating login code in every test that needs an authenticated user. The `authenticatedInventoryPage` fixture logs in automatically before the test runs.

**Why centralised test data?**
If Swag Labs changed a product name or error message, you update one file (`test-data/users.ts`) instead of searching every test file.

**Why `getByRole()` over CSS selectors?**
Role-based locators are tied to the semantic meaning of elements (button, heading, link). They are more resilient to HTML changes and also verify accessibility.

---

## Author

Built by Renan Dezotti as a QA automation portfolio project.
