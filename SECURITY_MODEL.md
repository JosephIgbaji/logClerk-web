# logClerk — Security Model & Threat Boundary Specification (`SECURITY_MODEL.md`)

## 1. Security Philosophy

**logClerk** is a commercial cybersecurity control plane. A vulnerability in `logClerk` compromises the security posture of its customer organizations. Security controls are therefore foundational architecture requirements from Layer 0 forward—never deferred to post-MVP cleanup.

---

## 2. Trust Boundaries & Privileged Operations

### 2.1 Trust Boundary Classification
| Zone | Components | Trust Level | Security Controls |
| :--- | :--- | :--- | :--- |
| **Zone 0: Untrusted Public** | Internet visitors, `logClerk-web` (`logclerk.dev`), unauthenticated API callers | Untrusted | TLS 1.3, WAF/Rate limiting, strict CORS, input schema validation, zero internal network reachability. |
| **Zone 1: Authenticated Browser Edge** | `logClerk-soc` (`soc.logclerk.dev`) | Partially Trusted (Client devices may be compromised) | `HttpOnly` + `Secure` + `SameSite` cookies, short-lived tokens, CSRF protection, strict CSP, zero privileged SIEM/SOAR credentials in browser bundle or network responses. |
| **Zone 2: Control Plane Core** | `logClerk-api` (`api.logclerk.dev`) & Background Workers | Trusted Application Core | Global Auth Guard, MFA enforcement, `TenantGuard`, granular `PermissionGuard`, idempotency locks, immutable audit logging. |
| **Zone 3: Persistence & Messaging** | MongoDB 9.0, Redis 8.x, RabbitMQ 4.4.x, MinIO/S3, HashiCorp Vault | High-Trust Private Network | Private VPC/bridge network (never exposed to public internet), mTLS/TLS in transit, encryption at rest, least-privilege service accounts. |
| **Zone 4: Security Execution Engines** | Wazuh Manager (4.14.x), Wazuh Indexer, Shuffle SOAR, Customer Endpoints | Isolated Execution Zone | Per-environment credentials in Vault, signed webhook ingestion with replay protection, strict action allowlists, zero arbitrary remote shell execution. |

---

## 3. Authentication, Session & MFA Controls

1. **Password Security**:
   - Hash passwords using **Argon2id** (or bcrypt with cost factor `>=12` if native bindings are constrained) with per-user cryptographic salts.
   - Enforce minimum complexity and check against common breached password patterns.
2. **Multi-Factor Authentication (MFA)**:
   - Support RFC 6238 **TOTP MFA** with encrypted secrets stored via Vault-managed encryption keys, plus single-use hashed recovery codes.
   - Mandatory MFA enforcement for all **Platform Roles** (`SUPER_ADMIN`, `PLATFORM_SECURITY_ENGINEER`, `SOC_ANALYST`, `SUPPORT_AGENT`) and configurable mandatory MFA policy per customer tenant (`TENANT_OWNER`, `TENANT_ADMIN`, `SECURITY_MANAGER`).
3. **Token & Cookie Architecture**:
   - Short-lived Access Tokens (`15 minutes` TTL).
   - Refresh Tokens (`7 days` TTL) stored in `HttpOnly`, `Secure`, `SameSite=Lax` cookies with **Refresh Token Rotation** and automatic reuse/theft detection (if a rotated refresh token is replayed, revoke the entire session family in Redis/MongoDB immediately).
4. **Brute-Force & Abuse Protection**:
   - Redis-backed sliding-window rate limiting on `/v1/auth/login`, `/v1/auth/mfa/verify`, `/v1/auth/password/*`, and `/v1/public/contact`.

---

## 4. Role-Based Access Control (RBAC) & Granular Permissions

Authorization never relies solely on string matching a role name; every protected controller action declares required granular permissions (e.g., `@RequirePermissions('incidents:contain')`).

### 4.1 Platform Roles (Scoped to `logClerk` Operations Team)
| Role | Scope & Capabilities | Mandatory Controls |
| :--- | :--- | :--- |
| `SUPER_ADMIN` | Full platform configuration, environment registry, billing & tenant lifecycle overrides | Mandatory MFA, IP/session audit, immutable `AuditLog` on every action |
| `PLATFORM_SECURITY_ENGINEER` | Manages Wazuh/Shuffle infrastructure pools, health, queues, and global workflow templates | Mandatory MFA, audited infrastructure operations |
| `SOC_ANALYST` | Accesses cross-customer incident queue, investigates alerts/incidents, recommends or executes authorized containment | Mandatory MFA, every cross-tenant view/action written to customer-visible & platform `AuditLog` |
| `SUPPORT_AGENT` | Read-only customer metadata & subscription support troubleshooting | Cannot execute SOAR workflows, modify security policies, or view raw secret references |

