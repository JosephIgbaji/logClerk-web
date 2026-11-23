# logClerk — Development Roadmap & Engineering Workflow (`DEVELOPMENT_ROADMAP.md`)

## 1. Layered Execution Protocol

Development of **logClerk** proceeds strictly through **8 sequential layers**. A subsequent layer may not begin until the active layer meets 100% of its acceptance criteria and Definition of Done.

```text
[Layer 0: Architecture & Governance]  <-- CURRENT LAYER
         |
         v
[Layer 1: Repo Foundation & Design System (web, soc, api)]
         |
         v
[Layer 2: Public Website & Fumadocs (logClerk-web)]
         |
         v
[Layer 3: Backend API, Auth/MFA, RBAC, MongoDB & Multi-Tenancy (logClerk-api)]
         |
         v
[Layer 4: SOC Control Plane, Analyst & Platform Admin UI (logClerk-soc)]
         |
         v
[Layer 5: Live Wazuh SIEM & Shuffle SOAR Integration (logClerk-api)]
         |
         v
[Layer 6: Hybrid Provisioning, Endpoint Enrollment & Paystack Billing (logClerk-api)]
         |
         v
[Layer 7: Production Hardening, Adversarial Isolation Tests, OTel/Prometheus & Release]
```

---

## 2. Layer-by-Layer Deliverables & Acceptance Gates

| Layer | Target Repositories | Core Deliverables | Gate to Next Layer |
| :--- | :--- | :--- | :--- |
| **Layer 0** | `logClerk-web`, `logClerk-soc`, `logClerk-api` | Independent Git initialization, `TECH_STACK.md`, `ARCHITECTURE.md`, `API_CONTRACT.md`, `TENANCY_MODEL.md`, `SECURITY_MODEL.md`, `DESIGN_SYSTEM.md`, `DEVELOPMENT_ROADMAP.md`, `.env.example`, `.gitignore`. | All governance contracts complete; outstanding architectural decisions documented. |
| **Layer 1** | `logClerk-web`, `logClerk-soc`, `logClerk-api` | Next.js 16 + Tailwind 4 + `shadcn/ui` + `next-themes` in `web` & `soc`; NestJS 12 + OpenAPI 3.1 + env validation + health checks in `api`; ESLint, Prettier, Vitest, CI workflows. | All 3 apps start, build, type-check, lint, and pass theme/health tests with zero committed secrets. |
| **Layer 2** | `logClerk-web` | Complete `logclerk.dev` landing page, solution sections, dedicated `/pricing` page, Fumadocs `/docs` knowledge base (14 guide sections + search), SEO/sitemap/robots, validated contact form. | All public routes & docs search work; Lighthouse & build checks pass; zero fake stats or testimonials. |
| **Layer 3** | `logClerk-api` | 20+ NestJS modules, 20 Mongoose schemas with indexes, Auth + TOTP MFA + refresh rotation, `TenantGuard` + `TenantContext`, Platform & Customer RBAC, immutable `AuditLog`, RabbitMQ queues + DLQs, provider interfaces. | Registration, MFA, multi-tenant switching, RBAC, RabbitMQ workers, Swagger `/v1/openapi.json`, and cross-tenant denial tests pass. |
| **Layer 4** | `logClerk-soc` | Auth + MFA UI, org switcher, Customer Dashboard, Endpoints (Windows/Linux enrollment UI), Alerts, Incidents, SOAR policies & approval queue, Reports, Team RBAC, Billing UI, isolated Platform Admin & SOC Analyst workspaces. | End-to-end auth, tenant switching, role-based navigation, server-authorized actions, and Playwright browser tests pass. |
| **Layer 5** | `logClerk-api` | Production Wazuh 4.14.x adapter, environment registry, authenticated alert ingestion with replay protection, normalization & deduplication, incident correlation, Shuffle SOAR adapter, 3-tier policy engine, 3 live workflows (Brute-force, Malware, FIM). | End-to-end Wazuh → API → Incident → Shuffle → Callback → Email notification proven across >=2 isolated test tenants. |
| **Layer 6** | `logClerk-api` | `InfrastructureProvider` abstraction, 8-state async customer provisioning state machine (`SHARED` & `DEDICATED`), short-lived Windows/Linux enrollment tokens, Paystack subscriptions + HMAC-SHA512 idempotent webhooks, usage ledger & quota enforcement. | Registration → Subscription → Verified Paystack Webhook → Provisioning → Endpoint Enrollment → Quota Enforcement verified end-to-end. |
| **Layer 7** | All 3 Repositories + Infra | OWASP ASVS/API review, adversarial cross-tenant test suite, Vault secrets rotation, Prometheus/Grafana/OpenTelemetry, MongoDB/Indexer/Shuffle backup & restore tests, load testing, NDPA data protection review, release checklist. | All adversarial isolation & recovery tests pass; complete 15-step customer journey verified. |

