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

3. Add your Firebase and MongoDB credentials. Firebase ID tokens are the JWTs
   verified by the backend. The public portfolio still works without services;
   protected features show clear setup messages.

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

- Email/password registration sends a Firebase verification email.
- Unverified email/password accounts cannot open protected routes.
- Google sign-in uses Firebase popup authentication and is already verified by
  Google.
- The backend verifies Firebase JWT ID tokens before syncing users to MongoDB.
