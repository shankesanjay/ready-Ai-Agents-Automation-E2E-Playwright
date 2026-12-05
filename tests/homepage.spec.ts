
import { test, expect } from '@playwright/test';

test('Verify Todo application', async ({ page }) => {

  await page.goto('/todomvc');

  await expect(page).toHaveTitle(/TodoMVC/);

  const todoInput = page.getByPlaceholder(
    'What needs to be done?'
  );

  await todoInput.fill('Playwright MCP Testing');

  await todoInput.press('Enter');

  await expect(
    page.getByText('Playwright MCP Testing')
  ).toBeVisible();

});
