# FAQ

## General

### What is OG Central?
A Power Apps Code App — a full React/TypeScript SPA that runs inside the Power Apps managed shell, with Dataverse as its data store.

### What's a Power Apps Code App?
A code-first alternative to canvas and model-driven apps. You write React (or any SPA framework), deploy via PAC CLI, and get platform benefits like Entra auth, DLP, connectors, and sharing — without the low-code constraints.

### What entities does the app manage?
Accounts, Contacts, Action Items, Projects, and Ideas.

### Do end users need a license?
Yes — Power Apps Premium license is required.

## Development

### How do I run locally?
```bash
npm install
pac auth create    # first time only
npm run dev        # Vite + PAC code server
```
Open the URL printed by `pac code run` — it loads the app inside the Power Apps shell with live Dataverse data.

### Why port 3000?
The PAC code server proxies requests to `localhost:3000`. This is a platform requirement.

### Can I use raw `fetch()` to call Dataverse?
No. Raw fetch to `/api/data/v9.2` works locally via the PAC proxy but breaks in hosted Power Apps (resolves to `apps.powerapps.com`). Always use the `@microsoft/power-apps` SDK `getClient()` pattern.

### How do I add a new Dataverse table?
1. `pac code add-data-source -a dataverse -t <logicalName>` (may fail for custom tables)
2. If it fails, manually add entries to `power.config.json` and `.power/schemas/appschemas/dataSourcesInfo.ts`
3. Create model, service, and type files following existing patterns

### How do I deploy?
```bash
npm run build
pac code push
```

## Troubleshooting

### The app shows "fetching your app" and never loads
Check that `npm run build` succeeded and that `PowerProvider.initialize()` is called in `main.tsx`.

### No records show up in list views
You likely have an invalid `$select` field. Computed fields like `owneridname` cause silent failures. Remove `$select` or use only real Dataverse columns.

### `pac code add-data-source` fails
Common for custom tables. Add entries manually to `power.config.json` and `dataSourcesInfo.ts`.

### `pac code push` says "does not allow this operation"
Code Apps feature isn't enabled on the environment. Enable it in the Power Platform Admin Center under Settings > Product > Features.

## Option Sets

### What are the Action Item task types?
Personal, Work, and Learning.

### What are the Action Item statuses?
Recognized/Pondering, In Progress, Pending Communication, On Hold, Wrapping Up, Complete.

### What are the priority levels?
Top priority, High, Low, and Eh.

### What are the Idea categories?
Copilot Studio, Canvas Apps, Model-Driven Apps, Power Automate, Power Pages, Azure, AI General, App General, Other.
