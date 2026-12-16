# ORBINEX — From Decisions to Demonstrable Impact

ORBINEX is an Atlassian Forge decision-intelligence starter that tracks the chain from a decision to linked delivery work and evidence-backed business outcomes.

> **Current build status:** functional local demonstration and Forge backend starter. This repository has not yet been installed in an Atlassian tenant. Forge packaging, manifest validation, and live product calls must be completed against a registered app and a development site.

## What is included

- **Executive overview:** decision counts, verdict breakdown, implementation progress, evidence coverage, and review queue.
- **Decision register:** create, edit, archive/restore, delete, search, filter, sort, and inspect decision records.
- **Decision detail:** targets, baselines, measurement/review windows, linked work references, evidence, activities, and an explicit relationship view.
- **Evidence center:** submit metric measurements or implementation-only signals; review evidence as pending, accepted, or rejected.
- **Deterministic outcome evaluator:** supports numeric comparators and boolean targets. Only accepted `outcome_measurement` evidence measured inside the decision's measurement window may establish an outcome verdict.
- **Reports:** outcome register and CSV export.
- **Local demo mode:** five clearly marked sample decisions with different verdicts. Demo data is kept in browser local storage and is not mixed with Forge records.
- **Forge backend starter:** tenant-partitioned KVS persistence, validation, Forge resolvers, current-user Jira and Confluence reads, and read-only Rovo action handlers.
- **Teamwork Graph discovery:** curated queries for Jira parent/child, blocks/blocked-by, and linked work relationships, plus indexed external pull requests and repositories connected to linked Jira issues.
- **Jira issue panel and Confluence macro:** embed the same Custom UI bundle in both Atlassian products, with iframe-safe link opening through the Forge bridge router.

## Important evidence rule

Jira issue completion, deployment work, or a merged pull request is an implementation signal. It does **not** establish that a business metric changed. ORBINEX only produces `ACHIEVED` or `NOT_ACHIEVED` when a valid accepted outcome measurement exists and the measurement window is closed. Missing or insufficient data remains `UNVERIFIED`, `MONITORING`, or `DECISION_DEBT` depending on the dates and missing requirements.

Accepting an evidence record is an explicit human review action; ORBINEX does not independently authenticate the measurement system or the truth of manually supplied values. The evidence-completeness percentage is based on four record components (owner, valid target, measurement window, accepted measurement), not on source trust or statistical confidence.

## Run the local demonstration

Requires Node.js 20+ and npm.

```bash
npm install
npm run demo
```

Open the Vite URL printed in the terminal (normally `http://localhost:4173`). The demo uses browser local storage. Use **Settings → Reset demo data** to restore the sample workspace.

## Build the Forge Custom UI bundle

```bash
npm install
npm run typecheck
npm test
npm run build
```

The bundle is emitted to `static/orbinex/build`, which is the resource path in `manifest.yml`.

## Configure and deploy to Atlassian

1. Install the Forge CLI using Atlassian's current setup guide: `npm install --global @forge/cli`.
2. Authenticate with `forge login`.
3. From this project directory, register the app with `forge register`. Replace the placeholder `app.id` in `manifest.yml` with the generated app ID if the CLI does not update it automatically.
4. Run `npm install`, `npm run build`, and `forge lint`.
5. Review the requested scopes and module configuration, then deploy with `forge deploy`.
6. Install the development build into a Jira and/or Confluence test site using `forge install` and follow the CLI prompts.
7. Use `forge logs` and the Forge developer console to inspect runtime errors and permissions.

After changing scopes or manifest permissions, deploy a new version and follow the Forge CLI's upgrade/re-consent flow for the installed site.

### Declared scopes

- `storage:app` — app-scoped persistent KVS records.
- `read:jira-work` — current-user Jira issue reads.
- `read:confluence-content.all` — current-user Confluence page reads.
- `read:chat:rovo` — make the app's Rovo actions available to Rovo agents where supported.
- `read:graph:issue:jira` — read Jira work items and hierarchy relationships from Teamwork Graph.
- `read:graph:pull-request:external` — read pull request objects indexed by Teamwork Graph from connected development providers.
- `read:graph:repository:external` — read the external repository objects linked to those pull requests.

The manifest declares Jira as the required Atlassian app and Confluence as an optional compatible app, as Forge requires an explicit compatibility declaration for a multi-app integration. Install and connect the app in Jira first, then add Confluence from the same site. The implementation uses `api.asUser()` for Jira and Confluence reads so the signed-in user's Atlassian permissions apply. It does not request write scopes. Forge KVS prefix queries are eventually consistent, while individual `kvs.get()` reads are strongly consistent; newly written list items may therefore take a short time to appear in a fresh list result.

## Integration status and limitations

