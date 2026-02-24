# OG Central — Architecture Guide

## Overview

OG Central is a Power Apps Code App — a React + TypeScript + Vite web application deployed to and hosted by Microsoft Power Platform. It provides full CRUD (Create, Read, Update, Delete) for five Dataverse tables: **Account**, **Contact**, **Action Item**, **Project**, and **Idea**.

Unlike canvas apps or model-driven apps, this is a code-first application that runs inside the Power Apps managed shell, giving it access to Dataverse APIs, Microsoft Entra authentication, and Power Platform governance while using standard web development tools.

---

## Architecture Diagram

```
┌─────────────────────────────────────────────────────────────────────────┐
│                        Power Apps Managed Shell                        │
│  (Authentication, Connector Proxy, DLP, Governance)                    │
│                                                                        │
│  ┌───────────────────────────────────────────────────────────────────┐  │
│  │                        OG Central App                            │  │
│  │                                                                   │  │
│  │  ┌─────────────────────────────────────────────────────────────┐  │  │
│  │  │                      App.tsx (Router)                       │  │  │
│  │  │            FluentProvider + HashRouter                      │  │  │
│  │  └───────┬─────────────────────────────────────────────────────┘  │  │
│  │          │                                                        │  │
│  │  ┌───────┴─────────────────────────────────────────────────────┐  │  │
│  │  │                     AppLayout                               │  │  │
│  │  │  ┌──────────┐  ┌─────────────────────────────────────────┐  │  │  │
│  │  │  │ Sidebar  │  │              <Outlet />                  │  │  │  │
│  │  │  │   Nav    │  │                                          │  │  │  │
│  │  │  │          │  │  ┌────────────────────────────────────┐  │  │  │  │
│  │  │  │ - Home   │  │  │          Page Components           │  │  │  │  │
│  │  │  │ - Accts  │  │  │  (List Pages + Detail Pages)       │  │  │  │  │
│  │  │  │ - Cntcts │  │  │                                    │  │  │  │  │
│  │  │  │ - Items  │  │  │  ┌──────────────────────────────┐  │  │  │  │  │
│  │  │  │ - Projs  │  │  │  │      Form Components        │  │  │  │  │  │
│  │  │  │ - Ideas  │  │  │  │  (Account, Contact, etc.)    │  │  │  │  │  │
│  │  │  │          │  │  │  └──────────────────────────────┘  │  │  │  │  │
│  │  │  └──────────┘  │  └────────────────────────────────────┘  │  │  │  │
│  │  │                └─────────────────────────────────────────┘  │  │  │
│  │  └────────────────────────────────────────────────────────────┘  │  │
│  │                                                                   │  │
│  │  ┌────────────────────────────────────────────────────────────┐   │  │
│  │  │                    Hooks Layer                              │   │  │
│  │  │  useEntityList  │  useEntityRecord  │  useEntityMutation   │   │  │
│  │  └────────────────────────────┬───────────────────────────────┘   │  │
│  │                               │                                   │  │
│  │  ┌────────────────────────────┴───────────────────────────────┐   │  │
│  │  │               Service Wrappers (src/services/)             │   │  │
│  │  │  accountService │ contactService │ actionItemService       │   │  │
│  │  │  projectService │ ideaService                              │   │  │
│  │  └────────────────────────────┬───────────────────────────────┘   │  │
│  │                               │                                   │  │
│  │  ┌────────────────────────────┴───────────────────────────────┐   │  │
│  │  │         Generated Services (src/generated/services/)       │   │  │
│  │  │   AccountsService │ ContactsService │ ActionItemsService   │   │  │
│  │  │   ProjectsService │ IdeasService                           │   │  │
│  │  │        Uses: getClient(dataSourcesInfo) from SDK           │   │  │
│  │  └────────────────────────────┬───────────────────────────────┘   │  │
│  │                               │                                   │  │
│  │  ┌────────────────────────────┴───────────────────────────────┐   │  │
│  │  │          @microsoft/power-apps SDK (getClient)             │   │  │
│  │  │   Handles auth, OData query building, environment routing  │   │  │
│  │  └────────────────────────────┬───────────────────────────────┘   │  │
│  │                               │                                   │  │
│  └───────────────────────────────┼───────────────────────────────────┘  │
│                                  │  SDK-managed HTTP to Dataverse       │
│  ┌───────────────────────────────┴──────────────────────────────────┐  │
│  │                  Dataverse Web API                                │  │
│  │                                                                    │  │
│  │   accounts │ contacts │ tdvsp_actionitems                         │  │
│  │   tdvsp_projects │ tdvsp_ideas                                    │  │
│  └────────────────────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────────────────┘
```

