# Development Progress

Updated: 2026-12-24

## Backend foundation and CodeRabbit remediation

The backend uses Express, Prisma 7, and MySQL for authentication and notes persistence.

The PR #4 review findings have been addressed in code:
- Production startup rejects missing, empty, short, or placeholder JWT secrets.
- Runtime Prisma configuration is loaded before adapter construction and uses the validated DATABASE_URL.
- Logger settings come from the shared validated environment configuration.
- Signup/login request bodies are validated as unknown input before use; email/name/database field bounds are enforced.
- Duplicate-email unique-index races are mapped to HTTP 409.
- Note create/update bodies use runtime validation and explicit editable-field allowlists.
- PATCH and DELETE mutations include both note ID and authenticated owner ID in the database mutation itself.
- Token parsing catches malformed payloads and compares signatures with timingSafeEqual.
- Graceful shutdown attempts Prisma disconnect even if HTTP server closure fails.
- Stateless logout behavior is explicitly documented: clients discard their token; copied tokens remain valid until expiry.

## Regression coverage added

- Request validation tests cover malformed auth input, length bounds, create-note storage limits, partial PATCH updates, and protected fields.
- Auth utility tests cover token tampering, malformed tokens, password verification, and malformed password hashes.

## Validation status

The new tests and builds must be executed against the local project environment before this branch is considered fully verified. Do not treat the source changes alone as proof that CI or database integration tests passed.

## Remaining project requirements

| Requirement | Status |
|---|---|
| Backend auth and notes persistence | Implemented; regression tests added |
| Rich-text editor | Pending |
| Mocha/Chai backend tests | Pending; current suite uses Node test |
| Jest frontend tests | Pending |
| Frontend API integration | Pending |
| SonarQube execution | Pending |
| Database-backed integration regression tests | Pending |
