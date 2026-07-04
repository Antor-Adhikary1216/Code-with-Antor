# Project guide

This guide explains the structure and code flow in simple English. Use it when
you are learning the project or preparing to explain it in an interview.

## The big picture

The project has two applications:

- `client` is the React website the visitor sees.
- `server` is the Express API that validates requests, talks to MongoDB, and
  verifies Firebase login tokens.

The root `package.json` connects them as npm workspaces. Running `npm run dev`
starts both applications.

## Frontend structure

```text
client/
├── src/
│   ├── assets/                 Images and other imported visual files
│   ├── components/
│   │   ├── auth/               Authentication forms
│   │   ├── common/             Small components shared across pages
│   │   ├── contact/            Contact form UI and state
│   │   ├── home/               Sections used only on the home page
│   │   ├── layout/             Navbar and footer
│   │   └── projects/           Reusable project cards and grids
│   ├── context/
│   │   ├── AuthProvider.jsx    Firebase session and auth actions
│   │   └── authContext.js      The React context object
│   ├── data/
│   │   ├── projects.js         Portfolio project content
│   │   └── skills.js           Skill names and groups
│   ├── firebase/
│   │   └── firebase.config.js  Firebase client setup
│   ├── hooks/
│   │   ├── useAuth.js          Safe shortcut for reading auth context
│   │   └── useForm.js          Shared controlled-form state
│   ├── pages/                  One component for each URL-level screen
│   ├── routes/
│   │   ├── router.jsx          All frontend URL definitions
│   │   └── PrivateRoute.jsx    Login gate for protected pages
│   ├── utils/
│   │   ├── api.js              All calls to the Express API
│   │   └── constants.js        Shared labels, links, and site values
│   ├── App.jsx                 Shared page shell
│   ├── index.css               Tailwind theme and small global rules
│   └── main.jsx                React entry point
├── .env.example                Required frontend environment names
├── eslint.config.js            Frontend code-quality rules
└── vite.config.js              Vite, React, and Tailwind setup
```

### Frontend flow

1. `main.jsx` mounts React in the HTML page.
2. `AuthProvider` starts listening for Firebase login changes.
3. `RouterProvider` reads `routes/router.jsx` and chooses a page from the URL.
4. `App.jsx` surrounds that page with the navbar and footer.
5. A page composes smaller components instead of holding every UI detail.
6. Static portfolio content comes from `data`, while server requests go through
   `utils/api.js`.

### Authentication flow

1. The visitor submits `LoginForm`.
2. `AuthProvider` sends email/password or Google credentials to Firebase.
3. Email/password registration or unverified login asks the API to send a
   six-digit code. Google accounts are already verified by Google.
4. The API hashes the code, stores its expiry and attempt limits in MongoDB, and
   sends the code through SMTP.
5. After a correct code, Firebase Admin and MongoDB are updated immediately.
6. Firebase restores the user automatically on future page loads.
7. `PrivateRoute` waits for that check. It redirects guests to `/login` and
   unverified accounts to `/verify-email`.
8. The dashboard gets a Firebase JWT ID token and sends it to
   `POST /api/auth/session`.
9. The backend verifies the token before creating or returning the MongoDB user
   profile.

Keeping Firebase behavior in `AuthProvider` means pages do not need to know how
Firebase works. They only call `login`, `logout`, or read `user`.

## Backend structure

