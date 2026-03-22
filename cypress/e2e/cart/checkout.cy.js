describe('Carrinho e Checkout - SauceDemo', () => {
  beforeEach(() => {
    cy.fixture('users').as('users');
  });

  it('deve adicionar, remover e finalizar checkout', function () {
    cy.loginSauceDemo(this.users.validUser.username, this.users.validUser.password);

    cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').click();
    cy.get('[data-test="add-to-cart-sauce-labs-bike-light"]').click();
    cy.get('[data-test="add-to-cart-sauce-labs-bolt-t-shirt"]').click();

    cy.get('[data-test="shopping-cart-link"]').click();
    cy.get('.cart_item').should('have.length', 3);

    cy.get('[data-test="remove-sauce-labs-bike-light"]').click();
    cy.get('.cart_item').should('have.length', 2);

    cy.get('[data-test="checkout"]').click();
    cy.getCheckoutData(this.users.checkout).then((checkoutData) => {
      cy.get('[data-test="firstName"]').type(checkoutData.firstName);
      cy.get('[data-test="lastName"]').type(checkoutData.lastName);
      cy.get('[data-test="postalCode"]').type(checkoutData.zipCode);
      cy.get('[data-test="continue"]').click();
    });

    cy.get('.summary_subtotal_label').invoke('text').then((text) => {
      const subtotal = Number(text.replace(/[^0-9.]/g, ''));
      expect(subtotal).to.be.greaterThan(0);
    });

    cy.get('[data-test="finish"]').click();
    cy.get('[data-test="complete-header"]').should('contain', 'Thank you for your order');
  });
});
