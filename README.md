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

3. Add your Firebase and MongoDB credentials. The public portfolio still works
   without them; sign-in and database APIs will show clear setup messages.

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
