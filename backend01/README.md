# Chhavi Portfolio Backend

Express + MongoDB backend for portfolio enquiries, quick email leads and visitor analytics.

## Render + Nodemailer

This version keeps Nodemailer, but is configured for a Render-friendly SMTP relay on port **2525**. Gmail SMTP ports 465/587 can time out on some Render plans, so use a provider that supports 2525 (for example Brevo SMTP Relay).

### 1. Create SMTP credentials

Create a Brevo account, verify the sender email you want to use, then create an SMTP key. In Brevo the SMTP login and SMTP key are separate values.

### 2. Render Environment Variables

Use `.env.example` as the template. Important values:

```env
SMTP_HOST=smtp-relay.brevo.com
SMTP_PORT=2525
SMTP_SECURE=false
SMTP_USER=YOUR_BREVO_SMTP_LOGIN
SMTP_PASS=YOUR_BREVO_SMTP_KEY
SMTP_FROM_EMAIL=YOUR_VERIFIED_SENDER_EMAIL
OWNER_EMAIL=chhavichaturvedi011@gmail.com
```

`SMTP_FROM_EMAIL` must be a sender verified in the SMTP provider. `OWNER_EMAIL` is where enquiries are delivered. `replyTo` is automatically set to the visitor/client email so you can reply directly.

### 3. CORS

Do not put a trailing slash on your Vercel origin:

```env
CORS_ORIGINS=https://YOUR-PORTFOLIO.vercel.app
```

### 4. Run locally

```bash
npm install
npm start
```

## Important

Do not commit `.env`. This archive contains only `.env.example`. Rotate any credentials that have previously been exposed in a message, screenshot or Git history.
