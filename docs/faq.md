# OG Central — FAQ

## Setup & Development

### How do I run the app locally?

```bash
npm run dev
```

This starts both Vite (dev server) and `pac code run` (Dataverse API proxy) concurrently. The app will be available at `http://localhost:3000`.

### I get auth errors when running locally

Re-authenticate with the PAC CLI:

```bash
pac auth create
```

Select the correct Power Platform environment when prompted. Verify with `pac auth list`.

### The app shows "fetching your app" and never loads

This usually means `PowerProvider.initialize()` didn't run or the build has errors. Check:
1. `npm run build` completes without errors
2. `src/main.tsx` calls `PowerProvider.initialize()` before rendering
3. `pac code run` is running (check the dev script)

### How do I add a new Dataverse table?

1. Add the data source: `pac code add-data-source --table <tableName>`
2. Create a TypeScript interface in `src/types/entities.ts`
3. Create a service in `src/services/`
4. Create form, list page, and detail page components
5. Add routes to `src/App.tsx`
6. Add a nav item in `src/components/layout/sidebar-nav.tsx`

## Deployment

### How do I deploy to Power Platform?

```bash
npm run build       # TypeScript compile + Vite production build
pac code push       # Uploads dist/ to Power Platform
```

After push, the app URL is returned. The app is visible in make.powerapps.com.

### Does each `pac code push` create a new app?

No. It updates the existing app (identified by `power.config.json`'s `appId`, which is set after the first push).

### Can I use this on mobile?

No. Power Apps Code Apps are not supported in the Power Apps mobile app or Power Apps for Windows. Desktop browser only.

## Architecture

### Why HashRouter instead of BrowserRouter?

Power Apps hosted mode doesn't control the web server, so there's no way to configure server-side URL rewriting. `HashRouter` uses the URL fragment (`#/accounts`) which is handled entirely client-side.

### Why are services separate from the Dataverse client?

The `dataverseClient` is a generic OData HTTP wrapper. Services add entity-specific concerns: which fields to `$select`, default sort order, active record filtering, and typed return values. This separation means adding a new entity doesn't require touching the HTTP layer.

### Why Fluent UI v9?

Fluent UI v9 is the design system used by Power Platform and Microsoft 365. Using it ensures the app looks native within the Power Apps shell. The runtime also shares Fluent UI with the host, reducing bundle size.

### What's the `dv-solution/` folder?

It contains an exported Dataverse solution with the schema definitions (entities, fields, option sets, forms, views). It's a reference for the entity schema — not used at runtime.

## Data

### What Dataverse tables does this app use?

| Table | Type | Description |
|---|---|---|
| Account | System | Companies and organizations |
| Contact | System | People linked to accounts |
| Action Item | Custom (`tdvsp_ActionItem`) | Tasks and to-dos |
| Project | Custom (`tdvsp_Project`) | Work projects |
| Idea | Custom (`tdvsp_Idea`) | Innovation concepts |

### Do users need a special license?

Yes. End users need a **Power Apps Premium license** to use Code Apps.
