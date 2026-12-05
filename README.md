# AI Agents Automation - Playwright E2E

TypeScript end-to-end browser automation using Playwright. This repository contains a root-level test suite and a separate OrangeHRM test framework in `aiAgent-Framework/`.

## Prerequisites

- Node.js and npm
- Chromium browser dependencies installed by Playwright
- Authorized credentials for authenticated OrangeHRM tests

## Root test suite

From the repository root, install dependencies and the Chromium browser:

```powershell
npm install
npx playwright install chromium
```

Run the root tests:

```powershell
npm test
npm run test:headed
npm run test:debug
```

The root suite includes OrangeHRM login scenarios and a TodoMVC browser test. The Playwright base URL defaults to `https://demo.playwright.dev`; the login page defaults to the OrangeHRM public demo URL.

The login test credentials can be overridden for the current PowerShell session:

```powershell
$env:VALID_USERNAME = "your-authorized-username"
$env:VALID_PASSWORD = "your-authorized-password"
npm test
```

The root Playwright configuration is `playwright.config.ts`. HTML reports are written to `reports/html-report/` and can be opened with:

```powershell
npm run test:report
```

## OrangeHRM framework

`aiAgent-Framework/` is a separate npm project. It includes page objects, reusable fixtures, JSON and Excel data readers, structured logging, and HTML, JSON, and Excel reporting.

Install dependencies and the Chromium browser:

```powershell
cd aiAgent-Framework
npm install
npx playwright install chromium
```

Authenticated tests require OrangeHRM credentials. Set them in the current PowerShell session:

```powershell
$env:ORANGEHRM_USERNAME = "your-authorized-username"
$env:ORANGEHRM_PASSWORD = "your-authorized-password"
```

Optional framework settings:

```powershell
$env:APP_URL = "https://opensource-demo.orangehrmlive.com"
$env:LOG_LEVEL = "info"
```

Run type checking and tests from `aiAgent-Framework/`:

```powershell
npm run typecheck
npm test
npm run test:headed
npm run test:debug
```

The framework defaults to the OrangeHRM public demo URL. Its HTML report can be opened with:

```powershell
npm run report:html
```

Framework outputs:

- HTML report: `aiAgent-Framework/reports/html/`
- JSON results: `aiAgent-Framework/reports/results.json`
- Excel results: `aiAgent-Framework/reports/results.xlsx`
- Application log: `aiAgent-Framework/logs/test-run.log`
- Playwright artifacts: `aiAgent-Framework/test-results/`

## Project structure

```text
.
├── .github/
│   └── agents/             # GitHub Copilot agent profiles
├── pages/                  # Root-suite page objects
├── tests/                  # Root Playwright tests
├── playwright.config.ts    # Root Playwright configuration
└── aiAgent-Framework/
    ├── config/             # Environment and credential configuration
    ├── fixtures/           # Reusable Playwright fixtures
    ├── pages/              # Framework page objects
    ├── readers/            # JSON and Excel data readers
    ├── reporters/          # Excel reporter
    ├── test-data/          # Non-secret test data
    ├── tests/              # Framework test cases
    └── utils/              # Logging utilities
```

## Copilot agents

The `.github/agents/` directory contains specialized GitHub Copilot agent profiles for the test lifecycle. These are instructions for Copilot agents; they do not run automatically as part of `npm test`.

- **QA Orchestrator** (`qa-orchestrator.agent.md`) coordinates planning, browser inspection, test authoring, execution, validation, debugging, reporting, review, and framework work.
- **Browser Agent** (`browser-agent.agent.md`) uses Playwright browser tools to inspect pages and perform UI interactions with accessible locators.
- **Test Generator** (`test-generator.agent.md`) creates reusable TypeScript Playwright tests using Page Object Model, fixtures, stable locators, and assertions.
- **Validation Agent** (`validation-agent.agent.md`) compares actual UI or API behavior with expected results and reports evidence-based pass/fail outcomes.
- **Debug Agent** (`debug-agent.agent.md`) investigates failed tests using logs, screenshots, traces, and error messages to identify likely root causes.
- **Reporting Agent** (`reporting-agent.agent.md`) summarizes actual execution results, including pass/fail counts, failures, and report locations.
- **Reviewer** (`reviewer.agent.md`) checks code for incorrect behavior and missing tests, and reports actionable findings without editing files.
- **Framework Architect** (`framework-architect.agent.md`) designs and maintains the Playwright TypeScript framework, including its POM, fixtures, test data, configuration, and reporting.

The orchestrator also refers to a **Test Planner** role, but this repository does not currently contain a corresponding Test Planner profile in `.github/agents/`.

## Security and publishing

Do not commit passwords, tokens, or other secrets. Review generated reports, logs, screenshots, and test artifacts before adding them to version control. Check `.gitignore` before publishing: if it excludes `/aiAgent-Framework/`, remove that rule if the nested framework should be included in the repository.
