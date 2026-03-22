describe('OTP por SMS - Laboratorio', () => {
  it('deve validar endpoint de mock/sandbox quando configurado', function () {
    const smsMockUrl = Cypress.env('SMS_MOCK_URL');

    if (!smsMockUrl) {
      cy.log('Defina SMS_MOCK_URL para habilitar este teste de OTP SMS.');
      this.skip();
      return;
    }

    cy.task('isServiceAvailable', smsMockUrl).then((available) => {
      if (!available) {
        cy.log('SMS Mock nao esta acessivel.');
        this.skip();
        return;
      }
      cy.request(smsMockUrl).then((response) => {
        expect(response.status).to.be.oneOf([200, 201]);
      });
    });
  });
});