---

## Tech Stack

| Layer | Technology | Purpose |
|---|---|---|
| **UI Framework** | React 19 | Component rendering |
| **Language** | TypeScript (strict) | Type safety across all layers |
| **Bundler** | Vite 7 | Dev server + production builds |
| **UI Library** | Fluent UI React v9 | Power Platform-consistent styling |
| **Icons** | @fluentui/react-icons | Consistent iconography |
| **Routing** | react-router-dom v7 (HashRouter) | Client-side navigation |
| **Data SDK** | @microsoft/power-apps | Typed Dataverse access via `getClient()` |
| **Platform** | Power Apps Code App | Hosting, auth, governance |
| **CLI** | PAC CLI v2.2+ | Local dev server, data sources, deployment |

---

## Project Structure

```
og-central-code-app/
├── .power/
│   └── schemas/appschemas/
│       └── dataSourcesInfo.ts       # SDK schema: table→primaryKey mapping
├── docs/
│   ├── architecture.md              # This file
│   ├── user-guide.md                # End-user documentation
│   └── faq.md                       # Common questions
├── dv-solution/                     # Exported Dataverse solution (schema reference)
├── src/
│   ├── main.tsx                     # Entry point — calls PowerProvider.initialize()
│   ├── PowerProvider.tsx            # SDK bootstrap (DO NOT restructure)
│   ├── App.tsx                      # Root component — FluentProvider + HashRouter
│   ├── generated/
│   │   ├── index.ts                 # Re-exports
│   │   ├── models/
│   │   │   ├── AccountsModel.ts     # Typed interface (auto-generated)
│   │   │   ├── ContactsModel.ts     # Typed interface (auto-generated)
│   │   │   ├── CommonModels.ts      # Shared model types
│   │   │   ├── ActionItemsModel.ts  # Typed interface (manually created)
│   │   │   ├── ProjectsModel.ts     # Typed interface (manually created)
│   │   │   └── IdeasModel.ts        # Typed interface (manually created)
│   │   └── services/
│   │       ├── AccountsService.ts   # SDK getClient pattern (auto-generated)
│   │       ├── ContactsService.ts   # SDK getClient pattern (auto-generated)
│   │       ├── ActionItemsService.ts # SDK getClient pattern (manually created)
│   │       ├── ProjectsService.ts   # SDK getClient pattern (manually created)
│   │       └── IdeasService.ts      # SDK getClient pattern (manually created)
│   ├── types/
│   │   ├── entities.ts              # Re-exports generated model types
│   │   └── option-sets.ts           # Option set const objects + label maps
│   ├── services/
│   │   ├── account-service.ts       # Thin wrapper — filter, sort, search
│   │   ├── contact-service.ts       # Thin wrapper — filter, sort, search
│   │   ├── action-item-service.ts   # Thin wrapper — filter, sort
│   │   ├── project-service.ts       # Thin wrapper — filter, sort
│   │   └── idea-service.ts          # Thin wrapper — filter, sort
│   ├── hooks/
│   │   ├── use-entity-list.ts       # Generic list fetching hook
│   │   ├── use-entity-record.ts     # Single record fetch hook
│   │   └── use-entity-mutation.ts   # Create/update/delete hook
│   ├── components/
│   │   ├── layout/
│   │   │   ├── app-layout.tsx       # Shell: sidebar + content area
│   │   │   ├── sidebar-nav.tsx      # Left navigation rail
│   │   │   └── page-header.tsx      # Title bar with optional action button
│   │   ├── shared/
│   │   │   ├── entity-data-table.tsx  # Config-driven data table
│   │   │   ├── option-set-dropdown.tsx
│   │   │   ├── lookup-field.tsx       # Async search combobox
│   │   │   ├── text-field.tsx
│   │   │   ├── textarea-field.tsx     # With character count
│   │   │   ├── date-field.tsx
│   │   │   ├── owner-field.tsx        # Read-only owner display
│   │   │   ├── confirm-dialog.tsx     # Delete confirmation
│   │   │   ├── loading-spinner.tsx
│   │   │   └── error-banner.tsx
│   │   └── forms/
│   │       ├── account-form.tsx
│   │       ├── contact-form.tsx
│   │       ├── action-item-form.tsx   # 2-column layout
│   │       ├── project-form.tsx
│   │       └── idea-form.tsx
│   └── pages/
│       ├── home-page.tsx              # Dashboard with entity cards
│       ├── account-list-page.tsx
│       ├── account-detail-page.tsx
│       ├── contact-list-page.tsx
│       ├── contact-detail-page.tsx
│       ├── action-item-list-page.tsx
│       ├── action-item-detail-page.tsx
│       ├── project-list-page.tsx
│       ├── project-detail-page.tsx
│       ├── idea-list-page.tsx
│       └── idea-detail-page.tsx
├── power.config.json            # Code App metadata + databaseReferences (DO NOT delete)
├── vite.config.ts               # Must keep port 3000 + base "./"
├── package.json
├── tsconfig.json
└── CLAUDE.md                    # AI coding assistant instructions
```

