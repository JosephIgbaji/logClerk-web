# logClerk — Visual Identity & Design System Specification (`DESIGN_SYSTEM.md`)

## 1. Design Philosophy

**logClerk** is an enterprise cybersecurity product. Its interface must communicate **clarity, precision, authority, and calm under pressure**.

### Core Visual Principles
1. **Minimalist & Information-First**: High signal-to-noise ratio. Every card, chart, badge, and table column must help an operator or business owner understand security posture or take a clear action.
2. **Restrained Surfaces & Borders**: Crisp `1px` borders, subtle elevation, and generous whitespace. Avoid neon "cyber-gamer" aesthetics, heavy glassmorphism, pulsing glows, or decorative gradients.
3. **First-Class Light, Dark & System Themes**: Both `logClerk-web` and `logClerk-soc` support **Light**, **Dark**, and **System** theme modes via `next-themes` and semantic CSS custom properties with zero SSR hydration flash.
4. **WCAG 2.1 AA Accessibility**: Minimum `4.5:1` contrast ratio for body text, `3:1` for UI controls/icons, visible `:focus-visible` keyboard rings, and semantic ARIA roles on all interactive primitives.

---

## 2. Typography Specification

| Token | Font Family | Usage | Weights & Features |
| :--- | :--- | :--- | :--- |
| `--font-sans` | **Inter** (or **Plus Jakarta Sans** / system-ui fallback) | Primary UI copy, navigation, headings, tables, forms | `400` (Regular), `500` (Medium), `600` (SemiBold), `700` (Bold); `font-feature-settings: "cv02", "cv03", "cv04", "cv11"` |
| `--font-mono` | **JetBrains Mono** (or **Geist Mono** / monospace fallback) | IP addresses, SHA256 hashes, agent IDs, rule IDs, timestamps, CLI enrollment snippets, correlation IDs | `400` (Regular), `500` (Medium); tabular numerals (`tabular-nums`) |

### Type Scale & Numeric Alignment
- **Page Title (`h1`)**: `1.875rem` (`30px`) / `2.25rem` (`36px`) on marketing hero (`2.75rem–3.5rem`), tracking `-0.02em`, weight `600`.
- **Section Heading (`h2`)**: `1.25rem` (`20px`) in SOC / `1.875rem` (`30px`) in Web, tracking `-0.015em`, weight `600`.
- **Card / Panel Title (`h3`)**: `1rem` (`16px`), weight `600`.
- **Body Default**: `0.875rem` (`14px`) in SOC control plane / `1rem` (`16px`) in marketing & docs, line-height `1.5`.
- **Table Cells & Metadata**: `0.8125rem` (`13px`), `font-variant-numeric: tabular-nums` mandatory on all counts, timestamps, latencies, and currency values.

---

## 3. Semantic Color Tokens (Light & Dark Themes)

All components in `logClerk-web` and `logClerk-soc` must reference semantic CSS variables—never hardcoded hex/Tailwind palette classes like `bg-slate-900` or `text-gray-500`.

### 3.1 Core Surface & Brand Tokens
| Semantic Token | CSS Variable | Light Theme Value (Hex / HSL Reference) | Dark Theme Value (Hex / HSL Reference) | Purpose |
| :--- | :--- | :--- | :--- | :--- |
| **Background** | `--background` | `#F8FAFC` (`Slate 50` — soft neutral white) | `#090D16` (Deep charcoal-navy) | App canvas background |
| **Foreground** | `--foreground` | `#0F172A` (`Slate 900`) | `#F1F5F9` (`Slate 100`) | Primary readable text |
| **Surface (Card)** | `--surface` | `#FFFFFF` (Pure white) | `#111827` (Elevated navy-charcoal) | Cards, tables, dialogs, sidebar |
| **Muted Surface** | `--surface-muted` | `#F1F5F9` (`Slate 100`) | `#1E293B` (`Slate 800`) | Table headers, code blocks, secondary panels |
| **Muted Text** | `--muted-foreground` | `#475569` (`Slate 600`) | `#94A3B8` (`Slate 400`) | Secondary labels, timestamps, helper text |
| **Primary** | `--primary` | `#0F172A` (Deep slate ink) | `#38BDF8` (Crisp security cyan-blue) | Primary buttons, active indicators |
| **Primary Foreground**| `--primary-foreground` | `#FFFFFF` | `#090D16` | Text on `--primary` |
| **Secondary** | `--secondary` | `#E2E8F0` (`Slate 200`) | `#1E293B` (`Slate 800`) | Secondary buttons & chips |
| **Accent** | `--accent` | `#0284C7` (Trust blue) | `#0EA5E9` (Sky 500) | Interactive links, active navigation accent |
| **Border** | `--border` | `#E2E8F0` (`Slate 200`) | `#1E293B` (`Slate 800`) | `1px solid` structural dividers |
| **Input** | `--input` | `#CBD5E1` (`Slate 300`) | `#334155` (`Slate 700`) | Form control borders |
| **Focus Ring** | `--ring` | `#0284C7` | `#38BDF8` | `2px` accessible keyboard focus outline |

