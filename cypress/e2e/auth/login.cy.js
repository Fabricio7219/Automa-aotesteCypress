describe('Auth - SauceDemo', () => {
  beforeEach(() => {
    cy.fixture('users').as('users');
  });

  it('deve realizar login com sucesso', function () {
    cy.loginSauceDemo(this.users.validUser.username, this.users.validUser.password);
    cy.url().should('include', '/inventory.html');
    cy.get('[data-test="title"]').should('contain', 'Products');
  });

  it('deve exibir erro em login invalido', function () {
    cy.loginSauceDemo(this.users.invalidUser.username, this.users.invalidUser.password);
    cy.get('[data-test="error"]').should('be.visible');
  });
});
