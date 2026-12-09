import { BasePage } from './BasePage';

export class LoginPage extends BasePage {
  get path() {
    return '/login';
  }

  get username() {
    return cy.get('#username');
  }

  get password() {
    return cy.get('#password');
  }

  get submit() {
    return cy.get('button[type="submit"]');
  }

  get flash() {
    return cy.get('#flash');
  }

  login(username, password) {
    this.username.type(username);
    this.password.type(password);
    this.submit.click();
    return this;
  }
}
