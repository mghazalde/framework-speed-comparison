import { BasePage } from './BasePage';

export class AddRemovePage extends BasePage {
  get path() {
    return '/add_remove_elements/';
  }

  get addButton() {
    return cy.contains('button', 'Add Element');
  }

  get deleteButtons() {
    return cy.get('.added-manually');
  }

  addElement() {
    this.addButton.click();
    return this;
  }

  deleteFirst() {
    this.deleteButtons.first().click();
    return this;
  }
}
