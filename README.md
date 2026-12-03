# AATHIAA VENTURE SOLUTIONS — Company Portfolio

Official company portfolio and quote request platform for **AATHIAA VENTURE SOLUTIONS** (*Innovation Beyond Imagination.*).

## Structure
- **Sections:** Home, Our Team, About, Pricing, Process, Contact
- **Frontend:** Semantic HTML5, modern CSS (`src/styles/main.css`), ES modules (`src/scripts/main.js`), Vite (`vite.config.js`)
- **Backend:** Express server (`server.js`) serving production build (`dist/`) and `POST /api/quote` with server-side validation, rate limiting, spam protection, and **Resend** email delivery
- **Render Blueprint:** `render.yaml`

## Deploying to Render

1. Push this repository to GitHub (`main` branch).
2. In the [Render Dashboard](https://dashboard.render.com), click **New +** → **Web Service** (or **Blueprint** to auto-read `render.yaml`), connect `santhosha382007-dotcom/AATHIAA-PORTFOLIO`, and use:
   - **Runtime:** Node
   - **Build Command:** `npm ci --include=dev && npm run build` (or `npm install && npm run build`)
   - **Start Command:** `npm start`
   - **Health Check Path:** `/api/health`
3. Add the **Resend Environment Variables** below under **Environment**.

## Resend Mail System Setup (Works on Render Free Tier)

Because Resend sends email over HTTPS (`api.resend.com`, Port 443), it works reliably on Render Free Web Services (where SMTP ports `25`, `465`, and `587` are blocked).

1. Sign up / log in at [resend.com](https://resend.com) using **`aathiaaventuresolutions@gmail.com`**.
2. Create an API key (`re_...`) under **API Keys → Create API Key**.
3. In Render → **Your Service → Environment**, add:
   - `RESEND_API_KEY` = `re_...`
   - `COMPANY_INBOX_EMAIL` = `aathiaaventuresolutions@gmail.com`
   - `RESEND_FROM_EMAIL` = `AATHIAA Quote <onboarding@resend.dev>` *(or your verified custom domain sender, e.g., `quotes@yourdomain.com`, once you verify a domain in Resend)*

> **Important Resend Rule:** When using `onboarding@resend.dev` without a verified custom domain, Resend only permits delivering to the email address tied to your Resend account (`aathiaaventuresolutions@gmail.com`).

4. Verify deployment health at `https://<your-render-url>/api/health` — it should return `"mailConfigured": true, "mailProvider": "resend"`.

## Local Development
```bash
npm install
npm run build
npm start
```
