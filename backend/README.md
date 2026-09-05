# Chhavi Portfolio Backend

## Mail delivery
This version uses the Gmail API over HTTPS (not SMTP), so it avoids Render Free SMTP port timeouts.

Required Render environment variables:
- MONGO_URI
- CORS_ORIGINS
- GOOGLE_CLIENT_ID
- GOOGLE_CLIENT_SECRET
- GOOGLE_REFRESH_TOKEN
- GMAIL_USER
- OWNER_EMAIL
- ADMIN_API_KEY
- ANALYTICS_HASH_SECRET

Optional:
- SEND_CLIENT_CONFIRMATION=true
- EMAIL_ON_EVERY_VISIT=false

`src/services/mailer.js` exports `sendEnquiryMail`, `sendQuickLeadMail`, `sendVisitAlert`, and `verifyMailer`, fixing the previous Render startup error caused by a missing named export.

## Contact validation
POST `/api/contact` now requires:
- name
- email
- phone (exactly 10 digits after optional +91/leading 0 normalization)
- projectType
- timeline
- message

Never commit your real Google OAuth secrets or MongoDB credentials. Use Render Environment Variables.
