# Client – React Todo UI

The client is a Vite + React + TypeScript SPA that consumes the `/api/todos` endpoints. It uses React Query for pagination, mutation handling, and caching, plus a lightweight component set for managing TODOs.

## Requirements

- Node.js 20+
- pnpm 10+

## Environment

Create a `.env` file (copy from `.env.example`) to point the UI at the API gateway:

```
VITE_API_BASE_URL=http://localhost:4000/api
```

## Commands

```bash
pnpm install        # install deps (once)
pnpm dev            # start Vite dev server on http://localhost:5173
pnpm lint           # eslint
pnpm typecheck      # tsc --noEmit
pnpm build          # production build to dist/
pnpm preview        # preview the built output
```

## Feature Notes

- Cursor-based infinite list with search (debounced) + status filters (`all/active/done`)
- Inline editing via a secondary form, busy-state feedback, and delete confirmation
- Client-side validation mirrors the server schema (Zod) so users get immediate feedback
- React Query caches results for 30 seconds, retries failed calls once, and surfaces request errors next to the compose/edit forms

## Folder Highlights

- `src/api/` – strongly typed API client wrappers
- `src/components/` – `TodoComposer`, `TodoList`, and individual list items
- `src/lib/api.ts` – fetch helper that normalizes base URLs & query strings
- `src/validation/` – Zod schemas shared by the composer components

The UI expects the server to run locally on port 4000, but you can change the base URL via `VITE_API_BASE_URL`.
