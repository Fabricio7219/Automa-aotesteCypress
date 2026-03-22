const { defineConfig } = require('cypress');

require('dotenv').config();

module.exports = defineConfig({
  allowCypressEnv: true,
  env: {
    USE_4DEVS: process.env.USE_4DEVS !== 'false',
    MAILHOG_API_URL: process.env.MAILHOG_API_URL || 'http://localhost:8025/api/v2/messages',
    MAILHOG_TO: process.env.MAILHOG_TO || 'qa.teste@example.com',
    OTP_REGEX: process.env.OTP_REGEX || '\\b\\d{6}\\b',
    SMS_MOCK_URL: process.env.SMS_MOCK_URL || ''
  },
  e2e: {
    baseUrl: process.env.BASE_URL || 'https://www.saucedemo.com',
    specPattern: 'cypress/e2e/**/*.cy.js',
    supportFile: 'cypress/support/e2e.js',
    video: true,
    screenshotOnRunFailure: true,
    defaultCommandTimeout: 10000,
    setupNodeEvents(on, config) {
      require('cypress-mochawesome-reporter/plugin')(on);

      on('task', {
        async sendOtpEmail({ smtpHost, smtpPort, from, to, otp }) {
          const nodemailer = require('nodemailer');

          const transporter = nodemailer.createTransport({
            host: smtpHost,
            port: smtpPort,
            secure: false,
            ignoreTLS: true
          });

          await transporter.sendMail({
            from,
            to,
            subject: 'Seu codigo de verificacao',
            text: `Seu codigo OTP e: ${otp}. Valido por 10 minutos.`,
            html: `<p>Seu codigo OTP e: <strong>${otp}</strong>. Valido por 10 minutos.</p>`
          });

          return otp;
        },

        isServiceAvailable(url) {
          const http = require('http');
          const https = require('https');
          const { URL } = require('url');

          return new Promise((resolve) => {
            try {
              const parsed = new URL(url);
              const client = parsed.protocol === 'https:' ? https : http;

              const req = client.get(url, { timeout: 3000 }, (res) => {
                resolve(res.statusCode < 500);
              });

              req.on('error', () => resolve(false));
              req.on('timeout', () => {
                req.destroy();
                resolve(false);
              });
            } catch {
              resolve(false);
            }
          });
        }
      });

      return config;
    }
  },
  reporter: 'cypress-mochawesome-reporter',
  reporterOptions: {
    charts: true,
    reportPageTitle: 'QA Automation Report',
    embeddedScreenshots: true,
    inlineAssets: true,
    saveAllAttempts: false
  }
});
