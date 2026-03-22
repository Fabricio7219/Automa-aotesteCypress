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
