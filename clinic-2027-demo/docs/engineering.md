# How a retry becomes one visit

[Back to the demo](../README.md) · [Domain logic](../clinic.js) · [HTTP server](../server.js) · [Browser UI](../public/app.js)

## The failure to reproduce

The client receives a successful response, deliberately discards it and presents **Confirmation missing**. This gives the reviewer a repeatable way to exercise the gap between a database commit and a user seeing a receipt. The browser test reads the server state at that point, then retries and checks the count again.

| Point in the exercise | All visits | July visits | Open tasks with follow-up selected |
| --- | ---: | ---: | ---: |
| Initial state | 409 | 169 | 9 |
| First save committed, receipt hidden | 410 | 170 | 10 |
| Same request replayed | 410 | 170 | 10 |
| Follow-up completed | 410 | 170 | 9 |

## Request lifecycle

1. The browser generates a UUID when the user submits a new action. It keeps the selected role, body, key and current database instance together in memory until a definitive response arrives.
2. The clinic logic checks the instance and validates the request envelope. It compares requests by action, role and sorted body entries. The allowed bodies contain only scalar values.
3. SQLite starts an immediate transaction. A matching receipt returns its saved result. A key used for a different request yields HTTP 409.
4. On a new key the domain code validates the action, changes the relevant rows and inserts the receipt in the same transaction. A failure rolls both changes back.
5. A reset builds a fresh database with a new instance ID. A request from a stale tab cannot replay an old action into the new dataset.

This protects a retry that retains its key. A new submission has a new key, even if it has identical fields. Refreshing the page discards the pending key. The simulation has no offline queue, persistent session or cross-process coordination.

## Two ways to run the same workflows

The published build uses [sql.js in WebAssembly](../web/sqlite.js) to run the same SQLite schema, generator, validation, transactions and reports directly in the browser. The [browser adapter](../web/transport.js) keeps a per-tab journal of successful synthetic actions in session storage. A refresh replays them against a fresh database. Reset clears that journal. If session storage is blocked, the demo still works in memory and changes may disappear on refresh. A duplicated tab may inherit an initial copy but subsequent edits are independent.

The browser generates CSV files in memory. Clinic actions and searches never require an API request in this version. The hosting provider serves the static files. Role selection is an interactive example and anyone can inspect or alter their own local state. Only use fictional inputs.

Build with `npm ci` and `npm run build` from the demo directory. [The build script](../web/build.js) copies an explicit list of assets into `dist/`. Serve that directory at the domain root over HTTPS. Run `npm run test:static` to test the built files on a temporary loopback server, including a second independent tab.

## Local Node version and API

The browser loads a snapshot from the local Node server. All mutations use JSON. The SQLite database contains visits, supply lots, stock issues, receipts and released summaries. Employee and category choices come from a fixed generator. There is no workbook import, external service, credential store or private database connection.

| Endpoint | Rule |
| --- | --- |
| `GET /api/state` | Returns the current synthetic snapshot and database instance ID. |
| `POST /api/visit` | Accepts a listed employee, reason, outcome and a follow-up flag. The demo assigns a fixed encounter time. |
| `POST /api/complete` | Updates one pending task on its visit. A new request for a finished task returns a conflict. |
| `POST /api/issue` | Requires today's visit. Decrements one available, unexpired unit and records the issue together. |
| `POST /api/release` | Requires the simulated Lead role and the closed month of June. Stores one summary per month. |
| `GET /api/summary.csv` | Exports the stored June summary only after release. The CSV has no names, visit IDs or row-level records. |
| `POST /api/reset` | Requires the current instance ID and replaces the in-memory database for all tabs. |

## Calculations and trade-offs

- The daily line uses visit counts for the last 7 or 14 demo days. The reasons chart uses the entire open month through 21 July. The time windows intentionally differ.
- Monthly unique visitors count distinct employee IDs. The sent-home rate uses **visits** as the denominator. In June, 30 of 240 visits ended with that outcome, so the rate is 12.5%.
- A lot past its expiry date retains its physical count and contributes zero usable units. A conditional SQL update checks availability before a linked issue row is inserted. The contention test sends two overlapping HTTP requests to one process. It does not measure distributed concurrency.
- The server checks the requested role, but any local visitor can choose it. There is no authenticated identity or confidential data boundary between tabs. The role preview demonstrates a release rule only.
- This small, fixed dataset fits in a single response and makes visual comparisons repeatable. A larger application would require pagination, durable storage and authenticated, server-assigned permissions.

See the [Node assertions](../tests/clinic.test.js) and [Chromium walkthrough](../tests/browser.js) for executable examples.