---

## What Was Built and Why — Step by Step

### Step 1: Project Initialization

**What:** Scaffolded the project with `pac code init`, then created a Vite + React + TypeScript project with the required dependencies.

**Why:** Power Apps Code Apps require a specific project structure: `power.config.json` for platform metadata, Vite on port 3000 for local dev, and `pac code run` running alongside Vite to proxy Dataverse API calls during development. The `pac code init` command generates the `power.config.json` that connects this app to the Power Platform environment.

**Lesson learned:** `pac code init` only generates `power.config.json` and IDE config files — it does NOT scaffold a full React/Vite project. The Vite project must be scaffolded separately (e.g., via `npx create-vite` in a temp folder, then files copied in).

**Key files:** `power.config.json`, `package.json`, `vite.config.ts`

### Step 2: PowerProvider (SDK Bootstrap)

**What:** Created `PowerProvider.tsx` with an `initialize()` function called before the app renders.

**Why:** The Power Apps managed shell injects an SDK bridge that handles authentication and connector access. The app must call `initialize()` before rendering to ensure the SDK is ready. In local dev, `pac code run` provides a proxy that handles auth transparently. Skipping this step causes the "fetching your app" loading screen to hang indefinitely.

**Key files:** `src/PowerProvider.tsx`, `src/main.tsx`

### Step 3: Data Access Layer (SDK + Generated Services)

**What:** Registered Dataverse tables via `pac code add-data-source`, which generated typed service classes and model interfaces using the `@microsoft/power-apps` SDK's `getClient()` pattern.

**Why:** The SDK handles authentication, environment routing, and OData query building transparently. The generated services provide typed CRUD methods: `getAll()`, `get()`, `create()`, `update()`, `delete()`.

**Critical lesson learned:** The initial implementation used raw `fetch()` calls to `/api/data/v9.2`, which worked perfectly in local dev (where `pac code run` proxies requests to Dataverse). However, in the hosted Power Apps environment, relative URLs resolve to `apps.powerapps.com` — which has no Dataverse API. This caused "Failed to fetch" errors on every view. The fix was to switch entirely to the `@microsoft/power-apps` SDK's `getClient()` pattern, which handles environment-aware URL routing.

**Another lesson:** `pac code add-data-source -a dataverse -t <table>` worked for system tables (`account`, `contact`) but failed for custom tables (`tdvsp_actionitem`, `tdvsp_project`, `tdvsp_idea`) with "Failed to get entity definition." The workaround was to manually create the generated model and service files following the same SDK pattern, and manually add entries to `dataSourcesInfo.ts` and `power.config.json`.

**Key files:** `.power/schemas/appschemas/dataSourcesInfo.ts`, `src/generated/services/*`, `src/generated/models/*`

### Step 4: TypeScript Types and Option Sets

**What:** Defined TypeScript types for all entities (re-exporting from generated models) and const objects for all 4 option sets.

**Why:** The generated models provide the canonical field names used by the SDK. The `entities.ts` file re-exports these types for convenient import. The option set constants map numeric values (e.g., `468510000`) to human-readable labels used in dropdown components.

**Key files:** `src/types/entities.ts`, `src/types/option-sets.ts`

### Step 5: Service Wrappers

**What:** Created one thin service wrapper per table (5 total) — each delegates to the generated SDK service with entity-specific defaults.

