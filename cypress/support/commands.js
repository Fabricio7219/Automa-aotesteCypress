Cypress.Commands.add('loginSauceDemo', (username, password) => {
  cy.visit('/');
  cy.get('[data-test="username"]').clear().type(username);
  cy.get('[data-test="password"]').clear().type(password, { log: false });
  cy.get('[data-test="login-button"]').click();
});

Cypress.Commands.add('generate4DevsProfile', () => {
  return cy
    .request({
      method: 'POST',
      url: 'https://www.4devs.com.br/ferramentas_online.php',
      form: true,
      body: {
        acao: 'gerar_pessoa',
        sexo: 'I',
        pontuacao: 'N',
        idade: '0',
        cep_estado: '',
        txt_qtde: 1,
        gerar_telefone: 'S',
        gerar_celular: 'S'
      }
    })
    .then((response) => {
      const data = typeof response.body === 'string' ? JSON.parse(response.body) : response.body;
      return data;
    });
});

Cypress.Commands.add('getCheckoutData', (fallback) => {
  const use4Devs = Cypress.env('USE_4DEVS') !== false;

  if (!use4Devs) {
    return cy.wrap(fallback);
  }

  return cy.generate4DevsProfile()
    .then((profile) => {
      const firstName = profile?.nome || fallback.firstName;
      const lastName = profile?.sobrenome || fallback.lastName;
      const zipCodeRaw = profile?.cep || fallback.zipCode;
      const zipCode = String(zipCodeRaw).replace(/[^0-9]/g, '').slice(0, 8) || fallback.zipCode;

      return {
        firstName,
        lastName,
        zipCode
      };
    }, () => {
      cy.log('4Devs indisponivel, usando dados de fallback da fixture.');
      return fallback;
    })
    ;
});
