# Server – Express + MongoDB API

TypeScript Express server that exposes RESTful `/api/todos` endpoints backed by MongoDB via Mongoose. The API is hardened with input validation (Zod), connection pooling, pagination, and production-ready middleware.

## Requirements

- Node.js 20+
- pnpm 10+
- MongoDB 6+ (local or Atlas)

## Environment & Setup

1. Copy the example env file and adjust values:
   ```bash
   cp .env.example .env
   ```
2. Provide a Mongo connection string (`MONGODB_URI`). Example for local Mongo:
   ```
   MONGODB_URI=mongodb://127.0.0.1:27017/hiring-fullstack-todo
   ```
3. Optionally list multiple comma-separated origins in `CLIENT_ORIGIN` to enable CORS for several front-ends.

Install dependencies and run the API:

```bash
pnpm install
pnpm dev      # tsx watch mode, defaults to http://localhost:4000
```

Production build & start:

```bash
pnpm build
pnpm start
```

## Scripts

| Script | Description |
| --- | --- |
| `pnpm dev` | Run the server with tsx in watch mode |
| `pnpm build` | Compile TypeScript to `dist/` |
| `pnpm start` | Run the compiled JavaScript |
| `pnpm lint` | ESLint (flat config) |
| `pnpm typecheck` | TypeScript `--noEmit` |

## API Overview

| Method | Endpoint | Description |
| --- | --- | --- |
| GET | `/api/todos` | List TODOs with `limit`, `cursor`, `search`, and `done` filters |
| POST | `/api/todos` | Create a TODO (`title`, optional `description`) |
| PUT | `/api/todos/:id` | Update title/description |
| PATCH | `/api/todos/:id/done` | Toggle completion state |
| DELETE | `/api/todos/:id` | Remove a TODO |
| GET | `/api/health` | Health probe |

### Pagination

- Accepts `limit` (1–100, default 20) and `cursor` (last seen document ID)
- Response shape:
  ```json
  {
    "data": [/* todos */],
    "nextCursor": "66fd…" | null,
    "hasMore": true | false
  }
  ```
- Client should pass `nextCursor` back to `cursor` until `hasMore` is false

### Load/Resiliency Features

- `express-rate-limit` (120 req/min/IP)
- `helmet`, `compression`, strict JSON body limits, and `cors` with explicit allow-list
- Mongoose indexes on `createdAt` and `done` to keep reads fast
- Centralized error handler that preserves HTTP semantics and hides stack traces in production

## Testing

Automated tests are not included yet. Focus was on clean architecture, validation, and operational readiness; next steps would add Vitest + Supertest coverage.
