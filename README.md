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

## SMS Mock (OTP por SMS)

Suba o mock local de SMS em outro terminal:

```bash
npm run sms:mock
```

O endpoint de validacao padrao e:

```text
http://localhost:4010/health
```

## Variaveis de ambiente

Copie `.env.example` para `.env` e ajuste:

- `BASE_URL`
- `USE_4DEVS`
- `MAILHOG_API_URL`
- `MAILHOG_TO`
- `OTP_REGEX`
- `SMS_MOCK_URL`

## Massa dinamica com 4Devs

O checkout usa dados dinamicos do 4Devs por padrao (`USE_4DEVS=true`).

Se o 4Devs estiver fora do ar, o teste aplica fallback automatico para a fixture em `cypress/fixtures/users.json`.

Para forcar somente fixture e evitar dependencias externas:

```bash
USE_4DEVS=false npm run cy:regression
```

## Relatorio

Apos execucao, abra:

- `cypress/reports/html/index.html`