### 3.2 Security Severity & Operational Status Tokens
Security statuses must use consistent semantic pairings (text + subtle badge background + 1px border + distinct icon/label so color-blind users never rely on hue alone):

| Status / Severity | Token Prefix | Light Badge (`bg` / `text` / `border`) | Dark Badge (`bg` / `text` / `border`) | Operational Meaning |
| :--- | :--- | :--- | :--- | :--- |
| **Critical / Destructive** | `--severity-critical` / `--destructive` | `#FEF2F2` / `#B91C1C` / `#FECACA` | `#450A0A` / `#F87171` / `#7F1D1D` | Critical incident, active breach, destructive action, failed job |
| **High Severity** | `--severity-high` | `#FFF7ED` / `#C2410C` / `#FED7AA` | `#431407` / `#FB923C` / `#7C2D12` | High-priority alert/incident requiring immediate review |
| **Medium / Warning** | `--severity-medium` / `--warning` | `#FEFCE8` / `#A16207` / `#FEF08A` | `#422006` / `#FACC15` / `#713F12` | Medium alert, pending approval, degraded agent, quota warning |
| **Low / Info** | `--severity-low` / `--info` | `#F0F9FF` / `#0369A1` / `#BAE6FD` | `#082F49` / `#38BDF8` / `#0369A1` | Low-severity event, informational notice, active workflow |
| **Healthy / Success** | `--status-online` / `--success` | `#F0FDF4` / `#15803D` / `#BBF7D0` | `#052E16` / `#4ADE80` / `#14532D` | Endpoint online, incident resolved, verified payment, healthy cluster |
| **Offline / Neutral** | `--status-offline` | `#F8FAFC` / `#475569` / `#E2E8F0` | `#1E293B` / `#94A3B8` / `#334155` | Endpoint disconnected, closed incident, archived record |

---

## 4. Layout, Spacing & Responsive Breakpoints

### 4.1 Spacing & Radii
- **Base Grid Unit**: `4px` (`0.25rem`). Standard container padding: `16px` (mobile), `24px` (tablet), `32px` (desktop).
- **Border Radius**:
  - `--radius-sm`: `6px` (Badges, code pills, inputs, buttons)
  - `--radius-md`: `8px` (Cards, dropdowns, table containers)
  - `--radius-lg`: `12px` (Modals, drawers, marketing feature panels)
- **Shadows**: Minimal structural elevation (`0 1px 2px rgba(0, 0, 0, 0.04)` in light mode; `1px solid var(--border)` with zero glow in dark mode).

### 4.2 Responsive Breakpoints
- `sm`: `640px` (Mobile landscape)
- `md`: `768px` (Tablet portrait — sidebar collapses to accessible slide-over sheet in `logClerk-soc`)
- `lg`: `1024px` (Desktop — persistent collapsible left sidebar `256px` / `64px` icon rail)
- `xl`: `1280px` (Standard SOC workstation & `logClerk-web` max container width `1280px`)
- `2xl`: `1536px` (Wide SOC analyst multi-panel view)

---

## 5. Component Standards

### 5.1 Navigation Conventions
- **`logClerk-web`**: Sticky top header (`64px` height) with brand mark, primary links (`Product`, `Solutions`, `Pricing`, `Documentation`, `Resources`), theme switcher (`Light` / `Dark` / `System`), `Sign in`, and primary CTA (`Get started` → `https://soc.logclerk.dev`).
- **`logClerk-soc`**:
  - **Top Bar (`56px`)**: Active Organization Switcher (explicitly shows current `Tenant` and deployment badge `Shared` / `Dedicated`), global search/command trigger (`Ctrl+K`), environment health indicator, notifications bell, theme switcher, and user profile menu.
  - **Left Sidebar (`256px`)**: Role-filtered navigation grouped into:
    - *Security Operations*: `Overview`, `Endpoints`, `Alerts`, `Incidents`, `Automation & Approvals`, `Reports`.
    - *Organization*: `Team & Roles`, `Subscription & Billing`, `Audit Trail`, `Settings`.
    - *Isolated Workspaces* (rendered only when server session grants platform permissions): `SOC Analyst Workspace` (`/analyst/*`) and `Platform Administration` (`/platform-admin/*`) with a distinct visual header banner so operators always know which workspace they are acting in.

### 5.2 Data Table Standards (`TanStack Table`)
- Mandatory server-side pagination, sorting, and filter bar above every operational table.
- Fixed monospace columns for IDs, IP addresses, agent versions, and timestamps.
- Clear **Loading** (skeleton rows matching column widths), **Empty** (actionable explanation, e.g., *"No endpoints enrolled yet — Generate Enrollment Token"*), and **Error** (correlation ID + retry button) states.

### 5.3 Form & Destructive Action Standards
- Every form uses `React Hook Form` + `Zod` with inline field-level error messages linked via `aria-describedby`.
- High-impact or destructive actions (Endpoint deactivation, Membership removal, High-Impact SOAR response approval, Subscription cancellation) require an explicit confirmation dialog summarizing the target resource and impact.
