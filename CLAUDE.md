# Power Apps Code App — Claude Code Instructions

## What This Project Is
This is a **Power Apps Code App** — a React + TypeScript + Vite web application deployed to and hosted by Microsoft Power Platform. It is NOT a canvas app or a vibe-coded app. It is a code-first app that runs inside the Power Apps managed shell, giving it access to:
- Dataverse tables and APIs
- 1,500+ Power Platform connectors
- Microsoft Entra authentication (handled by the platform)
- Org governance: DLP, conditional access, sharing limits

## Tech Stack
- **Framework**: React 19 with TypeScript
- **Bundler**: Vite 7 (must run on port 3000)
- **Data SDK**: `@microsoft/power-apps` — provides `getClient()` for typed Dataverse access
- **CLI**: PAC CLI (`pac`) for local dev server, data source registration, and deployment
- **Styling**: Fluent UI React v9 (`@fluentui/react-components`)
- **Routing**: react-router-dom v7 (HashRouter)

## Project Structure
```
/
├── .power/
│   └── schemas/appschemas/
│       └── dataSourcesInfo.ts   # SDK schema — table→primaryKey mapping
├── src/
│   ├── main.tsx                 # Entry point — calls PowerProvider.initialize()
│   ├── PowerProvider.tsx        # Platform bridge — DO NOT remove or restructure
│   ├── App.tsx                  # Root: FluentProvider + HashRouter + routes
│   ├── generated/
│   │   ├── models/              # Typed Dataverse entity interfaces
│   │   │   ├── AccountsModel.ts
│   │   │   ├── ContactsModel.ts
│   │   │   ├── ActionItemsModel.ts
│   │   │   ├── ProjectsModel.ts
│   │   │   └── IdeasModel.ts
│   │   └── services/            # SDK service classes (getClient pattern)
│   │       ├── AccountsService.ts
│   │       ├── ContactsService.ts
│   │       ├── ActionItemsService.ts
│   │       ├── ProjectsService.ts
│   │       └── IdeasService.ts
│   ├── services/                # Thin wrappers over generated services
│   ├── types/                   # Option sets, re-exported entity types
│   ├── hooks/                   # useEntityList, useEntityRecord, useEntityMutation
│   ├── components/
│   │   ├── layout/              # AppLayout, SidebarNav, PageHeader
│   │   ├── shared/              # EntityDataTable, LookupField, etc.
│   │   └── forms/               # One form per entity
│   └── pages/                   # List + detail pages for each entity
├── power.config.json            # Code App metadata + databaseReferences — DO NOT delete
├── vite.config.ts               # Must keep port: 3000 and base: "./"
├── package.json                 # "dev" script runs vite + pac code run concurrently
└── tsconfig.json
```

## Critical Files — Handle With Care

### `PowerProvider.tsx`
This file bootstraps authentication and connector access. The `initialize()` function MUST be called before the app renders anything. Do not restructure this file without understanding the SDK contract. The typical pattern:

```tsx
// In main.tsx
import { PowerProvider } from './PowerProvider';

PowerProvider.initialize().then(() => {
  createRoot(document.getElementById("root")!).render(
    <StrictMode><App /></StrictMode>
  );
});
```

### `power.config.json`
Defines connector references, app metadata, and `databaseReferences` for registered Dataverse tables. When adding a new table, use `pac code add-data-source` (see below).

### `.power/schemas/appschemas/dataSourcesInfo.ts`
SDK-managed schema file that maps table logical names to their primary key fields. The `@microsoft/power-apps` SDK uses this at runtime to build OData queries. When `pac code add-data-source` works, it updates this file automatically. For custom tables where the command fails, add entries manually:

```ts
export const dataSourcesInfo = {
  accounts: { primaryKey: "accountid" },
  contacts: { primaryKey: "contactid" },
  tdvsp_actionitems: { primaryKey: "tdvsp_actionitemid" },
  // ...
};
```

### `vite.config.ts`
Must always include:
```ts
export default defineConfig({
  base: "./",
  server: {
    host: "::",
    port: 3000,
  },
  plugins: [react()],
})
```

### `package.json` dev script
Must run both Vite and the PAC code server concurrently:
```json
"scripts": {
  "dev": "concurrently \"vite\" \"pac code run\"",
  "build": "tsc -b && vite build",
  "preview": "vite preview"
}
```

## Calling Dataverse

### Data Access Pattern (via @microsoft/power-apps SDK)
**Do NOT use raw `fetch()` to `/api/data/v9.2`** — this only works locally via the PAC proxy. In hosted Power Apps, the relative URL resolves to `apps.powerapps.com` which has no Dataverse API.

Instead, use the SDK `getClient()` pattern:

```ts
import { getClient } from '@microsoft/power-apps/data';
import { dataSourcesInfo } from '../../../.power/schemas/appschemas/dataSourcesInfo';

const client = getClient(dataSourcesInfo);

// List with filter/sort
const result = await client.getAll({
  tableName: 'accounts',
  filter: 'statecode eq 0',
  orderBy: ['name asc'],
});

// Get single record
const record = await client.get({ tableName: 'accounts', id: '...' });

// Create/update/delete
await client.create({ tableName: 'accounts', data: { name: 'Test' } });
await client.update({ tableName: 'accounts', id: '...', data: { ... } });
await client.delete({ tableName: 'accounts', id: '...' });
```

