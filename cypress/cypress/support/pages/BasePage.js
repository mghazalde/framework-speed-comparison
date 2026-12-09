// Shared page-object behavior: navigation against the baseUrl.
export class BasePage {
  get path() {
    return '/';
  }

  open() {
    cy.visit(this.path);
    return this;
  }
}
