# logClerk-web — Technical Stack & Dependency Governance

## 1. Repository Scope

- **Repository**: `logClerk-web`
- **Production Domain**: `https://logclerk.dev`
- **Responsibility**: Public marketing website, solution pages, transparent pricing, lead capture, and public technical documentation (Fumadocs).
- **Boundary Enforcement**: Must never host authenticated SOC dashboards, tenant security data, or privileged SIEM/SOAR credentials.

---

## 2. Verified Runtime & Package Manager Baseline

| Component | Target Baseline | Local Host Detected | Compatibility Decision |
| :--- | :--- | :--- | :--- |
| **Node.js** | `26.x LTS` (or `>=24.12.0 LTS` compatible) | `v24.12.0` (`>=24.12.0` supported; CI targets Node 24/26 LTS matrix) | Use `"engines": { "node": ">=24.12.0 <27.0.0" }` so local Windows development (`v24.12.0`) and Node 26 LTS production containers both pass strict engine checks. |
| **pnpm** | `11.x / 12.18.x` | `11.24.0` installed locally | Pin exact package manager in `package.json` and enforce frozen lockfiles (`pnpm install --frozen-lockfile`) in CI. |
| **TypeScript** | `7.0.x` (after compatibility check) | `6.0.3` pinned (`7.0.2` tested) | `typescript@7.0.2` is rejected by `typescript-eslint@8.73.0`. Per `MASTER_0.md` & `layer_0.md`, pinned to `6.0.3` for full ESLint, Next.js 16.4.4, and React 19.3.1 compatibility. |

---

## 3. Application Framework & Library Matrix (`logClerk-web`)

| Category | Package | Approved Stable Version Series | Rationale & Verification Notes |
| :--- | :--- | :--- | :--- |
| **Framework** | `next` | `16.4.x` (`16.4.6`) | App Router, Server Components, Metadata API, sitemap/robots generation. |
| **UI Runtime** | `react`, `react-dom` | `19.3.x` (`19.3.1`) | Peer-compatible with Next.js 16.4.x and Radix UI primitives. |
| **Styling** | `tailwindcss`, `@tailwindcss/postcss` | `4.3.x` (`4.3.3`) | CSS-first semantic design tokens (`--bg`, `--surface`, `--ink`, `--border`, etc.) with zero runtime overhead. |
| **Component Primitives** | `shadcn/ui` + `@radix-ui/*` | Latest stable compatible with React 19.3 | Accessible navigation menus, accordions, dialogs, tabs. |
| **Theme Engine** | `next-themes` | `0.4.x` | Supports `light`, `dark`, and `system` modes without SSR hydration mismatch. |
| **Documentation** | `fumadocs-ui`, `fumadocs-core`, `fumadocs-mdx` | Latest stable compatible with Next.js 16 | Structured MDX documentation with built-in static/server search for `/docs`. |
| **Forms & Validation** | `react-hook-form`, `zod`, `@hookform/resolvers` | `RHF 7.x`, `Zod 3.24.x` | Client + Server Action validation for contact & enterprise sales inquiry forms. |
| **Icons** | `lucide-react` | `1.x` | Consistent stroke icons shared across `logClerk-web` and `logClerk-soc`. |
| **Testing** | `vitest`, `@playwright/test` | Latest stable | Unit tests for validation/utilities and E2E tests for navigation, docs search, and theme persistence. |

---

## 4. Dependency Upgrade & Lockfile Policy

1. **Exact Version Pinning**:
   - Configure `.npmrc` with `save-exact=true`.
   - Commit `pnpm-lock.yaml` on every dependency change; floating ranges (`*`, `latest`) and pre-release tags (`alpha`, `beta`, `rc`, `canary`, `nightly`) are forbidden.
2. **Vulnerability Scanning**:
   - Run `pnpm audit --audit-level=high` in CI on every Pull Request.
3. **Controlled Upgrades**:
   - Dependencies are never upgraded automatically during production builds.
   - All minor/major updates require a dedicated branch, `tsc --noEmit`, `pnpm build`, and Playwright verification before merging.
