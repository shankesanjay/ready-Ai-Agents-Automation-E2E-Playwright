import { test as base, expect } from '@playwright/test';
import { getRequiredCredentials } from '../config/environment';
import { DashboardPage } from '../pages/DashboardPage';
import { LoginPage } from '../pages/LoginPage';
import { logger } from '../utils/logger';

type FrameworkFixtures = {
  loginPage: LoginPage;
  dashboardPage: DashboardPage;
  authenticatedDashboard: DashboardPage;
};

export const test = base.extend<FrameworkFixtures>({
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },
  dashboardPage: async ({ page }, use) => {
    await use(new DashboardPage(page));
  },
  authenticatedDashboard: async ({ loginPage, dashboardPage }, use) => {
    const credentials = getRequiredCredentials();
    logger.info('Authenticating with the configured demo account');
    await loginPage.open();
    await loginPage.login(credentials.username, credentials.password);
    await dashboardPage.expectLoaded();
    await use(dashboardPage);
  }
});

export { expect };
