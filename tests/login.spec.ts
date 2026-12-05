import { expect, test } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

const validUsername = process.env.VALID_USERNAME ?? 'Admin';
const validPassword = process.env.VALID_PASSWORD ?? 'admin123';

test.describe('OrangeHRM login', () => {
  test.beforeEach(async ({ page }) => {
    await new LoginPage(page).open();
  });

  test('accepts the valid Admin credentials', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.login(validUsername, validPassword);

    await expect(loginPage.dashboardHeading).toBeVisible();
  });

  test('shows an invalid-credentials message for an unknown username', async ({
    page
  }) => {
    const loginPage = new LoginPage(page);

    await loginPage.login('invalid_user', validPassword);

    await loginPage.expectLoginError();
  });

  test('shows an invalid-credentials message for an incorrect password', async ({
    page
  }) => {
    const loginPage = new LoginPage(page);

    await loginPage.login(validUsername, 'incorrect_password');

    await loginPage.expectLoginError();
  });

  test('shows required messages when both credentials are empty', async ({
    page
  }) => {
    const loginPage = new LoginPage(page);

    await loginPage.loginButton.click();

    await loginPage.expectRequiredFieldMessages();
  });

  test('navigates to the dashboard after a successful login', async ({
    page
  }) => {
    const loginPage = new LoginPage(page);

    await loginPage.login(validUsername, validPassword);

    await loginPage.expectDashboard();
  });
});
