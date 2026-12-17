# Playwright Automation – August 2026

A browser and API automation practice project built with **Playwright Test**, **TypeScript**, and **Node.js**. The project includes UI automation examples, page objects, a custom login fixture, authentication examples, API tests, and browser-interaction demonstrations.

## Tech stack

- Node.js 20 or later (Playwright Test `1.65.1` requires Node.js 20+)
- Playwright Test `@playwright/test` `^1.65.1`
- TypeScript test files (`.spec.ts`)
- `dotenv` for environment configuration
- Chromium browser project

## Project structure


playwright_Aug_batch_2026/
├── playwright.config.ts             # Playwright projects, browser options, reporters
├── package.json                     # Project dependencies
├── package-lock.json                # Locked dependency versions
├── src/                             # Sample input files
├── testdata/
│   ├── .env                          # Local environment settings (keep private)
│   └── testdata.json                 # JSON test data, including OrangeHRM login data
├── playwright/
│   └── .auth/                        # Generated authentication state, when used
└── tests/
    ├── LoginToOrangeHrmApp.spec.ts   # OrangeHRM login and profile tests
    ├── pages/
    │   ├── LoginPage.spec.ts         # Login page-object methods and locators
    │   └── DashboardPage.spec.ts     # Dashboard page-object methods and locators
    ├── fixtures/
    │   └── Loginfixturetest.spec.ts  # Custom logged-in page fixture
    ├── api_automation/               # API automation examples
    ├── globalsetupteardown/          # Global setup and teardown examples
    └── *.spec.ts                     # Other Playwright practice tests
```

Playwright's generated `test-results/` and `playwright-report/` folders are test outputs, not source code.

## Getting started

### 1. Install Node.js

Install Node.js **20 or later**, then verify the installation:

```bash
node --version
npm --version
```

### 2. Install project dependencies

Run these commands from the project root:

```bash
npm ci
npx playwright install chromium
```

On a Linux machine where Playwright's browser system dependencies are not installed, use:

```bash
npx playwright install --with-deps chromium
```

### 3. Configure environment values

The OrangeHRM test reads `baseUrl` and `dashboardUrl` from `testdata/.env` through `dotenv`.

Create `testdata/.env` locally with values for your target environment:

```dotenv
baseUrl=https://opensource-demo.orangehrmlive.com/web/index.php/auth/login
dashboardUrl=https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index
```

The login test data is currently read from `testdata/testdata.json`, under `userdata.username` and `userdata.password`.

Do not put real passwords, access tokens, or other secrets in source control. In the current repository snapshot, `testdata/.env` is tracked by Git. Before pushing this project, remove it from tracking and add it to `.gitignore`:

```bash
git rm --cached testdata/.env
```

Add this entry to `.gitignore`:

```gitignore
testdata/.env
```

If the tracked file ever contained a real credential, rotate that credential. For CI, store environment values as GitLab CI/CD variables instead of committing a `.env` file. The current test still reads the username and password from `testdata/testdata.json`; move those credentials to environment variables and update the test before using real account credentials in CI.

## Running tests

Run the requested OrangeHRM test spec in Chromium with the browser in headed mode:

```bash
npx playwright test tests/LoginToOrangeHrmApp.spec.ts --project=chromium --headed
```

This command selects the **spec file**. In the current version of `LoginToOrangeHrmApp.spec.ts`, there are two active tests and one skipped test, so both active tests in that file will run.

Other useful commands:

```bash
# Run all tests selected by the Playwright configuration
npx playwright test

# Run the selected spec in Chromium using headless mode
npx playwright test tests/LoginToOrangeHrmApp.spec.ts --project=chromium

# Run a single test by matching its title
npx playwright test tests/LoginToOrangeHrmApp.spec.ts --project=chromium -g "verifylogin to orangeHrm app"

# Open the most recently generated HTML report
npx playwright show-report
```

## Playwright configuration

The current `playwright.config.ts` configures:

- `testDir: './tests'`
- `fullyParallel: false`
- Two projects named `api` and `chromium`; the requested OrangeHRM browser test uses `chromium`.
- The Desktop Chrome device profile and a `1366 × 728` viewport for Chromium.
- The HTML reporter.
- Screenshots on failure and video retention on failure.
- Trace collection (`trace: 'on'`).
- In CI, one worker, two retries, and `forbidOnly` to prevent accidentally committed `test.only` tests.

## GitLab CI Runner notes

To run the same headed command on a **Linux Docker GitLab Runner**, the job needs a virtual display. A typical command is:

```bash
xvfb-run --auto-servernum npx playwright test tests/LoginToOrangeHrmApp.spec.ts --project=chromium --headed
```

The runner also needs Node.js 20+, the project dependencies, and the Playwright Chromium browser plus its system dependencies. Set `baseUrl` and `dashboardUrl` as GitLab CI/CD variables so they are available as environment variables in the job. The current test data file must also be handled appropriately for the login credentials, as described above.

A GitLab pipeline configuration belongs in a file named **`.gitlab-ci.yml`** at the repository root. GitHub Actions uses a different location and format: **`.github/workflows/<workflow-name>.yml`**. These files are not interchangeable.

## Reports and debugging

After a test run:

- `playwright-report/` contains the HTML report.
- `test-results/` contains test artifacts such as traces, screenshots, and videos when produced by the configured options.
- Open the HTML report with `npx playwright show-report`.

When a test fails, inspect the HTML report and the corresponding contents under `test-results/` to investigate the failure.
