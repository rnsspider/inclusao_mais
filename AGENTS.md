# AGENTS.md

<!-- Language: pt-BR -->

## Key Commands
- **Setup**: `npm ci`
- **Build**: `npm run build`
- **Dev**: `npm run dev`
- **Test**: `npm test` (all) / `npm test -- <file>` / `npm test -- -t "name"`
- **Lint & Typecheck**: `npm run lint && npm run typecheck`
- **Format**: `npm run fmt`

## Architecture
- Monorepo under `packages/` (`core`, `app`). Entry points: `packages/core/src/index.ts`, `packages/app/pages/_app.tsx`.
- Shared configs at repo root.

## Conventions
- Run lint then typecheck before commit.
- Conventional Commits for PRs.
- CI: `npm ci && npm run lint && npm run typecheck && npm test`.

## Testing Gotchas
- Integration tests need dev server running.
- Filesystem tests use `tmp/` – ensure it exists.
- Snapshots in `__snapshots__/`; update with `npm test -- -u`.

## Env Vars
- Copy `.env.example` to `.env.local`. `NEXT_PUBLIC_API_URL` must point to backend.
