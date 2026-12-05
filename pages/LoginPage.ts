import { expect, Locator, Page } from '@playwright/test';

const appUrl =
  process.env.APP_URL ?? 'https://opensource-demo.orangehrmlive.com';

export class LoginPage {
  readonly page: Page;
  readonly username: Locator;
  readonly password: Locator;
  readonly loginButton: Locator;
  readonly loginError: Locator;
  readonly requiredMessages: Locator;
  readonly dashboardHeading: Locator;

  constructor(page: Page) {
    this.page = page;
    this.username = page.getByRole('textbox', { name: 'Username' });
    this.password = page.getByRole('textbox', { name: 'Password' });
    this.loginButton = page.getByRole('button', { name: 'Login', exact: true });
    this.loginError = page.getByText('Invalid credentials', { exact: true });
    this.requiredMessages = page.getByText('Required', { exact: true });
    this.dashboardHeading = page.getByRole('heading', {
      name: 'Dashboard',
      exact: true
    });
  }

  async open(): Promise<void> {
    const baseUrl = appUrl.replace(/\/+$/, '');
    await this.page.goto(`${baseUrl}/web/index.php/auth/login`);
  }

  async login(username: string, password: string): Promise<void> {
    await this.username.fill(username);
    await this.password.fill(password);
    await this.loginButton.click();
  }

  async expectLoginError(): Promise<void> {
    await expect(this.loginError).toBeVisible();
  }

  async expectRequiredFieldMessages(): Promise<void> {
    await expect(this.requiredMessages).toHaveCount(2);
    await expect(this.requiredMessages.nth(0)).toBeVisible();
    await expect(this.requiredMessages.nth(1)).toBeVisible();
  }

  async expectDashboard(): Promise<void> {
    await expect(this.page).toHaveURL(
      /\/web\/index\.php\/dashboard\/index(?:\?.*)?$/
    );
    await expect(this.dashboardHeading).toBeVisible();
  }
}
