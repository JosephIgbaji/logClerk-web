# logClerk — Platform Architecture Specification (`ARCHITECTURE.md`)

## 1. Executive Summary

**logClerk** is an independent, multi-tenant **Cybersecurity-as-a-Service (CaaS)** and **Security Operations Centre as a Service (SOCaaS)** platform combining **Wazuh (SIEM)** and **Shuffle (SOAR)** behind a centralized, tenant-isolated SaaS control plane.

The platform is engineered around three strictly separated, independently deployable repositories:

1. **`logClerk-web`** (`https://logclerk.dev`) — Public marketing site, solution pages, pricing, lead generation, and public technical documentation.
2. **`logClerk-soc`** (`https://soc.logclerk.dev`) — Authenticated customer SOC control plane, platform administration console, and SOC analyst workspace.
3. **`logClerk-api`** (`https://api.logclerk.dev/v1`) — Modular NestJS backend, single source of truth for authentication, authorization, tenant isolation, billing, infrastructure provisioning, and SIEM/SOAR orchestration.

---

## 2. System Topology & Trust Boundaries

```text
+-----------------------------------------------------------------------------------+
|                                PUBLIC INTERNET                                    |
+-----------------------------------------------------------------------------------+
            |                                                |
            v                                                v
+------------------------+                      +-----------------------------------+
|     logclerk.dev       |                      |         soc.logclerk.dev          |
|     (logClerk-web)     |                      |          (logClerk-soc)           |
| Next.js 16 Public Site |                      | Next.js 16 Customer & SOC Console |
| & Fumadocs Knowledge   |                      |  - Customer Dashboard             |
+------------------------+                      |  -SOC Analyst Workspace           |
            |                                   |  - Platform Admin Console         |
            | Public Lead Forms                 +-----------------------------------+
            +------------------+                             |
                               | HTTPS / REST (OpenAPI 3.1)  | HTTPS / REST (mTLS/Cookies/JWT)
                               v                             v
+-----------------------------------------------------------------------------------+
|                        CONTROL PLANE API BOUNDARY (DMZ)                           |
|                         https://api.logclerk.dev/v1                               |
|                               (logClerk-api)                                      |
|  - AuthModule / MFA / RBAC / TenantGuard                                          |
|  - Subscriptions / Paystack Billing / Usage Ledger                                |
|  - Endpoints / Alerts / Incidents / Workflows / ResponsePolicies / Reports / Audit|
+-----------------------------------------------------------------------------------+
            |                       |                        |                  |
            v                       v                        v                  v
+------------------+    +--------------------+    +--------------------+  +------------+
|   MongoDB 9.0    |    |     Redis 8.x      |    |   RabbitMQ 4.4.x   |  | HashiCorp  |
| Business & Alert |    | Sessions, Nonces,  |    | 9 Durable Workers  |  |   Vault    |
| Metadata Store   |    | Rate Limits, Locks |    | + Dead-Letter Qs   |  |  Secrets   |
+------------------+    +--------------------+    +--------------------+  +------------+
                                                             |
+------------------------------------------------------------|----------------------+
|                   PRIVATE SECURITY INFRASTRUCTURE PLANE    |                      |
|                                                            v                      |
|   +------------------------------------+    +---------------------------------+   |
|   |       SHARED SME INFRA POOL        |    |   DEDICATED ENTERPRISE PODS     |   |
|   | - Wazuh Manager Cluster (4.14.x)   |    | - Dedicated Wazuh Manager       |   |
|   | - Wazuh Indexer Cluster            |    | - Dedicated Wazuh Indexer       |   |
|   | - Shuffle SOAR Shared Orchestrator |    | - Dedicated Shuffle SOAR        |   |
|   +------------------------------------+    +---------------------------------+   |
+-----------------------------------------------------------------------------------+
```

### Mandatory Non-Bypassable Architectural Rules
1. **Zero Direct Frontend-to-Engine Access**: Neither `logClerk-web` nor `logClerk-soc` may ever connect directly to Wazuh Manager, Wazuh Indexer, Shuffle SOAR, MongoDB, Redis, RabbitMQ, or Vault.
2. **Single Source of Truth**: `logClerk-api` owns all authorization decisions, subscription entitlements, tenant ownership checks, incident state transitions, and workflow execution policies.
3. **Repository Independence**: No monorepo workspace coupling. Cross-repository synchronization happens strictly through the versioned OpenAPI 3.1 contract (`/v1/openapi.json`).

