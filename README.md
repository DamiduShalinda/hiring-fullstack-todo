# Full-stack TODO (React + Express + MongoDB)

A production-focused TODO application built with a pnpm workspace that hosts a Vite + React front-end and an Express + MongoDB (Mongoose) back-end. The solution implements the CRUD workflow described in the assignment, adds cursor-based pagination for scalable reads, server-side validation (Zod), and thoughtful UX such as optimistic-like busy states and error surfacing.

## Project Layout

```
hiring-fullstack-todo/
├── client/   # React + Vite front-end (TypeScript)
├── server/   # Express API + MongoDB via Mongoose (TypeScript)
└── README.md # This file
```

Each package exposes its own README with detailed instructions.

## Key Features

- Create, read, update, toggle, and delete TODOs with validation shared between client/server via Zod schemas
- Cursor-based pagination with search/status filters to keep reads cheap under load
- Rate limiting, compression, security headers, and capped JSON parser for safer traffic patterns
- React Query data layer with infinite scrolling, mutation busy states, and inline editing
- Strong typing, ESLint/type-check scripts, and environment validation for predictable deployments

## Quick Start

```bash
pnpm install        # installs all workspace dependencies
cp server/.env.example server/.env
cp client/.env.example client/.env
pnpm dev            # runs both client (Vite) and server (tsx) in parallel
```

- The API listens on `http://localhost:4000` by default
- The client expects `VITE_API_BASE_URL` (defaults to `http://localhost:4000/api`)

See `client/README.md` and `server/README.md` for environment overrides, API docs, and troubleshooting tips.

## Handling Load & Reliability

- **Pagination + projections**: `/api/todos` returns at most 100 rows per request using cursor pagination on `_id` to avoid expensive skips.
- **Indexes**: `done` and `createdAt` indexes (plus compound) keep the most common filters efficient.
- **Rate limiting**: 120 requests/minute per IP via `express-rate-limit` to guard against abusive clients.
- **Connection pooling**: Mongoose `maxPoolSize=10` with `strictQuery` ensures predictable query shapes.
- **Middlewares**: `helmet`, `compression`, `pino-http`, and tight JSON body limits improve resiliency.
- **Client resilience**: React Query caches responses for 30s, retries failed requests once, and keeps UI responsive with busy-state controls and retryable error messaging.

## Useful Scripts

All scripts are runnable from the repository root thanks to the pnpm workspace setup:

| Script | Purpose |
| --- | --- |
| `pnpm dev` | Run both client and server in parallel (watch mode) |
| `pnpm lint` | ESLint for both packages |
| `pnpm typecheck` | TypeScript `--noEmit` for client and server |
| `pnpm build` | Production builds for both packages |

## Next Steps

- Add automated API tests (Vitest/Supertest) and integration tests for the React client
- Deploy infrastructure-as-code (Docker Compose w/ MongoDB) for one-command bootstrapping
- Support user auth / multi-tenancy and WebSocket-driven live updates

With the included READMEs you should be able to run, test, and extend the project quickly. Enjoy!
