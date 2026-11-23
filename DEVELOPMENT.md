# logClerk-web — Developer Setup & Local Workflow (`DEVELOPMENT.md`)

## 1. Prerequisites

- **Node.js**: `>=24.12.0` (`26.x LTS` in production)
- **Package Manager**: `pnpm@11.24.0`

## 2. Installation & Environment Setup

```bash
cp .env.example .env.local
pnpm install
```

## 3. Core Commands

| Command | Description |
| :--- | :--- |
| `pnpm dev` | Starts Next.js development server on `http://localhost:3000`. |
| `pnpm build` | Builds the production Next.js application. |
| `pnpm start` | Starts the production server on port `3000`. |
| `pnpm typecheck` | Runs `tsc --noEmit` in strict mode. |
| `pnpm lint` | Runs ESLint across `app`, `components`, `lib`, and `test`. |
| `pnpm format:check` | Checks formatting with Prettier. |
| `pnpm test` | Runs Vitest unit tests. |
