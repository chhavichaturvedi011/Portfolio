# Chhavi Portfolio Backend

## What it does
- Saves contact enquiries in MongoDB.
- Sends a professional HTML enquiry email to `chhavichaturvedi011@gmail.com`.
- Sets `Reply-To` to the client's email so you can reply directly.
- Sends the client a confirmation email.
- Tracks anonymous portfolio visit sessions and stores counts/device/referrer data.
- Links a visit to an enquiry after the visitor submits the contact form.
- Provides protected analytics at `GET /api/admin/stats` using header `x-admin-key`.

## Important privacy limitation
A website cannot automatically obtain the email address of every visitor. Browsers do not expose a visitor's Google/account email to normal websites. You only receive an email address when the visitor voluntarily enters it into your form or signs in with explicit consent.

## Setup
1. `cd backend`
2. `npm install`
3. Copy `.env.example` to `.env` and fill values.
4. Create a Google App Password for the Gmail account used in `SMTP_USER` and put it in `SMTP_PASS`.
5. Start MongoDB (or use MongoDB Atlas) and set `MONGO_URI`.
6. Run `npm run dev`.

## Production
Set the frontend env value `VITE_API_URL=https://your-backend-domain.com` and set `CORS_ORIGINS` to your live portfolio URL.

## Private analytics UI
Open `/portfolio-admin` on the frontend and enter the same `ADMIN_API_KEY` value configured on the backend. The dashboard shows total visits, unique visitors, enquiry count, conversion rate, and recent enquiry contact details.

## Quick email lead capture

The frontend now includes two voluntary email-capture experiences:

- an 8-second "Interested in working together?" popup;
- a "Want a similar project?" CTA directly after the Projects section.

Both call `POST /api/contact/quick-lead`. The backend validates and stores the email in MongoDB (`QuickLead`) and sends a professional notification to `OWNER_EMAIL`. `replyTo` is set to the visitor's email so the owner can reply directly from Gmail.

The popup is hidden for 3 days after dismissal and is no longer shown after a successful capture in that browser. Duplicate submissions from the same email within 24 hours do not create another lead.

For production, deploy this backend to a Node host such as Render and set `CORS_ORIGINS` to your final Vercel frontend URL. Then set the frontend Vercel environment variable `VITE_API_URL` to the deployed backend URL and redeploy the frontend.