### Adding a New Dataverse Table
1. Register the table: `pac code add-data-source -a dataverse -t <logicalName>`
   - This updates `power.config.json` and `.power/schemas/appschemas/dataSourcesInfo.ts`
   - If it fails for custom tables (common), add entries manually to both files
2. Create a generated model file in `src/generated/models/`
3. Create a generated service file in `src/generated/services/` using the `getClient` pattern
4. Create a thin service wrapper in `src/services/`
5. Add the entity type to `src/types/entities.ts`

### Important: OData $select Restrictions
Do NOT include computed/annotation fields (like `owneridname`, `primarycontactidname`) in `$select` parameters. These are not real columns and will cause queries to fail silently. Omit `select` entirely or only include actual table columns.

### Other Connectors (e.g., Graph, SharePoint)
Connectors are called via the SDK's connector proxy. Pattern:
```tsx
import { PowerProvider } from '../PowerProvider';

const result = await PowerProvider.invokeConnector({
  connector: 'shared_sharepointonline',
  operation: 'GetFileContent',
  parameters: { ... }
});
```
Always handle connector calls with try/catch — connector auth can fail if the user hasn't consented.

## Development Commands

| Command | What It Does |
|---|---|
| `pac auth create` | Authenticate to Power Platform environment |
| `pac auth list` | See current auth profiles |
| `pac env select --environment <id>` | Switch target environment |
| `npm run dev` | Start local dev server (Vite + PAC code server on port 3000) |
| `npm run build` | Build for production |
| `pac code push` | Deploy/update app to Power Platform — returns app URL |
| `pac code init --displayname "Name"` | Initialize a new code app (creates power.config.json only) |
| `pac code add-data-source -a dataverse -t <table>` | Register a Dataverse table |

## Environment Setup (One-Time)
1. Install PAC CLI: `dotnet tool install --global Microsoft.PowerApps.CLI.Tool` (v2.2+ recommended)
2. Enable Code Apps in your environment: Power Platform Admin Center → Environments → [your env] → Settings → Product → Features → Enable Code Apps (may take a few minutes to propagate)
3. Authenticate: `pac auth create` (browser login prompt)
4. Verify: `pac env list` — should show your environment

## Deployment
```bash
npm run build       # TypeScript compile + Vite production build
pac code push       # Uploads dist/ to Power Platform, returns play URL
```
After `pac code push`:
- App is visible in Power Apps maker portal (make.powerapps.com)
- Share via maker portal (respects org sharing limits)
- Each `pac code push` updates the existing app (does not create a new one)

### Multi-Environment Deployment
To deploy to a different environment:
1. `pac env select --environment <environmentId>`
2. Clear `appId` in `power.config.json` (or it will try to update the app in the old environment)
3. Update `environmentId` in `power.config.json`
4. `npm run build && pac code push`

## Known Limitations
- Must run on **port 3000** locally
- NOT supported in Power Apps mobile app or Power Apps for Windows
- No SharePoint Forms integration
- No Power BI data integration (can be embedded in Power BI via Power Apps Visual)
- End users need **Power Apps Premium license**
- No Power Platform Git integration (manage source control yourself via standard Git)
- Does NOT support Content Security Policy (CSP) yet
- `pac code add-data-source` may fail for custom tables — manual file creation works as a fallback

## Error Troubleshooting
| Symptom | Fix |
|---|---|
| Stuck on "fetching your app" loading screen | Verify `npm run build` completed without errors; check `PowerProvider.tsx` for issues |
| "App timed out" error | Same as above — also check that `initialize()` is being called |
| "Failed to fetch" on every view | You are probably using raw `fetch()` instead of the `@microsoft/power-apps` SDK. Switch to `getClient()` pattern |
| No records showing in list views | Check for invalid `$select` fields (computed fields like `owneridname` cause silent failures). Remove `select` or use only real columns |
| Connector not working locally | Make sure `pac code run` is running alongside Vite (check `dev` script) |
| Auth errors | Re-run `pac auth create` and select the correct environment |
| `pac code push` says "does not allow this operation" | Code Apps feature not enabled on the target environment. Enable it in Admin Center and wait a few minutes |
| `pac code add-data-source` fails with "Failed to get entity definition" | Common for custom tables. Manually add entries to `power.config.json` and `dataSourcesInfo.ts` |
| PAC CLI `Cannot find module '@azure/msal-node-extensions'` | Update PAC CLI to v2.2+ |

## Code Style Guidelines
- Use **Fluent UI React v9** (`@fluentui/react-components`) for all UI components — keeps the app consistent with Power Platform aesthetics and avoids re-shipping React/Fluent (they're shared at runtime)
- Use **TypeScript strictly** — avoid `any` types, especially in connector call responses
- Keep connector calls in dedicated service files under `src/services/`, not inline in components
- Handle loading and error states for all async connector/Dataverse calls
- Do not store sensitive data (tokens, secrets) in component state — the SDK handles auth transparently

## Reference Links
- Docs: https://aka.ms/paCodeApps
- GitHub samples: https://github.com/microsoft/PowerAppsCodeApps
- Quickstart: https://learn.microsoft.com/en-us/power-apps/developer/code-apps/quickstart
- PAC CLI reference: https://learn.microsoft.com/en-us/power-platform/developer/cli/reference/code
- Office Hours / feedback: https://github.com/microsoft/PowerAppsCodeApps/discussions
