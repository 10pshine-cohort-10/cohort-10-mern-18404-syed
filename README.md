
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

### Development Tools
- npm Workspaces
- Git and GitHub

## Project Structure

```text
.
├── client/     # React frontend
├── server/     # Express backend
├── package.json
└── README.md
```

## Getting Started

### Install dependencies

```bash
npm install
```

### Run the frontend

```bash
npm run dev:client
```

### Run the backend

```bash
npm run dev:server
```

### Build both applications

```bash
npm run build
```

## Backend Health Check

Once the backend is running, visit:

http://localhost:5000/api/health

## API

Authentication endpoints are `POST /api/auth/signup` and `POST /api/auth/login`.
Authenticated note endpoints are `GET|POST /api/notes`, `PATCH|DELETE /api/notes/:id`.
Send the returned token as `Authorization: Bearer <token>`.

Set `DATABASE_URL`, `JWT_SECRET`, `PORT`, and `NODE_ENV` in `server/.env`. The Prisma schema is in `server/prisma/schema.prisma`; run Prisma generation and migrations after configuring MySQL.

## Project status

Backend authentication and owner-scoped CRUD foundations are implemented. See [DEVELOPMENT_PROGRESS.md](DEVELOPMENT_PROGRESS.md) for the requirement matrix, validation results, and remaining work.
