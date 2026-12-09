import { BasePage } from './BasePage';

export class DropdownPage extends BasePage {
  get path() {
    return '/dropdown';
  }

  get dropdown() {
    return cy.get('#dropdown');
  }

  selectByLabel(label) {
    this.dropdown.select(label);
    return this;
  }
}