**Why:** The generated services are generic. The wrappers add: default sort order, active record filtering (`statecode eq 0`), and typed return values. Account and Contact wrappers also include `search()` methods that return `LookupOption[]` for the lookup combobox components.

**Important lesson:** The initial service wrappers included `select` parameters listing specific fields. This caused silent query failures because computed fields like `owneridname` and `primarycontactidname` are not valid OData `$select` columns. Removing `select` entirely fixed the issue — the SDK returns all columns by default.

**Key files:** `src/services/account-service.ts`, `contact-service.ts`, `action-item-service.ts`, `project-service.ts`, `idea-service.ts`

### Step 6: Custom Hooks

**What:** Created 3 generic React hooks: `useEntityList`, `useEntityRecord`, and `useEntityMutation`.

**Why:** Every list page needs the same pattern: loading state, error state, data array, refetch function. Every detail page needs a single record fetch. Every form needs mutation state (loading/error) for save and delete. These hooks eliminate duplicated `useState`/`useEffect`/`try-catch` patterns across 10+ page components. They accept the service function as a parameter, so they work with any entity.

**Key files:** `src/hooks/use-entity-list.ts`, `use-entity-record.ts`, `use-entity-mutation.ts`

### Step 7: Shared UI Components (10 components)

**What:** Built reusable Fluent UI v9 form controls and display components.

**Why:**
- **EntityDataTable** — config-driven table that accepts column definitions. Each list page passes different columns but uses the same table rendering logic.
- **OptionSetDropdown** — generic picklist that maps numeric option set values to labels. Reused for Task Type, Task Status, Priority, and Idea Category.
- **LookupField** — async search combobox for Account/Contact lookups. Debounces input, calls the service `search()` method, and returns a `LookupOption`.
- **TextField / TextareaField / DateField** — thin wrappers around Fluent Input/Textarea that add Label and consistent spacing. TextareaField adds a character counter (important for Description fields with 2000/5000 char limits).
- **OwnerField** — read-only display of the Dataverse record owner (`record.owneridname`). Shown in edit mode but not editable (ownership is managed by the platform).
- **ConfirmDialog** — delete confirmation with loading state.
- **LoadingSpinner / ErrorBanner** — consistent loading/error UX.

**Key files:** `src/components/shared/`

### Step 8: Layout and Navigation

**What:** Built the app shell: 240px left sidebar with icon navigation, header bar with action button, and content area via React Router `<Outlet />`.

**Why:** The sidebar provides persistent navigation to all 5 entity list views plus the home dashboard. Using `<Outlet />` for nested routing means the sidebar stays mounted while page content swaps — no flicker, no re-render of the nav. Active state highlighting uses `useLocation()` to detect the current route prefix.

**Key files:** `src/components/layout/app-layout.tsx`, `sidebar-nav.tsx`, `page-header.tsx`

### Step 9: Form Components (5 forms)

**What:** Created a form component per entity with Save/Cancel/Delete actions.

**Why:** Each entity has different fields, layouts, and validation:
- **Account** — single column: Name (required), Revenue, Employees, Primary Contact lookup
- **Contact** — single column: First/Last Name, Job Title, Email, Phone, Account lookup
- **Action Item** — 2-column grid: Name, Date, Task Type, Customer, Status, Priority, Description (5000 chars)
- **Project** — single column: Name, Account lookup, Description (2000 chars)
- **Idea** — single column: Name, Category, Description, Account + Contact lookups

All forms show Owner (read-only via `owneridname`) in edit mode. Save constructs the update payload. Delete uses the confirm dialog. Forms use `useEntityMutation` for async state management.

**Key files:** `src/components/forms/`

### Step 10: Pages and Routing

**What:** Created 11 page components (home + 5 list pages + 5 detail pages) and wired them into a `HashRouter`.

**Why:**
- **HashRouter** (not BrowserRouter) — Power Apps hosted mode doesn't control the server, so `#/accounts` ensures client-side routing works without server-side URL rewriting.
- **List pages** use `useEntityList` + `EntityDataTable` with entity-specific column configs.
- **Detail pages** use `useParams()` for the `:id` route param. When `id === "new"`, it renders an empty form for creation. Otherwise, it fetches the record with `useEntityRecord` and passes it to the form for editing.
- **Home page** shows 5 cards linking to each entity's list view.

**Key files:** `src/App.tsx`, `src/pages/`

---

## Data Flow

