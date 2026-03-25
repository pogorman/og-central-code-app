# OG Central

A Power Apps Code App for managing accounts, contacts, action items, projects, and ideas — built with React 19, TypeScript, Vite 7, and Fluent UI v9, deployed to Microsoft Power Platform.

## What Is This?

OG Central is a code-first web application that runs inside the Power Apps managed shell. It connects to Dataverse for data storage and benefits from platform features like Entra authentication, DLP, and 1,500+ Power Platform connectors.

This is **not** a canvas app or model-driven app. It is a full React SPA that ships as a Power Apps Code App.

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | React 19 + TypeScript (strict) |
| Bundler | Vite 7 |
| UI Library | Fluent UI React v9 |
| Routing | react-router-dom v7 (HashRouter) |
| Data Access | `@microsoft/power-apps` SDK → Dataverse |
| CLI | PAC CLI (`pac`) |

## Entities

| Entity | Table | Description |
|---|---|---|
| Accounts | `accounts` | Customer and partner organizations |
| Contacts | `contacts` | People linked to accounts |
| Action Items | `tdvsp_actionitems` | Tasks with type (Work/Personal/Learning), status, and priority |
| Projects | `tdvsp_projects` | Work containers linked to accounts |
| Ideas | `tdvsp_ideas` | Innovation concepts categorized by Power Platform domain |

## Getting Started

### Prerequisites

- Node.js 18+
- PAC CLI v2.2+ (`dotnet tool install --global Microsoft.PowerApps.CLI.Tool`)
- Code Apps enabled in your Power Platform environment
- Power Apps Premium license (for end users)

### Setup

```bash
npm install
pac auth create          # browser login
pac env list             # verify environment
```

### Local Development

```bash
npm run dev              # starts Vite on port 3000 + PAC code server
```

Open the URL printed by `pac code run` to test with live Dataverse data.

### Deploy

```bash
npm run build            # TypeScript compile + Vite production build
pac code push            # uploads to Power Platform, returns play URL
```

## Documentation

| File | Purpose |
|---|---|
| [CLAUDE.md](CLAUDE.md) | Claude Code instructions and project conventions |
| [ARCHITECTURE.md](ARCHITECTURE.md) | System design and component hierarchy |
| [USER-GUIDE.md](USER-GUIDE.md) | End-user documentation |
| [FAQ.md](FAQ.md) | Frequently asked questions |
| [HOW-I-WAS-BUILT.md](HOW-I-WAS-BUILT.md) | Build process and prompt history |
| [MEMORY.md](MEMORY.md) | Persistent learnings for Claude Code |