---

## 3. Repository Responsibility Matrix

| Dimension | `logClerk-web` (`logclerk.dev`) | `logClerk-soc` (`soc.logclerk.dev`) | `logClerk-api` (`api.logclerk.dev`) |
| :--- | :--- | :--- | :--- |
| **Primary Audience** | Prospective customers, evaluators, public docs readers | Subscribed customers, tenant admins, SOC analysts, platform admins | Frontend apps (`web`, `soc`), signed Wazuh/Shuffle/Paystack webhooks |
| **Authentication State** | Unauthenticated public visitors | Authenticated users with MFA & active tenant context | Issues & validates tokens/cookies, enforces MFA, RBAC & `TenantGuard` |
| **Data Access** | Static MDX docs + public pricing/contact endpoints | Typed RTK Query client over `/v1/*` REST endpoints | Direct access to MongoDB, Redis, RabbitMQ, Vault, MinIO/S3, Wazuh, Shuffle |
| **Forbidden Scope** | Any authenticated SOC views or customer data | Any hardcoded secrets, direct SIEM queries, or client-side entitlement bypass | Any HTML UI rendering |

---

## 4. Backend Modular Monolith Architecture (`logClerk-api`)

The backend begins as a **modular monolith** with **independently scalable background workers**, preventing premature microservice complexity while maintaining strict domain boundaries:

### 4.1 Core Domain Modules (24 Modules)
1. **`AuthModule`**: Registration, email verification, login, refresh token rotation, TOTP MFA, session revocation, and rate-limited login guards.
2. **`UsersModule`**: User profiles, security preferences, account suspension, active sessions.
3. **`TenantsModule`**: Organization creation, deployment model assignment (`SHARED` vs `DEDICATED`), status lifecycle.
4. **`MembershipsModule`**: Many-to-many User ↔ Tenant bindings, active organization selection, user invitations.
5. **`RolesModule`**: Platform-level roles (`SUPER_ADMIN`, `PLATFORM_SECURITY_ENGINEER`, `SOC_ANALYST`, `SUPPORT_AGENT`) and Customer-level roles (`TENANT_OWNER`, `TENANT_ADMIN`, `SECURITY_MANAGER`, `IT_ADMINISTRATOR`, `AUDITOR`, `VIEWER`).
6. **`PermissionsModule`**: Granular permission evaluation (`endpoints:enroll`, `incidents:contain`, `workflows:approve`, etc.).
7. **`SubscriptionsModule`**: Plan definitions (`STARTER`, `BUSINESS`, `PROFESSIONAL`, `ENTERPRISE`), lifecycle state machine (`TRIAL`, `ACTIVE`, `PAST_DUE`, `GRACE_PERIOD`, `SUSPENDED`, `CANCELLED`, `EXPIRED`), entitlement enforcement.
8. **`BillingModule`**: Paystack checkout initialization, HMAC-verified webhooks, invoices, payment ledger.
9. **`EndpointsModule`**: Endpoint enrollment tokens, Windows/Linux agent inventory, health status, deactivation.
10. **`EndpointGroupsModule`**: Logical grouping of customer endpoints mapped to isolated Wazuh agent groups.
11. **`InfrastructureModule`**: `InfrastructureInstance` registry, `InfrastructureProvider` abstraction (Docker, Proxmox, Kubernetes, Cloud VMs), environment health tracking.
12. **`WazuhModule`**: Production Wazuh 4.14.x Manager & Indexer adapter (agent registration, group management, vulnerability queries, FIM/alert retrieval).
13. **`ShuffleModule`**: Shuffle SOAR adapter (workflow catalog, tenant-scoped execution dispatch, signed callback ingestion).
14. **`AlertsModule`**: Authenticated Wazuh webhook ingestion, replay protection, deduplication, and normalized alert storage.
15. **`IncidentsModule`**: Multi-factor alert correlation, incident lifecycle (`OPEN`, `INVESTIGATING`, `CONTAINED`, `RESOLVED`, `CLOSED`), timeline, notes, and evidence links.
16. **`WorkflowsModule`**: SOAR workflow catalog, execution tracking, retry & timeout governance.
17. **`ResponsePoliciesModule`**: 3-tier response policy engine (`LOW_IMPACT`, `MODERATE_IMPACT`, `HIGH_IMPACT`) and mandatory human approval queue for high-impact actions.
18. **`IntegrationsModule`**: Customer notification channels and third-party connectors (credentials stored in Vault).
19. **`NotificationsModule`**: Transactional email notifications for critical alerts, approvals, billing, and endpoint disconnection.
20. **`ReportsModule`**: Executive, endpoint, incident, vulnerability, and monthly summary PDF/CSV report generation stored in MinIO/S3.
21. **`UsageModule`**: Usage ledger tracking active endpoints, daily/monthly ingestion volume, storage, and SOAR executions.
22. **`AuditModule`**: Immutable append-only security and administrative audit trail.
23. **`PlatformAdminModule`**: Isolated platform operator endpoints for cross-tenant infrastructure health, queues, and support access auditing.
24. **`HealthModule`**: Readiness, liveness, and dependency health probes (`/v1/health`).