### Read (List View)
```
User navigates to #/accounts
  → AccountListPage renders
    → useEntityList(accountService.list)
      → accountService.list()
        → AccountsService.getAll({ orderBy: ["name asc"] })
          → SDK getClient().getAll() — handles auth + environment routing
            → Dataverse Web API returns OData JSON
              → EntityDataTable renders rows
```

### Write (Create/Update)
```
User clicks Save on form
  → form.handleSubmit()
    → useEntityMutation.execute()
      → accountService.create(payload) or .update(id, payload)
        → AccountsService.create(data) or AccountsService.update(id, data)
          → SDK getClient().create/update() — handles auth + OData formatting
            → navigate back to list page
```

### Delete
```
User clicks Delete → ConfirmDialog opens → User confirms
  → useEntityMutation.execute()
    → accountService.remove(id)
      → AccountsService.delete(id)
        → SDK getClient().delete()
          → navigate back to list page
```

---

## Migration Notes: Raw fetch() → @microsoft/power-apps SDK

This section documents the critical changes required to get the app working in the hosted Power Apps environment.

### Problem
The initial implementation used a custom `dataverseClient` that made raw `fetch()` calls to `/api/data/v9.2`. This worked perfectly during local development because `pac code run` proxies these requests to the actual Dataverse environment. However, when deployed via `pac code push`, the app runs on `apps.powerapps.com` — the relative `/api/data/v9.2` URL resolved to a non-existent endpoint, causing "Failed to fetch" errors on every view.

### Solution
Replaced the entire data access layer with the official `@microsoft/power-apps` SDK:

1. **Installed `@microsoft/power-apps`** (v1.0.4)
2. **Registered tables** via `pac code add-data-source -a dataverse -t <tableName>` (worked for `account` and `contact`; failed for custom `tdvsp_*` tables)
3. **Manually created generated files** for the 3 custom tables that `pac code add-data-source` couldn't handle, following the same SDK pattern
4. **Rewired all 5 service wrappers** to delegate to the generated service classes instead of the raw fetch client
5. **Deleted `src/dataverse-client.ts`** — no longer needed
6. **Updated entity types** to re-export from generated models instead of hand-written interfaces
7. **Removed `$select` constraints** that included computed fields (`owneridname`, `primarycontactidname`) which caused silent query failures
8. **Updated form components** to use SDK field names (`owneridname` instead of OData annotation format like `_ownerid_value@OData.Community.Display.V1.FormattedValue`)

### PAC CLI Issues
- PAC CLI v1.49.3 had a broken `@azure/msal-node-extensions` dependency — upgraded to v2.2.1 via `dotnet tool update --global Microsoft.PowerApps.CLI.Tool`
- `pac code add-data-source` fails for custom tables with "Failed to get entity definition" — manual file creation is the workaround

---

## Dataverse Entity Map

| App Entity | Dataverse Entity Set | Primary Key | Schema Prefix |
|---|---|---|---|
| Account | `accounts` | `accountid` | (system) |
| Contact | `contacts` | `contactid` | (system) |
| Action Item | `tdvsp_actionitems` | `tdvsp_actionitemid` | `tdvsp` |
| Project | `tdvsp_projects` | `tdvsp_projectid` | `tdvsp` |
| Idea | `tdvsp_ideas` | `tdvsp_ideaid` | `tdvsp` |

## Option Sets

| Option Set | Used By | Values |
|---|---|---|
| Task Type | Action Item | Personal (468510000), Work (468510001) |
| Task Status | Action Item | Recognized/Pondering, In Progress, Pending Communication, On Hold, Wrapping Up, Complete |
| Task Priority | Action Item | Eh..., Low..., High..., Top priority... |
| Idea Category | Idea | Copilot Studio, Canvas Apps, Model-Driven Apps, Power Automate, Power Pages, Azure, AI General, App General, Other |

## Lookup Relationships

| Source Entity | Field | Target Entity | OData Bind Path |
|---|---|---|---|
| Account | primarycontactid | Contact | `/contacts(guid)` |
| Contact | parentcustomerid | Account | `/accounts(guid)` |
| Action Item | tdvsp_customer | Account | `/accounts(guid)` |
| Project | tdvsp_account | Account | `/accounts(guid)` |
| Idea | tdvsp_account | Account | `/accounts(guid)` |
| Idea | tdvsp_contact | Contact | `/contacts(guid)` |
