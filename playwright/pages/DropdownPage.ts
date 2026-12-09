import type { Locator, Page } from '@playwright/test';

import { BasePage } from './BasePage';

export class DropdownPage extends BasePage {
  readonly path = '/dropdown';

  readonly dropdown: Locator = this.page.locator('#dropdown');

  constructor(page: Page) {
    super(page);
  }

  async selectByLabel(label: string): Promise<this> {
    await this.dropdown.selectOption({ label });
    return this;
  }
}