### 4.2 Customer Organization Roles (Scoped to a Single `Tenant`)
| Role | Key Permissions |
| :--- | :--- |
| `TENANT_OWNER` | Full tenant control including billing (`billing:manage`), subscription cancellation, member role management (`members:manage_roles`), and high-impact response approval (`workflows:approve`). |
| `TENANT_ADMIN` | User management, endpoint management, policy configuration, incident management, and high-impact response approval. |
| `SECURITY_MANAGER` | Alert triage, incident management, response policy configuration, workflow execution & approval, report generation. |
| `IT_ADMINISTRATOR` | Endpoint enrollment (`endpoints:enroll`), endpoint group management, agent health troubleshooting. |
| `AUDITOR` | Read-only access to dashboards, reports (`reports:read`), compliance summaries, and tenant audit logs (`audit:read`). |
| `VIEWER` | Read-only access to security overview dashboards and alerts/incidents. |

---

## 5. SOAR Response Governance & Prohibition of Arbitrary RCE

### 5.1 Strict Prohibition of Arbitrary Remote Shell Execution
- `logClerk` **never** exposes an arbitrary shell command input (`cmd.exe`, `powershell`, `bash -c`) to customers or analysts through the web UI or API.
- Only pre-defined, parameterized, code-reviewed response actions registered in the `Workflow` catalog may be invoked.

### 5.2 Three-Tier Response Policy & Mandatory Approval Matrix
| Impact Tier | Example Actions | Execution Policy |
| :--- | :--- | :--- |
| **Tier 1: Low Impact** | Create incident, enrich source IP, notify admin, generate investigation report | Automatic execution permitted by default. |
| **Tier 2: Moderate Impact** | Temporary firewall IP block (TTL-bound), user session revocation, reversible quarantine | Automatic or approval-gated based on the tenant's configured `ResponsePolicy`. |
| **Tier 3: High Impact** | Production host network isolation, privileged account disablement, critical firewall policy modification | **Mandatory explicit authorization / human approval** (`workflows:approve`) before `WorkflowExecutionWorker` dispatches to Shuffle SOAR, unless an enterprise customer has explicitly signed and enabled an emergency auto-containment policy with strict asset exclusion lists. |

---

## 6. Webhook Security, Replay Protection & Secrets Management

1. **Wazuh & Shuffle Webhook Authentication**:
   - Authenticated via mTLS or per-environment HMAC-SHA256 signature over `${timestamp}.${rawBody}`.
   - Reject payloads where `|now - timestamp| > 300 seconds`.
   - Store payload digest/nonce in Redis (`TTL: 600s`) to reject replay attacks.
2. **Paystack Webhook Security**:
   - Verify `x-paystack-signature` using HMAC-SHA512 against the raw request body before parsing business logic.
   - Record Paystack `event.id` / `reference` with a unique index in MongoDB so duplicate webhook deliveries are idempotent no-ops.
   - Subscriptions are **never** activated by browser redirect URLs—only by verified server-side Paystack verification or signed webhooks.
3. **Secrets Management**:
   - No plaintext secrets in MongoDB, Git repositories, or frontend bundles.
   - `InfrastructureInstance` and `Integration` documents store only secret reference URIs (`vault://secret/data/logclerk/...`) resolved at runtime by `SecretsManagerService`.

---

## 7. Immutable Audit Logging & NDPA Data Protection

1. **Append-Only Audit Trail (`AuditLog`)**:
   - Records actor (`userId`, role, IP, User-Agent), `tenantId`, action type, target resource, before/after metadata diff, and `correlationId`.
   - No update or delete endpoints exist for `AuditLog` in customer or standard admin APIs.
2. **Data Minimization & Retention (Nigeria Data Protection Act Alignment)**:
   - MongoDB stores normalized alert summaries rather than raw sensitive endpoint payloads.
   - When a subscription expires, customer security evidence is retained according to a controlled grace and retention policy (never silently or immediately destroyed without export opportunity).