```text
server/
├── src/
│   ├── config/
│   │   ├── db.js                   MongoDB connection
│   │   └── firebaseAdmin.js        Secure backend Firebase setup
│   ├── controllers/
│   │   ├── authController.js       Syncs authenticated users
│   │   ├── contactController.js    Saves contact messages
│   │   ├── projectController.js    Project CRUD business logic
│   │   └── verificationController.js  Six-digit code lifecycle
│   ├── middleware/
│   │   ├── authMiddleware.js       Token and admin checks
│   │   ├── databaseMiddleware.js   Blocks DB routes when disconnected
│   │   ├── errorMiddleware.js      One response format for API errors
│   │   ├── rateLimitMiddleware.js  Prevents contact-form spam
│   │   └── validateMiddleware.js   Runs request validators
│   ├── models/
│   │   ├── ContactMessage.js       Contact collection shape
│   │   ├── Project.js              Project collection shape
│   │   └── User.js                 User collection shape
│   ├── routes/
│   │   ├── authRoutes.js           `/api/auth` endpoints
│   │   ├── contactRoutes.js        `/api/contact` endpoints
│   │   └── projectRoutes.js        `/api/projects` endpoints
│   ├── services/
│   │   └── emailVerification.js    Secure code hashing and SMTP delivery
│   ├── utils/
│   │   ├── AppError.js             Expected API error type
│   │   ├── asyncHandler.js         Passes async errors to Express
│   │   └── sanitizeInput.js        Cleans user-entered text
│   ├── validators/                 Input rules kept outside controllers
│   ├── app.js                      Express middleware and route assembly
│   └── index.js                    Database and HTTP server startup only
├── tests/                           API behavior tests
├── .env.example                    Required backend environment names
└── eslint.config.js                Backend code-quality rules
```

### Backend request flow

For a contact message, the flow is:

```text
POST /api/contact
  → rate limiter
  → request validator
  → database availability check
  → contact controller
  → ContactMessage model
  → MongoDB
```

Each layer has one job:

- A **route** matches an HTTP method and URL, then lists the required steps.
- **Middleware** performs reusable checks before business logic runs.
- A **controller** decides what the application should do.
- A **model** describes and accesses MongoDB data.
- The **error middleware** turns every failure into a predictable JSON response.

This separation makes bugs easier to locate. For example, an invalid email is a
validator problem; a failed token is an auth middleware problem; and choosing
how to update a project is a controller problem.

## Important API routes

| Method   | Route                 | Purpose                                       | Access               |
| -------- | --------------------- | --------------------------------------------- | -------------------- |
| `GET`    | `/api/health`         | Reports API, database, and Firebase readiness | Public               |
| `GET`    | `/api/projects`       | Lists MongoDB projects                        | Public               |
| `GET`    | `/api/projects/:slug` | Returns one MongoDB project                   | Public               |
| `POST`   | `/api/contact`        | Validates and saves a message                 | Public, rate-limited |
| `POST`   | `/api/auth/session`   | Verifies Firebase and syncs a user            | Signed-in user       |
| `POST`   | `/api/auth/verification/send` | Emails a six-digit code              | Signed-in user       |
| `POST`   | `/api/auth/verification/confirm` | Confirms the code                  | Signed-in user       |
| `POST`   | `/api/projects`       | Creates a project                             | Firebase admin       |
| `PUT`    | `/api/projects/:slug` | Updates a project                             | Firebase admin       |
| `DELETE` | `/api/projects/:slug` | Deletes a project                             | Firebase admin       |

The visible portfolio currently reads its project content from
`client/src/data/projects.js`. This lets the public site work without a
database. The Project API is ready for a future admin editor; when that is
built, `Projects.jsx` can call `api.getProjects()` instead.

## Environment setup

Never place secret keys directly in source files.

1. Copy `client/.env.example` to `client/.env`.
2. Add the public Firebase web configuration.
3. Copy `server/.env.example` to `server/.env`.
4. Add the MongoDB URI and private Firebase Admin credentials.
5. Add SMTP credentials and an `OTP_HMAC_SECRET` for code delivery.
6. Restart `npm run dev` after changing environment files.

The project requires Node.js 22 or newer. If credentials are missing, the
public frontend and `/api/health` still work, while protected or database routes
return a clear setup error.

## A short interview explanation

> I organized the app as a React client and an Express MVC API. Pages only
> compose UI; reusable sections live in component folders, static content lives
> in data files, Firebase session state lives in one provider, and all HTTP
> calls use one API utility. On the server, routes describe the request
> pipeline, middleware handles reusable security and validation, controllers
> contain business decisions, and Mongoose models handle MongoDB. Centralized
> errors keep every API response consistent. This makes each file small,
> testable, and easy for another developer to find.
