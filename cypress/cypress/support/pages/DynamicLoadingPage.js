import { BasePage } from './BasePage';

export class DynamicLoadingPage extends BasePage {
  get path() {
    return '/dynamic_loading/1';
  }

  get startButton() {
    return cy.get('#start button');
  }

  get finish() {
    return cy.get('#finish', { timeout: 15000 });
  }

  start() {
    this.startButton.click();
    return this;
  }
}
