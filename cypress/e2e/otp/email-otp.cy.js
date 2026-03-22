function gerarOtp() {
  return String(Math.floor(100000 + Math.random() * 900000));
}

describe('OTP por Email - Laboratorio', () => {
  const maxRetries = 10;
  const waitMs = 2000;

  function findOtpInMailHog(attempt = 1) {
    const mailhogApi = Cypress.env('MAILHOG_API_URL');
    const expectedRecipient = Cypress.env('MAILHOG_TO');
    const otpRegex = new RegExp(Cypress.env('OTP_REGEX'));

    return cy.request(mailhogApi).then((response) => {
      expect(response.status).to.eq(200);
      expect(response.body).to.have.property('items');

      const allMessages = response.body.items || [];
      const targetMessage = allMessages.find((message) => {
        const recipients = message?.Raw?.To || [];
        return recipients.some((to) => to.includes(expectedRecipient));
      });

      if (!targetMessage) {
        if (attempt >= maxRetries) {
          throw new Error(`Nenhum email encontrado para ${expectedRecipient}.`);
        }

        cy.wait(waitMs);
        return findOtpInMailHog(attempt + 1);
      }

      const htmlBody = targetMessage?.MIME?.Parts?.[0]?.Body || '';
      const textBody = targetMessage?.Content?.Body || '';
      const mergedBody = `${htmlBody}\n${textBody}`;
      const otpMatch = mergedBody.match(otpRegex);

      if (!otpMatch) {
        throw new Error('Email encontrado, mas nenhum OTP foi identificado no corpo da mensagem.');
      }

      expect(otpMatch[0]).to.match(otpRegex);
      cy.log(`OTP capturado: ${otpMatch[0]}`);
    });
  }

  it('deve enviar email com OTP, capturar no MailHog e validar', function () {
    const mailhogApi = Cypress.env('MAILHOG_API_URL');
    const recipient   = Cypress.env('MAILHOG_TO');

    if (!mailhogApi) {
      cy.log('Defina MAILHOG_API_URL para habilitar este teste.');
      this.skip();
      return;
    }

    cy.task('isServiceAvailable', mailhogApi).then((available) => {
      if (!available) {
        cy.log('MailHog nao esta acessivel. Inicie com: npm run mailhog:up');
        this.skip();
        return;
      }

      const otp = gerarOtp();
      cy.log(`OTP gerado: ${otp}`);

      cy.task('sendOtpEmail', {
        smtpHost: 'localhost',
        smtpPort: 1025,
        from: 'sistema@example.com',
        to: recipient,
        otp
      }).then(() => {
        cy.wait(1500);
        findOtpInMailHog();
      });
    });
  });
});