---

## 3. Engineering Workflow & Git Governance

### 3.1 Independent Git Repository Setup
Each repository (`logClerk-web`, `logClerk-soc`, `logClerk-api`) maintains its own independent `.git` directory and remote origin:

```bash
# Repository 1: Public Website & Documentation
cd D:\projects\logClerk\logClerk-web
git remote add origin <GIT_REMOTE_URL_LOGCLERK_WEB>

# Repository 2: Customer & Platform SOC Control Plane
cd D:\projects\logClerk\logClerk-soc
git remote add origin <GIT_REMOTE_URL_LOGCLERK_SOC>

# Repository 3: Backend API & Security Orchestration
cd D:\projects\logClerk\logClerk-api
git remote add origin <GIT_REMOTE_URL_LOGCLERK_API>
```

### 3.2 Branching Strategy
- `main`: Protected production-ready branch. All commits on `main` must pass CI, type-checking, linting, unit/integration tests, and security scans.
- `layer/<N>-<short-description>` or `feat/<module>-<description>`: Feature and layer implementation branches merged via Pull Request after verification.
- `fix/<scope>-<issue>` / `sec/<scope>-<advisory>`: Bugfix and security patch branches.

### 3.3 Commit Conventions (Conventional Commits)
All commits across the three repositories must follow Conventional Commits:
- `feat(auth): implement TOTP MFA verification and recovery codes`
- `sec(tenancy): enforce TenantGuard on incident correlation queries`
- `fix(wazuh): validate webhook timestamp window for replay protection`
- `docs(architecture): define layer 0 system and tenancy contracts`
- `test(isolation): add adversarial cross-tenant endpoint access suite`
- `chore(deps): pin exact production dependencies in pnpm-lock.yaml`

### 3.4 Pull Request & Code Review Standards
Every Pull Request must verify:
1. **Repository Boundary Check**: No SOC control-plane code in `logClerk-web`; no privileged credentials or direct SIEM/SOAR calls in `logClerk-soc`; no UI rendering in `logClerk-api`.
2. **Tenant Isolation Check**: Every new database query on a customer resource is scoped by `TenantContext`.
3. **Contract Sync**: Any `/v1` API change updates the OpenAPI 3.1 spec and corresponding frontend client types.
4. **Zero Secrets**: `.env` files are gitignored; `.env.example` contains only safe placeholders or `vault://` reference URIs.

### 3.5 Testing & CI/CD Pipeline Requirements
Every repository runs an automated GitHub Actions pipeline (`.github/workflows/ci.yml`) executing:
1. `pnpm install --frozen-lockfile`
2. `pnpm audit --audit-level=high` (Dependency vulnerability scan)
3. `pnpm lint` (ESLint + Prettier verification)
4. `pnpm typecheck` (`tsc --noEmit`)
5. `pnpm test` (Vitest unit & integration suites; plus adversarial tenant-isolation suite in `logClerk-api`)
6. `pnpm build` (Production Next.js or NestJS build verification)
