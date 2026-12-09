import type { Page } from '@playwright/test';

export abstract class BasePage {
  abstract readonly path: string;

  constructor(protected readonly page: Page) {}

  async open(): Promise<this> {
    await this.page.goto(this.path);
    return this;
  }
}
