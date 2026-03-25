# How I Was Built

An ELI5 explanation of how OG Central was built, from scaffolding to production.

## Step 1: Scaffold the Code App

The project started with `pac code init` to create the Power Apps Code App shell, then a standard Vite + React + TypeScript setup:

```bash
pac code init --displayname "OG Central"
npm create vite@latest . -- --template react-ts
npm install
```

Key config: Vite must run on port 3000 and use `base: "./"` for the Power Apps shell to load the SPA correctly.

## Step 2: Register Dataverse Tables

Each entity was registered with the PAC CLI (or manually for custom tables):

```bash
pac code add-data-source -a dataverse -t accounts
pac code add-data-source -a dataverse -t contacts
# Custom tables added manually to power.config.json + dataSourcesInfo.ts
```

This created the typed model interfaces and SDK service classes under `src/generated/`.

## Step 3: Build the Data Layer

For each entity:
1. **Generated model** — TypeScript interface matching the Dataverse table schema
2. **Generated service** — SDK service using `getClient()` for CRUD operations
3. **Thin service wrapper** — Simplified API for components (list, get, create, update, remove, search)
4. **Custom hooks** — `useEntityList`, `useEntityRecord`, `useEntityMutation` for React state management

## Step 4: Build Shared Components

Reusable UI components built with Fluent UI v9:
- `EntityDataTable` — Generic data grid for list pages
- `OptionSetDropdown` — Dropdown that renders Dataverse option set values
- `LookupField` — Typeahead search field for related records
- `TextField`, `TextareaField`, `DateField` — Form input wrappers
- `OwnerField` — Read-only display of the record owner
- `ConfirmDialog`, `ErrorBanner`, `LoadingSpinner` — UX utilities

## Step 5: Build Pages and Forms

Each entity follows the same pattern:
- **List page** — Uses `useEntityList` + `EntityDataTable`, with a "New" button
- **Detail page** — Uses `useEntityRecord` + the entity's form component
- **Form** — Two-column layout with all fields, Save/Cancel/Delete buttons

## Step 6: Layout and Routing

- `AppLayout` wraps a `SidebarNav` + React Router `<Outlet>`
- `HashRouter` is required because Power Apps controls the base URL
- Routes defined in `App.tsx` map paths to list and detail pages

## Step 7: Option Sets

Dataverse option sets (dropdowns) defined as TypeScript constants with matching label maps in `src/types/option-sets.ts`. The `OptionSetDropdown` component consumes these directly.

Current option sets:
- Task Type: Personal, Work, Learning
- Task Status: 6 statuses from "Recognized/Pondering" to "Complete"
- Priority: Top priority, High, Low, Eh
- Idea Category: 9 Power Platform domain categories

## Step 8: Deploy

```bash
npm run build      # TypeScript compile + Vite production build
pac code push      # Upload to Power Platform
```

Each `pac code push` updates the existing app in the target environment.
