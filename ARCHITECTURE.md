# Architecture

## Overview

OG Central is a single-page React application deployed as a Power Apps Code App. The app runs inside the Power Apps managed shell, which provides authentication (Microsoft Entra), connector access, and Dataverse integration.

## High-Level Flow

```
Browser → Power Apps Shell → OG Central (React SPA)
                                  ↓
                          @microsoft/power-apps SDK
                                  ↓
                          Dataverse (OData API)
```

## Project Structure

```
src/
├── main.tsx                      # Entry — calls PowerProvider.initialize()
├── PowerProvider.tsx              # Platform bridge (auth + connector proxy)
├── App.tsx                       # FluentProvider + HashRouter + route table
├── generated/
│   ├── models/                   # Typed Dataverse entity interfaces
│   │   ├── AccountsModel.ts
│   │   ├── ContactsModel.ts
│   │   ├── ActionItemsModel.ts
│   │   ├── ProjectsModel.ts
│   │   └── IdeasModel.ts
│   └── services/                 # SDK service classes (getClient pattern)
├── services/                     # Thin wrappers over generated services
├── types/
│   ├── entities.ts               # Re-exported entity types + LookupOption
│   └── option-sets.ts            # Option set values and labels
├── hooks/
│   ├── use-entity-list.ts        # Fetch + cache list data
│   ├── use-entity-record.ts      # Fetch single record by ID
│   └── use-entity-mutation.ts    # Save/delete with loading + error state
├── components/
│   ├── layout/
│   │   ├── app-layout.tsx        # Shell: sidebar + Outlet
│   │   ├── sidebar-nav.tsx       # Navigation links
│   │   └── page-header.tsx       # Title bar with back/action buttons
│   ├── shared/
│   │   ├── entity-data-table.tsx # Reusable data grid
│   │   ├── option-set-dropdown.tsx
│   │   ├── lookup-field.tsx      # Typeahead search for related records
│   │   ├── owner-field.tsx       # Read-only owner display
│   │   ├── text-field.tsx
│   │   ├── textarea-field.tsx
│   │   ├── date-field.tsx
│   │   ├── confirm-dialog.tsx
│   │   ├── error-banner.tsx
│   │   └── loading-spinner.tsx
│   └── forms/                    # One form component per entity
│       ├── account-form.tsx
│       ├── contact-form.tsx
│       ├── action-item-form.tsx
│       ├── project-form.tsx
│       └── idea-form.tsx
└── pages/                        # Route-level components
    ├── home-page.tsx             # Dashboard with entity cards
    ├── account-list-page.tsx
    ├── account-detail-page.tsx
    ├── contact-list-page.tsx
    ├── contact-detail-page.tsx
    ├── action-item-list-page.tsx
    ├── action-item-detail-page.tsx
    ├── project-list-page.tsx
    ├── project-detail-page.tsx
    ├── idea-list-page.tsx
    └── idea-detail-page.tsx
```

## Component Hierarchy

```
FluentProvider (webLightTheme)
└── HashRouter
    └── AppLayout
        ├── SidebarNav
        └── <Outlet>
            ├── HomePage                    (route: /)
            ├── AccountListPage             (route: /accounts)
            │   └── EntityDataTable
            ├── AccountDetailPage           (route: /accounts/:id)
            │   ├── PageHeader
            │   └── AccountForm
            └── ... (same pattern for each entity)
```

## Data Flow

### Reading Data

```
Page component
  → useEntityList / useEntityRecord hook
    → entity service (thin wrapper)
      → generated SDK service (getClient)
        → Dataverse OData API
```

### Writing Data

```
Form onSubmit
  → useEntityMutation hook
    → entity service .create / .update / .remove
      → generated SDK service
        → Dataverse OData API
  → navigate back to list on success
```

## Entity Relationships

```
Account ←── Contact        (many contacts per account)
Account ←── ActionItem     (action items linked to a customer account)
Account ←── Project        (projects linked to an account)
Account ←── Idea           (ideas linked to an account)
Contact ←── Idea           (ideas linked to a contact)
```

Relationships use OData bind syntax for create/update (e.g., `tdvsp_Customer@odata.bind`).

## Option Sets

| Field | Entity | Values |
|---|---|---|
| Task Type | Action Item | Personal (468510000), Work (468510001), Learning (468510002) |
| Task Status | Action Item | Recognized/Pondering, In Progress, Pending Communication, On Hold, Wrapping Up, Complete |
| Priority | Action Item | Top priority, High, Low, Eh |
| Category | Idea | Copilot Studio, Canvas Apps, Model-Driven Apps, Power Automate, Power Pages, Azure, AI General, App General, Other |

## Key Design Decisions

1. **HashRouter** — Power Apps Code Apps require hash-based routing since the shell controls the base URL.
2. **SDK over fetch** — Raw `fetch()` to `/api/data/v9.2` only works locally via the PAC proxy. The `@microsoft/power-apps` SDK works in both local and hosted environments.
3. **Fluent UI v9** — Shared at runtime with the Power Apps shell, reducing bundle size and ensuring visual consistency.
4. **Port 3000** — Required by the PAC code server for local development.
5. **No $select computed fields** — OData annotation fields (e.g., `owneridname`) cause silent query failures. The app omits `$select` or uses only real columns.
