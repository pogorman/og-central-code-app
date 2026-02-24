# Power Apps Code App — Claude Code Instructions

## What This Project Is
This is a **Power Apps Code App** — a React + TypeScript + Vite web application deployed to and hosted by Microsoft Power Platform. It is NOT a canvas app or a vibe-coded app. It is a code-first app that runs inside the Power Apps managed shell, giving it access to:
- Dataverse tables and APIs
- 1,500+ Power Platform connectors
- Microsoft Entra authentication (handled by the platform)
- Org governance: DLP, conditional access, sharing limits

## Tech Stack
- **Framework**: React 18+ with TypeScript
- **Bundler**: Vite (must run on port 3000)
- **Platform SDK**: `@pa-client/power-code-sdk` (Power Apps connector/auth bridge)
- **CLI**: PAC CLI (`pac`) for local dev server and deployment
- **Styling**: Fluent UI React v9 (preferred for consistency with Power Platform)

## Project Structure
```
/
├── src/
│   ├── main.tsx              # App entry point — must call PowerProvider.initialize()
│   ├── PowerProvider.tsx     # Platform bridge — DO NOT remove or restructure
│   ├── App.tsx               # Root component
│   └── components/           # Feature components
├── power.config.json         # Code App metadata + connector references — DO NOT delete
├── vite.config.ts            # Must keep port: 3000 and base: "./"
├── package.json              # "dev" script must run vite + pac code run concurrently
└── tsconfig.json
```

## Critical Files — Handle With Care

### `PowerProvider.tsx`
This file bootstraps authentication and connector access. The `initialize()` function MUST be called before the app renders anything. Do not restructure this file without understanding the SDK contract. The typical pattern:

```tsx
// In main.tsx or App.tsx
import { PowerProvider } from './PowerProvider';

PowerProvider.initialize().then(() => {
  ReactDOM.createRoot(document.getElementById('root')!).render(
    <React.StrictMode>
      <App />
    </React.StrictMode>
  );
});
```

### `power.config.json`
Defines connector references and app metadata. When adding a new connector:
1. Add the connector reference to `power.config.json`
2. Run `pac code run` to pick up the new connector locally
3. Users will see a consent dialog when they first use a new connector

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

## Calling Connectors and Dataverse

### Dataverse (via generated services)
Use the PAC CLI to generate typed Dataverse service clients:
```bash
pac code gen dataverse --table <tableName>
```
This generates typed service files in `src/services/`. Import and use them directly in components.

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
| `npm run dev` | Start local dev server (Vite + PAC code server on port 3000) |
| `npm run build` | Build for production |
| `pac code push` | Deploy/update app to Power Platform — returns app URL |
| `pac code init --displayname "Name"` | Initialize a new code app in current directory |

## Environment Setup (One-Time)
1. Install PAC CLI: `npm install -g pac` (or via Power Platform Tools VS Code extension)
2. Enable Code Apps in your environment: Power Platform Admin Center → Environments → [your env] → Settings → Product → Features → Enable Code Apps
3. Authenticate: `pac auth create` (browser login prompt)
4. Verify: `pac env list` — should show your environment

## Deployment
```bash
npm run build       # TypeScript compile + Vite production build
pac code push       # Uploads to Power Platform, returns play URL
```
After `pac code push`:
- App is visible in Power Apps maker portal (make.powerapps.com)
- Share via maker portal (respects org sharing limits)
- Each `pac code push` updates the existing app (does not create a new one)

## Known Limitations
- Must run on **port 3000** locally
- NOT supported in Power Apps mobile app or Power Apps for Windows
- No SharePoint Forms integration
- No Power BI data integration (can be embedded in Power BI via Power Apps Visual)
- End users need **Power Apps Premium license**
- No Power Platform Git integration (manage source control yourself via standard Git)
- Does NOT support Content Security Policy (CSP) yet

## Error Troubleshooting
| Symptom | Fix |
|---|---|
| Stuck on "fetching your app" loading screen | Verify `npm run build` completed without errors; check `PowerProvider.tsx` for issues |
| "App timed out" error | Same as above — also check that `initialize()` is being called |
| Connector not working locally | Make sure `pac code run` is running alongside Vite (check `dev` script) |
| Auth errors | Re-run `pac auth create` and select the correct environment |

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
