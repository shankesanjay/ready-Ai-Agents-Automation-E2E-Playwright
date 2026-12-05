import { resolve } from 'node:path';
import { test, expect } from '../fixtures/test';
import { environment, getRequiredCredentials } from '../config/environment';
import { readExcelRows } from '../readers/excelReader';
import { readJsonFile } from '../readers/jsonReader';
import { logger } from '../utils/logger';

type EmptyLoginCase = {
  username: string;
  password: string;
  requiredCount: number;
};

function isEmptyLoginCase(value: unknown): value is EmptyLoginCase {
  if (typeof value !== 'object' || value === null) return false;
  const candidate = value as Record<string, unknown>;
  return (
    typeof candidate.username === 'string' &&
    typeof candidate.password === 'string' &&
    typeof candidate.requiredCount === 'number'
  );
}

test.describe('OrangeHRM authentication', () => {
  test('logs in and displays the dashboard', async ({ loginPage, dashboardPage }) => {
    const credentials = getRequiredCredentials();
    logger.info('Running valid-login scenario');
    await loginPage.open();
    await loginPage.login(credentials.username, credentials.password);
    await dashboardPage.expectLoaded();
  });

  test('shows an invalid-credentials message for invalid login data', async ({ loginPage }) => {
    const rows = await readExcelRows(
      resolve(__dirname, '../test-data/login-cases.xlsx'),
      'InvalidLogin'
    );
    const usernameCase = rows.find((row) => row.Scenario === 'invalid-username');
    const passwordCase = rows.find((row) => row.Scenario === 'invalid-password');
    expect(usernameCase, 'Excel data must include an invalid-username case').toBeDefined();
    expect(passwordCase, 'Excel data must include an invalid-password case').toBeDefined();

    const validCredentials = getRequiredCredentials();
    const cases = [
      {
        username: usernameCase?.Username ?? '',
        password: validCredentials.password
      },
      {
        username: validCredentials.username,
        password: passwordCase?.Password ?? ''
      }
    ];

    for (const credentials of cases) {
      await loginPage.open();
      await loginPage.login(credentials.username, credentials.password);
      await expect(loginPage.invalidCredentialsMessage).toBeVisible();
      await expect(loginPage.username).toBeVisible();
    }
  });

  test('shows required-field validation for empty credentials', async ({ loginPage }) => {
    const data = await readJsonFile<EmptyLoginCase>(
      resolve(__dirname, '../test-data/empty-login.json'),
      isEmptyLoginCase
    );
    await loginPage.open();
    await loginPage.login(data.username, data.password);
    await expect(loginPage.requiredMessages).toHaveCount(data.requiredCount);
    await expect(loginPage.requiredMessages.first()).toBeVisible();
    await loginPage.expectLoginPage();
  });
});

test.describe('OrangeHRM dashboard', () => {
  test('loads the dashboard for an authenticated user', async ({ authenticatedDashboard }) => {
    await authenticatedDashboard.expectLoaded();
    await expect(authenticatedDashboard.heading).toBeVisible();
  });

  test('logs out and returns to the login page', async ({
    authenticatedDashboard,
    loginPage
  }) => {
    await authenticatedDashboard.logout();
    await loginPage.expectLoginPage();
    await expect(loginPage.loginButton).toBeVisible();
    await expect(loginPage.username).toBeVisible();
    await expect(loginPage.password).toBeVisible();
  });
});

test('uses the configured OrangeHRM application URL', async ({ page }) => {
  await page.goto(environment.baseUrl);
  await expect(page).toHaveURL(new RegExp(environment.baseUrl.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')));
});
