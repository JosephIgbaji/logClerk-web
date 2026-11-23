# logClerk — Multi-Tenancy & Hybrid Isolation Model (`TENANCY_MODEL.md`)

## 1. Core Multi-Tenancy Principles

1. **Tenant as the Primary Security Boundary**: Every customer organization is represented by a `Tenant` record (`tenantId`). Every customer-owned resource (Endpoints, EndpointGroups, SecurityAlerts, Incidents, ResponseExecutions, SecurityPolicies, Integrations, Reports, Invoices, UsageRecords, AuditLogs) carries an immutable `tenantId`.
2. **Never Trust Client-Supplied Tenant Ownership**:
   - Request bodies (`POST`/`PATCH`) must never dictate `tenantId`.
   - When a client selects an active organization (`X-Tenant-Id` header or session claim), `TenantGuard` verifies in real time that:
     1. The user is authenticated (including MFA where required).
     2. An active, non-suspended `Membership` exists binding `(userId, tenantId)`.
     3. The tenant's status and subscription permit the requested operation.
3. **Defense-in-Depth Isolation**: A database `tenantId` column or Wazuh dashboard tenancy is **never** treated as sufficient isolation on its own. Isolation is enforced simultaneously at 5 layers:
   - API Guard & Context Layer (`TenantGuard` + `TenantContext`)
   - Data Access / Repository Layer (`TenantScopedRepository`)
   - Infrastructure & SIEM Credential Layer (Vault-backed environment bindings)
   - SOAR Execution Layer (Tenant-scoped execution tokens & target allowlists)
   - Asynchronous Queue Layer (Signed tenant context in RabbitMQ job envelopes)

---

## 2. Hybrid Deployment Models (`SHARED` vs. `DEDICATED`)

logClerk supports two deployment models under one unified control plane (`logClerk-api` + `logClerk-soc`):

| Dimension | Model 1: Shared Managed Infrastructure (`SHARED`) | Model 2: Dedicated Enterprise Infrastructure (`DEDICATED`) |
| :--- | :--- | :--- |
| **Target Tier** | Starter, Business, and Professional SME plans | Enterprise plans & regulated financial/government institutions |
| **Control Plane** | Centralized (`api.logclerk.dev` / `soc.logclerk.dev`) | Centralized (`api.logclerk.dev` / `soc.logclerk.dev`) |
| **Wazuh Manager** | Assigned to a regional multi-tenant Wazuh Manager cluster pool (`env-shared-*`) | Dedicated Wazuh Manager cluster (`env-ded-<tenantSlug>`) |
| **Agent Isolation** | Unique cryptographic agent keys + strict per-tenant Wazuh Agent Group (`grp_<tenantId>`) + enrollment token binding | Dedicated Wazuh Manager address & dedicated enrollment certificates |
| **Wazuh Indexer** | Per-tenant index pattern (`logclerk-alerts-<tenantId>-*`) + Document/Index-Level Security service role via Vault | Dedicated Wazuh Indexer cluster & dedicated snapshots |
| **Shuffle SOAR** | Shared Shuffle cluster with per-tenant workflow execution context, isolated Vault credentials, and strict target endpoint allowlisting | Dedicated Shuffle instance & dedicated execution workers |
| **Secrets & Keys** | Per-tenant Vault path (`secret/data/logclerk/tenants/<tenantId>/*`) | Dedicated Vault namespace/path + customer-specific backup & retention policies |

---

## 3. Tenant Context Resolution Lifecycle

### 3.1 Interactive User Requests (`logClerk-soc` → `logClerk-api`)
1. **Authentication**: `JwtSessionGuard` validates the session token/cookie and resolves `userId` and MFA verification state.
2. **Membership Resolution**:
   - A user may belong to multiple organizations (`Membership` documents).
   - If the user has multiple memberships, the user must explicitly select an active organization (`/v1/tenants/switch` or `X-Tenant-Id`).
   - `TenantGuard` loads the active `Membership(userId, tenantId)` and resolves the user's effective `Role` and granular `Permission[]` within that tenant.
3. **Repository Scoping**:
   - Controllers and services pass `TenantContext` into `TenantScopedRepository<T>`.
   - `TenantScopedRepository` automatically injects `{ tenantId: ctx.tenantId }` into every `find`, `findOne`, `update`, `delete`, and `aggregate` pipeline. Calling a tenant repository without a valid `TenantContext` throws an immediate runtime exception.

### 3.2 Inbound SIEM Alert Webhooks (`Wazuh` → `logClerk-api`)
External webhooks are **never** trusted to declare an arbitrary `tenantId`:
1. Each registered Wazuh environment (`InfrastructureInstance`) authenticates via mTLS or a unique per-environment HMAC secret (`X-LogClerk-Env-Id` + `X-LogClerk-Signature` + `X-LogClerk-Timestamp`).
2. **For a `DEDICATED` environment**: `logClerk-api` resolves `tenantId` directly from the trusted `InfrastructureInstance.dedicatedTenantId` mapping in MongoDB.
3. **For a `SHARED` environment**: `logClerk-api` verifies that the Wazuh `agent.id` and `agent.groups` match a registered `Endpoint` record in MongoDB belonging to that exact `InfrastructureInstance.id`, deriving `tenantId` strictly from the verified `Endpoint` ownership record. Any mismatch is quarantined and logged as a security anomaly.

### 3.3 Outbound & Inbound SOAR Executions (`logClerk-api` ↔ `Shuffle`)
1. Before dispatching any workflow to Shuffle, `WorkflowExecutionWorker` verifies:
   - The incident/alert belongs to `tenantId`.
   - The target endpoint or IP belongs to or affects `tenantId`.
   - The tenant's `ResponsePolicy` authorizes the action (or a verified human approval record exists for `HIGH_IMPACT` actions).
2. `logClerk-api` generates a short-lived, HMAC-signed `executionCallbackToken` bound to `(executionId, tenantId, environmentId)`.
3. When Shuffle calls `POST /v1/webhooks/shuffle/callbacks`, the token is cryptographically verified before updating the tenant's `ResponseExecution` and `Incident`.

---

## 4. Phased Rollout Strategy (Rule C: Do Not Rush Multi-Tenancy)

In accordance with **`Important_rules.md` (Rule C)**:
1. **Phase 1 (Dedicated / Simulated Multi-Customer Validation)**:
   - Validate the complete Wazuh → `logClerk-api` → Shuffle pipeline with 2–3 simulated customer organizations against a controlled environment first.
2. **Phase 2 (Shared Infrastructure with Strict Isolation)**:
   - Layer on shared-pool index isolation, per-tenant agent group enforcement, resource quota enforcement, and automated cross-tenant adversarial tests.

---

## 5. Mandatory Automated Cross-Tenant Adversarial Tests

Every PR touching data access, endpoints, alerts, incidents, workflows, or reports must pass automated integration tests verifying that:
1. **Tenant A** cannot read, update, or deactivate **Tenant B's** endpoints (`403` / `404` + audit log).
2. **Tenant A** cannot query or modify **Tenant B's** normalized alerts or incidents.
3. **Tenant A** cannot trigger, approve, or inspect **Tenant B's** Shuffle SOAR workflow executions.
4. **Tenant A** cannot download **Tenant B's** generated PDF/CSV reports.
5. An alert webhook forged with **Tenant A's** agent ID cannot create an incident or trigger a SOAR action in **Tenant B's** environment.
6. A customer `TENANT_OWNER` or `TENANT_ADMIN` cannot access any `/v1/platform-admin/*` or `/v1/soc-analyst/*` endpoint.
