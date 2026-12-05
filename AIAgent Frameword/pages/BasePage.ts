import type { Locator, Page } from '@playwright/test';
import { logger } from '../utils/logger';

export abstract class BasePage {
  protected constructor(protected readonly page: Page) {}

  async selectDropdownOption(dropdown: Locator, optionName: string): Promise<void> {
    const tagName = await dropdown.evaluate((element) => element.tagName.toLowerCase());
    if (tagName === 'select') {
      await dropdown.selectOption({ label: optionName });
      return;
    }

    await dropdown.click();
    await this.page.getByRole('option', { name: optionName, exact: true }).click();
  }

  getTableRow(table: Locator, rowText: string): Locator {
    return table.getByRole('row').filter({ hasText: rowText });
  }

  async uploadFile(fileInput: Locator, filePath: string): Promise<void> {
    logger.info({ filePath }, 'Uploading file');
    await fileInput.setInputFiles(filePath);
  }
}
