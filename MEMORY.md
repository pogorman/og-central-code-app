# Memory

Project-specific learnings and notes for Claude Code.

## Dataverse Quirks

- `pac code add-data-source` fails for custom tables (prefix `tdvsp_`). Workaround: manually add entries to `power.config.json` and `dataSourcesInfo.ts`.
- OData `$select` silently fails when computed/annotation fields (e.g., `owneridname`, `primarycontactidname`) are included. Omit `$select` or use only real columns.
- Relationship fields use OData bind syntax: `"tdvsp_Customer@odata.bind": "/accounts(<guid>)"`.

## Option Set Values

Option set values in this environment use the `468510xxx` range (publisher prefix). When adding new option set values in Dataverse, the next available value follows this pattern.

## Power Apps Code App Constraints

- Must run on port 3000 locally.
- Must use `HashRouter` — the Power Apps shell owns the base URL.
- Must call `PowerProvider.initialize()` before rendering.
- Raw `fetch()` to Dataverse only works locally via PAC proxy — always use the SDK.
- Fluent UI v9 is shared at runtime with the shell, so it doesn't bloat the bundle.
