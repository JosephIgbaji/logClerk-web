# logClerk-web (`https://logclerk.dev`)

Public marketing website, product & solution pages, transparent pricing, lead capture, and public technical documentation (Fumadocs) for **logClerk** — an independent Cybersecurity-as-a-Service (CaaS) and Managed SIEM/SOAR platform.

## Repository Scope & Boundaries

- **Owns**: Marketing landing page, solutions by industry, pricing plans, SEO metadata, validated contact/sales enquiry forms, and public documentation (`/docs`).
- **Must Not Own**: Authenticated SOC control-plane dashboards (`logClerk-soc`), direct database connections, or SIEM/SOAR credentials.

## Governance & Architecture Specifications

- [`TECH_STACK.md`](./TECH_STACK.md) — Verified dependency matrix and lockfile policy.
- [`../ARCHITECTURE.md`](../ARCHITECTURE.md) — Three-repository topology and trust boundaries.
- [`../API_CONTRACT.md`](../API_CONTRACT.md) — OpenAPI 3.1 REST integration specification (`/v1`).
- [`../DESIGN_SYSTEM.md`](../DESIGN_SYSTEM.md) — Semantic color tokens, Light/Dark/System themes, and typography standards.
- [`../SECURITY_MODEL.md`](../SECURITY_MODEL.md) — Platform security controls and threat boundaries.
- [`../DEVELOPMENT_ROADMAP.md`](../DEVELOPMENT_ROADMAP.md) — Layered implementation roadmap (Layers 0–7) and Git workflow.
