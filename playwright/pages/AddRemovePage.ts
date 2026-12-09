import type { Locator, Page } from '@playwright/test';

import { BasePage } from './BasePage';

export class AddRemovePage extends BasePage {
  readonly path = '/add_remove_elements/';

  readonly addButton: Locator = this.page.getByRole('button', {
    name: 'Add Element',
  });
  readonly deleteButtons: Locator = this.page.locator('.added-manually');

  constructor(page: Page) {
    super(page);
  }

  async addElement(): Promise<this> {
    await this.addButton.click();
    return this;
  }

  async deleteFirst(): Promise<this> {
    await this.deleteButtons.first().click();
    return this;
  }
}
