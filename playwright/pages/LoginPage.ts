import type { Locator, Page } from '@playwright/test';

import { BasePage } from './BasePage';

export class LoginPage extends BasePage {
  readonly path = '/login';

  readonly username: Locator = this.page.locator('#username');
  readonly password: Locator = this.page.locator('#password');
  readonly submit: Locator = this.page.locator('button[type="submit"]');
  readonly flash: Locator = this.page.locator('#flash');

  constructor(page: Page) {
    super(page);
  }

  async login(username: string, password: string): Promise<this> {
    await this.username.fill(username);
    await this.password.fill(password);
    await this.submit.click();
    return this;
  }
}
