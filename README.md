# Antor Portfolio

A beginner-friendly full-stack portfolio built with React, Tailwind CSS,
Express, MongoDB, and Firebase Authentication.

## Quick start

1. Install dependencies:

   ```bash
   npm install
   ```

2. Copy `client/.env.example` to `client/.env` and `server/.env.example` to
   `server/.env`.

3. Add your Firebase, MongoDB, and SMTP credentials. Firebase ID tokens are the
   JWTs verified by the backend. Gmail requires an App Password for six-digit
   verification-code delivery.

4. Start the frontend and backend together:

   ```bash
   npm run dev
   ```

- Frontend: `http://localhost:5173`
- Backend health check: `http://localhost:5000/api/health`

## Useful commands

```bash
npm run lint
npm test
npm run build
```

See [PROJECT_GUIDE.md](./PROJECT_GUIDE.md) for the complete folder structure and
request flow in simple English.

## Authentication

- Email/password registration and unverified login send a six-digit code.
- Codes expire after 10 minutes and are stored only as HMAC hashes.
- Unverified email/password accounts cannot open protected routes.
- Google sign-in uses Firebase popup authentication and is already verified by
  Google.
- The backend verifies Firebase JWT ID tokens before syncing users to MongoDB.

For Gmail delivery, set `SMTP_USER`, `SMTP_APP_PASSWORD`, `EMAIL_FROM`, and a
random `OTP_HMAC_SECRET` in `server/.env`.
