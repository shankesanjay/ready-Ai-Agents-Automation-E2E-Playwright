# OrangeHRM Playwright Framework

A TypeScript Playwright framework for the OrangeHRM demo, using Page Objects, reusable fixtures, JSON/Excel readers, structured logging, and HTML/JSON/Excel reports.

## Requirements

- Node.js 20 or newer
- npm
- A permitted OrangeHRM demo account

## Install and configure

```powershell
npm install
npx playwright install chromium
Copy-Item .env.example .env
```

Set `ORANGEHRM_USERNAME` and `ORANGEHRM_PASSWORD` in `.env` (or in the process environment) to credentials you are authorized to use. `APP_URL` defaults to the OrangeHRM public demo URL. Credentials are not stored in source or test data.

## Run

```powershell
npm run typecheck
npm test
npm run test:headed
npm run test:debug
```

The suite runs Chromium tests in parallel by default and retries failed tests once locally (twice in CI). Screenshots, video, and traces are retained for failures.

## Reports and logs

- HTML: `reports/html/index.html` (`npm run report:html`)
- JSON: `reports/results.json`
- Excel: `reports/results.xlsx`
- Structured application logs: `logs/test-run.log`
- Playwright artifacts: `test-results/`

## Structure

```text
config/       Environment settings and required credential checks
fixtures/     Typed Playwright page-object fixtures
pages/        BasePage, LoginPage, DashboardPage
readers/      Validated JSON and Excel data readers
reporters/    Excel Playwright reporter
test-data/    Non-secret JSON and Excel scenario data
tests/        Authentication and dashboard scenarios
utils/        Central logger
```

`BasePage` includes reusable native/custom dropdown selection, table-row lookup, and file-upload helpers for future page objects.
