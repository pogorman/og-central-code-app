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
│  │  │                  Service Layer                             │   │  │
│  │  │  accountService │ contactService │ actionItemService       │   │  │
│  │  │  projectService │ ideaService                              │   │  │
│  │  └────────────────────────────┬───────────────────────────────┘   │  │
│  │                               │                                   │  │
│  │  ┌────────────────────────────┴───────────────────────────────┐   │  │
│  │  │               dataverseClient (OData v4)                   │   │  │
│  │  │   list() │ get() │ create() │ update() │ remove()          │   │  │
│  │  └────────────────────────────┬───────────────────────────────┘   │  │
│  │                               │                                   │  │
│  └───────────────────────────────┼───────────────────────────────────┘  │
│                                  │  fetch() via /api/data/v9.2         │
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
| **Routing** | react-router-dom v7 (HashRouter) | Client-side navigation that works in both local dev and hosted Power Apps |
| **Platform** | Power Apps Code App | Hosting, auth, governance |
| **Data** | Dataverse Web API (OData v4.0) | CRUD for all entity tables |
| **CLI** | PAC CLI | Local dev server, deployment |

---

## Project Structure

```
og-central-code-app/
├── docs/
│   ├── architecture.md          # This file
│   ├── user-guide.md            # End-user documentation
│   └── faq.md                   # Common questions
├── dv-solution/                 # Exported Dataverse solution (schema reference)
├── src/
│   ├── main.tsx                 # Entry point — calls PowerProvider.initialize()
│   ├── PowerProvider.tsx        # SDK bootstrap (DO NOT restructure)
│   ├── App.tsx                  # Root component — FluentProvider + HashRouter
│   ├── dataverse-client.ts      # Generic OData v4 HTTP client
│   ├── types/
│   │   ├── entities.ts          # TypeScript interfaces for all 5 tables
│   │   └── option-sets.ts       # Option set const objects + label maps
│   ├── services/
│   │   ├── account-service.ts   # Account CRUD operations
│   │   ├── contact-service.ts   # Contact CRUD operations
│   │   ├── action-item-service.ts
│   │   ├── project-service.ts
│   │   └── idea-service.ts
│   ├── hooks/
│   │   ├── use-entity-list.ts   # Generic list fetching hook
│   │   ├── use-entity-record.ts # Single record fetch hook
│   │   └── use-entity-mutation.ts # Create/update/delete hook
│   ├── components/
│   │   ├── layout/
│   │   │   ├── app-layout.tsx   # Shell: sidebar + content area
│   │   │   ├── sidebar-nav.tsx  # Left navigation rail
│   │   │   └── page-header.tsx  # Title bar with optional action button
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
├── power.config.json            # Code App metadata (DO NOT delete)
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

**Key files:** `power.config.json`, `package.json`, `vite.config.ts`

### Step 2: PowerProvider (SDK Bootstrap)

**What:** Created `PowerProvider.tsx` with an `initialize()` function called before the app renders.

**Why:** The Power Apps managed shell injects an SDK bridge that handles authentication and connector access. The app must call `initialize()` before rendering to ensure the SDK is ready. In local dev, `pac code run` provides a proxy that handles auth transparently. Skipping this step causes the "fetching your app" loading screen to hang indefinitely.

**Key files:** `src/PowerProvider.tsx`, `src/main.tsx`

### Step 3: Dataverse Client (OData HTTP Layer)

**What:** Created a generic `dataverseClient` that wraps `fetch()` calls to the Dataverse Web API at `/api/data/v9.2`.

**Why:** All 5 entity services share the same OData v4 pattern: `$select`, `$filter`, `$orderby`, `$expand`, and `$count`. Rather than duplicating HTTP boilerplate in every service, this client provides typed `list()`, `get()`, `create()`, `update()`, and `remove()` methods. It sets the required OData headers (version, annotation preferences) and handles error parsing.

**Key files:** `src/dataverse-client.ts`

### Step 4: TypeScript Types

**What:** Defined TypeScript interfaces for all 5 Dataverse entities, their create/update payloads, and all 4 option sets.

**Why:** The Dataverse Web API returns JSON with specific conventions: lookup field values use `_fieldname_value` prefix, formatted values use OData annotations, and lookup bindings use `@odata.bind` syntax. Strongly typing these prevents runtime errors when accessing nested annotation properties or constructing payloads with lookup bindings. The option set constants map numeric values (e.g., `468510000`) to human-readable labels.

**Key files:** `src/types/entities.ts`, `src/types/option-sets.ts`

### Step 5: Service Layer

**What:** Created one service per table (5 total) — each exposes `list()`, `get()`, `create()`, `update()`, `remove()` and (for Account/Contact) `search()`.

**Why:** Services encapsulate the entity-specific OData configuration: entity set name, `$select` fields, default sort order, and active record filtering (`statecode eq 0`). This keeps components free from API details. The `search()` methods on Account and Contact services support the lookup field comboboxes — they return `LookupOption[]` for type-ahead search.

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
- **OwnerField** — read-only display of the Dataverse record owner. Shown in edit mode but not editable (ownership is managed by the platform).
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

All forms show Owner (read-only) in edit mode. Save constructs the OData payload with `@odata.bind` syntax for lookups. Delete uses the confirm dialog. Forms use `useEntityMutation` for async state management.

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
User navigates to /accounts
  → AccountListPage renders
    → useEntityList(accountService.list)
      → accountService.list()
        → dataverseClient.list("accounts", { select, orderby })
          → fetch("/api/data/v9.2/accounts?$select=...&$orderby=name asc")
            → Dataverse Web API returns OData JSON
              → EntityDataTable renders rows
```

### Write (Create/Update)
```
User clicks Save on form
  → form.handleSubmit()
    → useEntityMutation.execute()
      → accountService.create(payload) or .update(id, payload)
        → dataverseClient.create/update("accounts", ...)
          → fetch POST/PATCH to /api/data/v9.2/accounts
            → navigate back to list page
```

### Delete
```
User clicks Delete → ConfirmDialog opens → User confirms
  → useEntityMutation.execute()
    → accountService.remove(id)
      → dataverseClient.remove("accounts", id)
        → fetch DELETE /api/data/v9.2/accounts(guid)
          → navigate back to list page
```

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
