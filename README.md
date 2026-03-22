# Projeto QA - Cypress

Suite E2E para estudo e portfolio com fluxo de login, carrinho, data e OTP laboratorio.

## Como executar

1. Instale dependencias:

```bash
npm install
```

2. Rode smoke:

```bash
npm run cy:smoke
```

3. Rode regressao:

```bash
npm run cy:regression
```

## MailHog (OTP por email)

### Opcao A - Com Docker (recomendado)

```bash
npm run mailhog:up
```

Inbox: http://localhost:8025

Para remover:

```bash
npm run mailhog:down
```

### Opcao B - Sem Docker

Instale Docker Desktop no Windows ou use uma caixa de email sandbox (Mailtrap/Mailosaur).

## Variaveis de ambiente

Copie `.env.example` para `.env` e ajuste:

- `BASE_URL`
- `MAILHOG_API_URL`
- `MAILHOG_TO`
- `OTP_REGEX`
- `SMS_MOCK_URL`

## Relatorio

Apos execucao, abra:

- `cypress/reports/html/index.html`
