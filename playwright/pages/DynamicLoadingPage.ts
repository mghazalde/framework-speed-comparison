import type { Locator, Page } from '@playwright/test';

import { BasePage } from './BasePage';

export class DynamicLoadingPage extends BasePage {
  readonly path = '/dynamic_loading/1';

  readonly startButton: Locator = this.page.locator('#start button');
  readonly finish: Locator = this.page.locator('#finish');

  constructor(page: Page) {
    super(page);
  }

  async start(): Promise<this> {
    await this.startButton.click();
    return this;
  }
}
