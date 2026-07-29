#test cases
# Playwright-SauceDemo-POM

End-to-End test automation framework for **https://www.saucedemo.com/**, built with
**Playwright + JavaScript**, using the **Page Object Model (POM)**.

## Tech stack

- Playwright Test (`@playwright/test`)
- JavaScript (CommonJS)
- Page Object Model
- Custom fixtures (`fixtures/pageFixtures.js`) that inject page objects into tests
- JSON test data (`fixtures/testData.json`)
- HTML + JUnit reports
- GitHub Actions CI

## Project structure

```
Playwright-SauceDemo-POM/
├── pages/                      # Page Object classes (one per screen)
│   ├── LoginPage.js
│   ├── InventoryPage.js
│   ├── CartPage.js
│   ├── CheckoutPage.js
│   ├── CheckoutOverviewPage.js
│   └── CheckoutCompletePage.js
├── tests/                      # Spec files, one per module
│   ├── login.spec.js           # TC_001 - TC_008
│   ├── inventory.spec.js       # TC_009 - TC_016
│   ├── cart.spec.js            # TC_017 - TC_020
│   └── checkout.spec.js        # TC_021 - TC_025
├── fixtures/
│   ├── testData.json           # Users, checkout data, expected messages
│   └── pageFixtures.js         # Extends Playwright test with page-object fixtures
├── utils/
│   ├── BasePage.js             # Shared reusable Playwright actions
│   └── Helper.js                # Misc helpers (price parsing, sorting checks, etc.)
├── screenshots/                # Manual + on-failure screenshots
├── reports/                    # HTML + JUnit reports (generated, gitignored)
├── .github/workflows/playwright.yml   # CI pipeline
├── playwright.config.js
├── package.json
├── .env.example
└── .gitignore
```

## 1. Prerequisites

- Node.js 18+ installed
- VS Code (recommended) with the **Playwright Test for VSCode** extension
- Git installed and a GitHub account

## 2. Setup from scratch

```bash
# 1. Create/clone the project folder, then inside it:
npm init -y                      # only if starting truly from zero
npm install -D @playwright/test
npx playwright install           # downloads Chromium, Firefox, WebKit

# 2. Verify install
npx playwright --version
```

Since you said Playwright is already installed in VS Code, just run:

```bash
npm install
npx playwright install --with-deps
```

## 3. Running the tests

```bash
# Run everything, all browsers (chromium, firefox, webkit)
npx playwright test

# Run only Chromium
npx playwright test --project=chromium

# Run headed (see the browser)
npm run test:headed

# Interactive UI mode (best for debugging/authoring)
npm run test:ui

# Run a single module
npm run test:login
npm run test:inventory
npm run test:cart
npm run test:checkout

# Run a single test case by title
npx playwright test -g "TC_001"
```

## 4. Viewing the HTML report

```bash
npm run report
```

This opens `reports/html-report/index.html` — pass/fail per test, traces,
screenshots and videos for failures (configured via `trace: 'retain-on-failure'`,
`screenshot: 'only-on-failure'`, `video: 'retain-on-failure'` in `playwright.config.js`).

## 5. Environment configuration

Copy `.env.example` to `.env` if you want to override the base URL (e.g. to
point at a staging environment later):

```bash
cp .env.example .env
```

`playwright.config.js` reads `BASE_URL` via `process.env.BASE_URL`, falling back
to `https://www.saucedemo.com/`.

## 6. Test case coverage (25 TCs)

| Module    | File               | Test Cases    |
|-----------|--------------------|---------------|
| Login     | tests/login.spec.js     | TC_001 – TC_008 |
| Inventory | tests/inventory.spec.js | TC_009 – TC_016 |
| Cart      | tests/cart.spec.js      | TC_017 – TC_020 |
| Checkout  | tests/checkout.spec.js  | TC_021 – TC_025 |

Each `test()` title in the spec files is prefixed with its TC ID (e.g.
`TC_007 - Verify login using locked_out_user`) so results map 1:1 back to the
test case sheet.

## 7. Pushing this to GitHub and working as a team

### A. First-time push (do this once, as the framework owner)

```bash
cd Playwright-SauceDemo-POM
git init
git add .
git commit -m "chore: initial Playwright POM framework for SauceDemo"
git branch -M main

# Create an empty repo on GitHub first (via github.com -> New repository),
# do NOT initialize it with a README there, then:
git remote add origin https://github.com/<your-org-or-username>/Playwright-SauceDemo-POM.git
git push -u origin main
```

### B. Inviting your team

On GitHub → repo → **Settings → Collaborators and teams** → add teammates
(or add them to the org team with write access if it's an org repo).

### C. Team branching workflow (recommended)

Use short-lived feature branches + Pull Requests instead of pushing directly to `main`:

```bash
git checkout -b feature/checkout-tests
# ...make changes...
git add .
git commit -m "test: add checkout module test cases"
git push -u origin feature/checkout-tests
```

Then open a Pull Request on GitHub into `main`, get it reviewed, and merge.
This keeps `main` always green and lets CI gate merges.

### D. Suggested branch protection (Settings → Branches → main)

- Require a pull request before merging
- Require status checks to pass (the `Playwright E2E Tests` workflow below)
- Require at least 1 approving review

### E. Continuous Integration

`.github/workflows/playwright.yml` is already included. It automatically:

- Runs on every push/PR to `main`/`master`/`develop`
- Installs dependencies and Playwright browsers
- Runs the full suite across chromium/firefox/webkit
- Uploads the HTML report and JUnit results as workflow artifacts (downloadable
  from the Actions run page, retained 14 days)

No extra setup needed — once this repo is pushed to GitHub, the workflow runs
automatically from the Actions tab.

## 8. Design notes / industry practices used

- **POM**: every screen is a class extending `BasePage`, exposing only
  locators + intent-revealing methods (`login()`, `addProductToCart()`, etc.) —
  tests never touch raw selectors.
- **Fixtures over manual instantiation**: `pageFixtures.js` injects ready-to-use
  page objects into each test via Playwright's native fixture system, so specs
  stay declarative.
- **Centralized test data**: credentials, checkout data, and expected error
  strings live in `testData.json`, not hardcoded in specs — one place to update.
- **Config-driven environments**: `baseURL` comes from `.env`/`BASE_URL`, not
  hardcoded, so the same suite can point at other environments later.
- **Resilient reporting**: traces/videos/screenshots captured only on failure
  (keeps CI artifacts small) plus an HTML report and JUnit XML for dashboards.
- **CI-ready**: GitHub Actions workflow included so the suite runs on every PR.
