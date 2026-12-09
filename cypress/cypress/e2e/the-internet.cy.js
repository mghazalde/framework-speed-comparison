// The 5 shared scenarios, Cypress implementation (Page Object Model).
// Identical steps and assertions in every framework - see SCENARIOS.md.

import { AddRemovePage } from '../support/pages/AddRemovePage';
import { DropdownPage } from '../support/pages/DropdownPage';
import { DynamicLoadingPage } from '../support/pages/DynamicLoadingPage';
import { LoginPage } from '../support/pages/LoginPage';

const VALID_USER = 'tomsmith';
const VALID_PASSWORD = 'SuperSecretPassword!';

describe('The Internet - shared scenarios', () => {
  it('TC01 login with valid credentials', () => {
    const loginPage = new LoginPage().open();
    loginPage.login(VALID_USER, VALID_PASSWORD);
    loginPage.flash.should('contain', 'You logged into a secure area!');
    cy.url().should('include', '/secure');
  });

  it('TC02 login with invalid password', () => {
    const loginPage = new LoginPage().open();
    loginPage.login(VALID_USER, 'wrongpassword');
    loginPage.flash.should('contain', 'Your password is invalid!');
  });

  it('TC03 add and remove element', () => {
    const addRemovePage = new AddRemovePage().open();
    addRemovePage.addElement();
    addRemovePage.deleteButtons.should('have.length', 1);
    addRemovePage.deleteFirst();
    addRemovePage.deleteButtons.should('have.length', 0);
  });

  it('TC04 dropdown selection', () => {
    const dropdownPage = new DropdownPage().open();
    dropdownPage.selectByLabel('Option 1');
    dropdownPage.dropdown.should('have.value', '1');
    dropdownPage.selectByLabel('Option 2');
    dropdownPage.dropdown.should('have.value', '2');
  });

  it('TC05 dynamic loading', () => {
    const dynamicLoadingPage = new DynamicLoadingPage().open();
    dynamicLoadingPage.start();
    dynamicLoadingPage.finish
      .should('be.visible')
      .and('contain', 'Hello World!');
  });
});
