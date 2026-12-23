
# Cohort 10 Notes Management Application

A full-stack Notes Management Application built as part of the 10Pearls Shine Internship Program — Cohort 10.

## Technology Stack

### Frontend
- React
- TypeScript
- Vite
- ESLint

### Backend
- Node.js
- Express.js
- TypeScript
- Prisma 7
- MySQL

## Project Structure

```text
.
├── client/
├── server/
├── package.json
└── README.md
```

## Getting Started

Install dependencies from the repository root:

```bash
npm install
```

Create `server/.env` using `server/.env.example` as a template. Configure a MySQL database and set:

- `PORT` (default 5000)
- `NODE_ENV` (development, test, or production)
- `DATABASE_URL` (MySQL connection URL)
- `JWT_SECRET` (unique random secret; production requires at least 32 characters)
- `LOG_LEVEL` (optional Pino level)

Generate a strong production secret with `node -e "console.log(require('node:crypto').randomBytes(48).toString('hex'))"`. Never commit `server/.env` or reuse the example secret in production.

Run Prisma generation and migrations from the server workspace after configuring the database:

```bash
npm run prisma:generate --workspace=server
npm run prisma:migrate --workspace=server
```

Run the frontend and backend:

```bash
npm run dev:client
npm run dev:server
```

Build both applications:

```bash
npm run build
```

## Backend Health Check

Visit http://localhost:5000/api/health.

## API

- `POST /api/auth/signup`
- `POST /api/auth/login`
- `POST /api/auth/logout` (requires bearer token)
- `GET|POST /api/notes`
- `PATCH|DELETE /api/notes/:id`

Send the returned token as `Authorization: Bearer <token>`. Logout is stateless: the client must discard its token. A copied token remains valid until its 24-hour expiry; this endpoint does not provide server-side revocation.

Notes mutations are scoped to both note ID and authenticated owner in the database operation. Only title, content, category, favorite, and archived are editable. Protected fields such as ownerId, id, and timestamps cannot be changed through the API.

## Validation

Backend tests:

```bash
npm run test --workspace=server
npm run build --workspace=server
```

See [DEVELOPMENT_PROGRESS.md](DEVELOPMENT_PROGRESS.md) for implementation status and verification evidence.