### 4.2 Asynchronous Background Workers (9 Workers via RabbitMQ 4.4.x)
All long-running, I/O-intensive, or retry-sensitive tasks run out-of-band via durable RabbitMQ queues with Dead-Letter Exchanges (`logclerk.dlx`) and idempotency keys:
1. **`AlertIngestionWorker`** (`queue: alerts.ingestion`) — Validates, normalizes, and deduplicates incoming Wazuh alerts.
2. **`IncidentProcessingWorker`** (`queue: incidents.correlation`) — Correlates normalized alerts into tenant-scoped security incidents and evaluates response policies.
3. **`WorkflowExecutionWorker`** (`queue: soar.executions`) — Dispatches approved workflows to Shuffle SOAR and processes execution callbacks.
4. **`NotificationWorker`** (`queue: notifications.dispatch`) — Sends emails and external webhook notifications with retry backoff.
5. **`BillingWorker`** (`queue: billing.events`) — Processes verified Paystack webhook events, renewals, and grace-period transitions.
6. **`EndpointProvisioningWorker`** (`queue: endpoints.provisioning`) — Synchronizes enrolled agents and group policies with the assigned Wazuh Manager.
7. **`InfrastructureProvisioningWorker`** (`queue: infra.provisioning`) — Executes the 8-state customer environment provisioning state machine (`PENDING` → `ACTIVE`).
8. **`ReportGenerationWorker`** (`queue: reports.generation`) — Compiles PDF/CSV security reports and uploads encrypted artifacts to S3/MinIO.
9. **`InfrastructureHealthWorker`** (`queue: infra.health`) — Periodically polls Wazuh Manager, Wazuh Indexer, Shuffle SOAR, and queue depths.

---

## 5. Data Storage Separation of Concerns

| Data Store | What It Stores | What It Must NEVER Store |
| :--- | :--- | :--- |
| **MongoDB 9.0** | Tenants, Users, Memberships, Roles, Subscriptions, Invoices, Payments, Endpoint metadata, Infrastructure references (`vault://` URIs), Normalized Alerts, Incidents, Response Executions, Policies, Audit Logs, Usage Records. | Raw unindexed bulk syslog/event streams; plaintext API keys, passwords, or webhook secrets. |
| **Wazuh Indexer** | Raw high-volume security telemetry, full event payloads, FIM diffs, vulnerability scan indexes. | Customer billing data, user passwords, or control-plane RBAC state. |
| **Redis 8.x** | Active session revocation lists, rate-limit counters, MFA challenges, webhook replay-protection nonces, short-lived cache. | Permanent business records without a MongoDB backing record. |
| **RabbitMQ 4.4.x** | Durable in-flight job messages and dead-letter queues for failed background jobs. | Long-term historical archives. |
| **MinIO / S3** | Generated PDF/CSV compliance reports and approved incident evidence attachments (encrypted at rest). | Unauthenticated public buckets. |
| **HashiCorp Vault** | Wazuh API credentials, Shuffle API keys, JWT signing keys, Paystack secrets, per-tenant encryption keys. | Application business metadata. |