| Integration | Included | Current limitation |
|---|---|---|
| Jira | Issue panel, issue lookup, linked issue reference tracking | Requires a registered Forge app, installed site, consented scope, and an issue the current user can read. No automatic issue discovery is claimed. |
| Confluence | Macro module and page lookup | Page context and lookup require the macro to run on a page and the current user to have access. |
| Bitbucket | PR links stored manually; indexed PRs can be surfaced through Teamwork Graph | No direct Bitbucket REST client or webhook ingestion is implemented. External PR visibility depends on a connected/indexed provider and the current user's permissions. |
| Teamwork Graph | Authenticated connection check plus curated Jira hierarchy and development-artifact queries | Forge Preview API; requires the graph scopes to be granted by a site admin. Empty results are ambiguous because missing object scopes are filtered without necessarily returning an error. |
| Rovo | Agent descriptor plus three read-only action handlers | Requires manifest lint/deployment and validation in a Rovo-enabled site. Rovo action invocation has not been live-tested here. |
| Atlassian MCP | MCP module descriptor referencing the same read-only actions | Requires current Forge manifest validation and a supported tenant; not live-tested in this environment. |

The local demo graph uses clearly labelled sample records. In Forge mode, open **Decision Graph** and select **Discover with TWG** for a decision that has at least one linked Jira issue. ORBINEX resolves each linked issue key through Jira REST to obtain its numeric issue ID, combines that ID with the Forge `cloudId` to build the Jira work-item ARI, then runs the supported `jiraWorkItemHierarchy` curated query for `PARENT`, `CHILD`, `BLOCKS`, `BLOCKED_BY`, and `LINKED` relationships. It also runs `jiraWorkItemDevelopmentArtifacts` to retrieve indexed external pull requests and repositories. Requests use `api.asUser().requestTeamworkGraph(...)`, so Teamwork Graph applies the current user's product permissions.

Each decision discovery run queries up to 12 linked Jira issues; each Teamwork Graph connection requests at most 25 records (Atlassian's current curated-query cap). The UI reports truncation and API warnings rather than silently treating partial results as complete. Relationships discovered by Teamwork Graph are displayed separately from saved/manual references. A linked Jira issue is the starting point; ORBINEX does not invent cross-product edges or treat graph relationships as outcome evidence. Bitbucket pull requests appear only if the relevant provider/repository is connected and the pull-request objects have been indexed into Teamwork Graph.

The app requests `read:graph:issue:jira`, `read:graph:pull-request:external`, and `read:graph:repository:external`; a site admin must grant them during installation or permission configuration. Teamwork Graph deliberately filters objects whose scopes are not granted, and a missing scope can return an empty result instead of an API error. Empty results therefore do not prove that no relationship exists. Raw `cypherQuery` is not used; the integration uses Atlassian's curated query fields. The Teamwork Graph API is currently documented as a Forge Preview capability, so schema changes are possible before GA.

### Teamwork Graph API references

- [Call the Teamwork Graph API](https://developer.atlassian.com/platform/teamwork-graph/call-the-teamwork-graph-api/) — Forge request method and connection check.
- [Curated queries](https://developer.atlassian.com/platform/teamwork-graph/curated-queries/) — supported `jiraWorkItemHierarchy` and `jiraWorkItemDevelopmentArtifacts` fields and pagination limits.
- [Teamwork Graph scopes](https://developer.atlassian.com/platform/teamwork-graph/scopes/) — granular object permissions and admin grants.
- [Jira work item object type](https://developer.atlassian.com/platform/teamwork-graph/api-reference/object-types/JiraWorkItem/) — Jira fields used by the hierarchy query.
- [External pull request object type](https://developer.atlassian.com/platform/teamwork-graph/api-reference/object-types/ExternalPullRequest/) — fields used to display indexed PRs.
- [Understanding ARIs](https://developer.atlassian.com/platform/teamwork-graph/understanding-aris/) — how ORBINEX builds the Jira issue ARI.


## Architecture

- `frontend/src/` — responsive Custom UI, Forge bridge adapter, and local demo adapter.
- `src/backend/` — Forge resolver entry point, KVS data access, validation, product integrations, and Rovo action handlers.
- `src/shared/outcome-evaluator.js` — shared deterministic verdict logic used by the UI and Forge backend.
- `tests/` — Node's built-in tests for the outcome evaluator and Teamwork Graph query/permission contract.
- `manifest.yml` — Forge app modules, Custom UI resource, permissions, and Rovo modules.
- `demo/` — separate local preview entry point that does not require an Atlassian site.

The current front end is framework-light JavaScript and CSS rather than React/Atlaskit. This keeps the local demo independent of third-party UI packages while the Forge bridge/backend boundary remains typed where it is implemented in TypeScript.

## Verification status

Offline checks completed for this source update:

- `npm run typecheck` — passed.
- `npm test` — 16 tests passed (11 outcome-evaluator tests and 5 static Teamwork Graph contract checks).
- `node --check` — passed for the updated frontend and Forge backend JavaScript files.
- `manifest.yml` — parsed successfully as YAML.

The production Vite build could not run because dependencies are not installed in this workspace (`vite: not found`). Forge lint/deployment and live Jira, Confluence, Teamwork Graph, Rovo, and MCP calls still need to be verified with the Forge CLI and an Atlassian development tenant. In particular, a live Teamwork Graph request requires a registered/installed Forge app, administrator-granted graph scopes, and linked Jira data the current user can access. Do not treat static query-contract tests or a module descriptor as proof that a live integration is active.

## License

MIT. See [LICENSE](LICENSE).
