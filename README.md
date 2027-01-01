<h1 align="center">Rhey Christian S. Verunque</h1>
<p align="center"><strong>AI-Assisted Software Developer | Full-Stack Development | AI & Business Automation</strong></p>
<p align="center">Philippines · BS Information Technology, Cum Laude · Open to software engineering and automation opportunities</p>

<p align="center">
  <a href="https://rheyverunque-portfolio.vercel.app/"><img alt="Professional portfolio" src="https://img.shields.io/badge/Portfolio-View_my_work-18334F?style=for-the-badge"></a>
  <a href="https://www.linkedin.com/in/rhey-c10/"><img alt="LinkedIn profile" src="https://img.shields.io/badge/LinkedIn-Connect-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white"></a>
</p>

## About me

I build reliable software and automation for practical business and operational problems. My experience spans freelance web development, civic technology, inventory analytics, AI-assisted development, business process automation, and robotics.

For [**CLINIC 2027**](https://github.com/RheyC12/RheyC12/tree/main/clinic-2027-demo), I turned an Excel-based clinic tracker into a web app where nurses can record visits, track follow-ups and prepare monthly reports. [**Try the live demo**](https://clinic-2027-demo.onrender.com/) with fictional records. No sign-in or installation required.

I use AI to accelerate implementation while retaining responsibility for requirements, architecture, code review, debugging, security boundaries, testing, and documentation.

| Engineering evidence | Business impact and recognition |
| --- | --- |
| **5 featured projects** with public demos and automated tests | Original SK platform supports a registry of **563 registered youth** |
| **137 automated test cases** across five demos, plus separate browser workflows | Inventory reporting covering **2,154 SKUs**; estimated **60% reduction** in manual reporting effort |
| **BS Information Technology, Cum Laude** | **PSITE Region 3 Most Outstanding ITE Student Excellence Award (2026)**; national and international robotics achievements |

## Featured engineering projects

| Project | Engineering focus | Verified test evidence |
| --- | --- | --- |
| [SK Governance Portal — Frontend](https://github.com/RheyC12/sk-governance-portal-frontend) · [Backend](https://github.com/RheyC12/sk-governance-portal-backend) | Full-stack civic services, REST API, PostgreSQL, QR workflows | 65 passing cases |
| [Dalumat Compliance Demo](https://github.com/RheyC12/dalumat-compliance-demo) | Evidence integrity, multi-tenant authorization, remediation, immutable reports | 9 integration tests + separate browser workflow |
| [Business Automation Lab](https://github.com/RheyC12/business-automation-lab) | Webhooks, idempotency, executable retries, structured outputs and recovery | 21 passing cases |
| [RAIDBOUND Demo](https://github.com/RheyC12/raidbound-demo) | Real-time systems, authoritative state, persistent event processing | 28 passing cases |
| [CLINIC 2027 Demo](https://github.com/RheyC12/RheyC12/tree/main/clinic-2027-demo) · [Live demo](https://clinic-2027-demo.onrender.com/) | Duplicate prevention, follow-ups, stock control and monthly reports | 14 Node tests + 4 browser journeys |

All five demos use synthetic data. The total includes 123 cases across the first four projects and 14 Node tests for the CLINIC 2027 demo. The original clinic application has its own private test suite.

### 01 · SK Digital Youth & Governance Portal

**React · Node.js · Express · PostgreSQL · Prisma · Zod · JWT · Playwright**

[![Frontend CI](https://github.com/RheyC12/sk-governance-portal-frontend/actions/workflows/tests.yml/badge.svg?branch=main)](https://github.com/RheyC12/sk-governance-portal-frontend/actions/workflows/tests.yml)
[![Backend CI](https://github.com/RheyC12/sk-governance-portal-backend/actions/workflows/tests.yml/badge.svg?branch=main)](https://github.com/RheyC12/sk-governance-portal-backend/actions/workflows/tests.yml)
[![Full-stack CI](https://github.com/RheyC12/sk-governance-portal-frontend/actions/workflows/live-integration.yml/badge.svg?branch=main)](https://github.com/RheyC12/sk-governance-portal-frontend/actions/workflows/live-integration.yml)

A synthetic reconstruction of my operational youth-services platform, demonstrating role-aware dashboards, registry search, QR ticketing and assistance workflows.

<img src="https://raw.githubusercontent.com/RheyC12/sk-governance-portal-frontend/main/docs/screenshots/admin-dashboard.png" alt="SK Governance Portal synthetic dashboard" width="760">

- Server-enforced authorization, JWT expiry, validated REST APIs and paginated search.
- Ticket reissue and invalidation, attendance replay prevention, capacity enforcement and waitlist promotion.
- PostgreSQL transactions, row-level locking, unique constraints and isolated test infrastructure.
- **65 passing tests:** 41 backend, 17 frontend regression, 3 fixture-based browser, 3 live full-stack browser and 1 real JWT-expiry browser test.

[Frontend](https://github.com/RheyC12/sk-governance-portal-frontend) · [Backend](https://github.com/RheyC12/sk-governance-portal-backend) · [API documentation](https://github.com/RheyC12/sk-governance-portal-backend/blob/main/docs/api.md) · [Reliability case study](https://github.com/RheyC12/sk-governance-portal-backend/blob/main/docs/reliability-case-study.md) · [Live integration CI](https://github.com/RheyC12/sk-governance-portal-frontend/actions/runs/47065514496)

### 02 · Dalumat Compliance Demo

**TypeScript · Node.js · Express · PGlite (embedded PostgreSQL) · Playwright**

[![Dalumat CI](https://github.com/RheyC12/dalumat-compliance-demo/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/RheyC12/dalumat-compliance-demo/actions/workflows/ci.yml)

A local-first evidence and controls-review application with fictional organizations, controls and evidence. It is an engineering demonstration, not a certified compliance service.

<img src="https://raw.githubusercontent.com/RheyC12/dalumat-compliance-demo/main/docs/screenshots/dashboard.png" alt="Dalumat compliance dashboard with fictional assessment records" width="760">

- Organization-scoped authorization, reviewer/client workflows and protected evidence uploads.
- Transactional evidence revision allocation, idempotent retries, SHA-256 integrity checks and rollback cleanup.
- Corrective actions, replacement evidence, verified closure, access reconciliation and immutable report snapshots.
- **9 integration tests passed**, plus a separately verified browser workflow covering evidence submission through finding closure, report verification, tenant separation and mobile layout.

[Repository and setup](https://github.com/RheyC12/dalumat-compliance-demo) · [Workflow screenshots](https://github.com/RheyC12/dalumat-compliance-demo/tree/main/docs/screenshots) · [Verified CI](https://github.com/RheyC12/dalumat-compliance-demo/actions/runs/47086978814)

### 03 · Business Automation Lab

**TypeScript · Node.js · Express · SQLite · Zod · Playwright**

[![Automation Lab CI](https://github.com/RheyC12/business-automation-lab/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/RheyC12/business-automation-lab/actions/workflows/ci.yml)

Four local workflows: lead qualification, meeting assistance, customer support routing and failure recovery. External integrations are simulated; AI fixture output is deterministic, not generated by a live LLM.

<img src="https://raw.githubusercontent.com/RheyC12/business-automation-lab/main/screenshots/dashboard.png" alt="Business Automation Lab synthetic workflow dashboard" width="760">

- Workflow-scoped idempotency, canonical payload fingerprints, conflicting-key rejection and atomic simulated CRM/notification writes.
- Executable mock-service retries, bounded exponential backoff, Retry-After handling and original-input replay with audit history.
- Structured AI-output validation, fictional knowledge-base citations, human escalation and redacted displayed logs.
- **21 passing tests:** 20 unit/API and 1 browser integration. n8n and Make.com examples are provided as unexecuted platform guidance.

[Repository and setup](https://github.com/RheyC12/business-automation-lab) · [Architecture and API](https://github.com/RheyC12/business-automation-lab/blob/main/docs/architecture.md) · [Engineering case study](https://github.com/RheyC12/business-automation-lab/blob/main/docs/case-study.md) · [Verified CI](https://github.com/RheyC12/business-automation-lab/actions/runs/47104176317)

### 04 · RAIDBOUND Demo

**TypeScript · Fastify · React · Phaser 3 · Socket.IO · SQLite · Zod · Vitest · Playwright**

[![RAIDBOUND CI](https://github.com/RheyC12/raidbound-demo/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/RheyC12/raidbound-demo/actions/workflows/ci.yml)

A separate, local-only cooperative boss-raid simulator inspired by my livestream game. All player identities, chat and gift events are fictional; no live platform connection or monetary value is involved.

<img src="https://raw.githubusercontent.com/RheyC12/raidbound-demo/main/docs/screenshots/overlay.png" alt="RAIDBOUND read-only game overlay with synthetic players" width="760">

- Server-authoritative damage, hero progression, shared victories and encounter participation rules.
- Atomic SQLite state updates, persistent event deduplication, conflicting-ID rejection and single victory recording.
- Socket.IO state revisions, stale snapshot rejection and reconnect synchronization.
- Authenticated admin simulator, read-only Phaser overlay, loopback restrictions and sensitive-file access protection.
- **28 passing Linux CI tests:** 25 unit/database and 3 Playwright tests. The Windows local run skipped one symlink test; Linux CI exercised it.

[Repository and setup](https://github.com/RheyC12/raidbound-demo) · [Admin screenshot](https://github.com/RheyC12/raidbound-demo/blob/main/docs/screenshots/admin.png) · [Architecture](https://github.com/RheyC12/raidbound-demo/blob/main/docs/architecture.md) · [Event/API documentation](https://github.com/RheyC12/raidbound-demo/blob/main/docs/events-and-api.md) · [Verified CI](https://github.com/RheyC12/raidbound-demo/actions/runs/47130239480)

### 05 · CLINIC 2027

**Node.js · SQLite · WebAssembly · JavaScript · SVG · Playwright**

[**Launch CLINIC 2027**](https://clinic-2027-demo.onrender.com/) · [Walkthrough](https://github.com/RheyC12/RheyC12/tree/main/clinic-2027-demo#try-the-demo)

[![CLINIC 2027 demo CI](https://github.com/RheyC12/RheyC12/actions/workflows/clinic-demo.yml/badge.svg?branch=main)](https://github.com/RheyC12/RheyC12/actions/workflows/clinic-demo.yml)

A nurse saves a visit, but the connection drops before the confirmation appears. Choose **New visit**, select a fictional employee and check **Simulate lost confirmation**. Save, then retry to recover the original receipt. The live demo keeps your changes in your browser tab.

<a href="https://clinic-2027-demo.onrender.com/"><img src="https://raw.githubusercontent.com/RheyC12/RheyC12/main/clinic-2027-demo/docs/screenshots/overview.png" alt="CLINIC 2027 dashboard with synthetic visit trends, open follow-ups and stock alerts" width="760"></a>

- **Visit receipts.** A single SQLite transaction saves the visit and the receipt. A retry with the same request returns the original code.
- **Inventory.** Two requests compete for the last unit of a supply. The automated test verifies that only one succeeds.
- **Monthly reporting.** Switch to the clinic lead preview to release a closed month and download an aggregate CSV.
- **Public demo tests.** 14 Node tests and four Playwright journeys cover both the local and hosted builds. A separate check verifies session isolation.

[Code and setup](https://github.com/RheyC12/RheyC12/tree/main/clinic-2027-demo) · [Mobile screenshot](https://github.com/RheyC12/RheyC12/blob/main/clinic-2027-demo/docs/screenshots/phone.png) · [Engineering notes](https://github.com/RheyC12/RheyC12/blob/main/clinic-2027-demo/docs/engineering.md) · [Tests](https://github.com/RheyC12/RheyC12/tree/main/clinic-2027-demo/tests) · [CI runs](https://github.com/RheyC12/RheyC12/actions/workflows/clinic-demo.yml)

<details>
<summary>Original private project · Excel migration, reporting and recovery</summary>

I built the full application with React, TypeScript, Express, PostgreSQL and Prisma. Nurses can review seven charts, six KPI cards and eight trend tables. Clinic leads can approve monthly reports for PDF, Excel and CSV export. I also restored an encrypted backup in an isolated database and verified that replaying a downtime entry preserved closed monthly totals.

The private application passed **231 local tests** across 39 unit, 83 integration and 109 browser cases. I also ran **2,078 separate Excel reference checks** using fictional records.

</details>

## Selected professional and applied work

| Project | Contribution |
| --- | --- |
| [Fix Land — Canada](https://fixland.ca/) | Construction and renovation website, service pages, project showcases and quote requests. |
| [Pinoy Tourism](https://pinoytourism.com/) | Travel agency website, destination information, holiday packages and quotation requests. |
| Markenburg Inventory Reporting | IT/Data Analyst internship; 41-sheet Excel reporting system for 2,154 SKUs, cycle counts, warehouse utilization and a browser-based materials receiving tool. |
| AI portfolio chatbot | Gemini API integration through a server-side proxy. |
| Meeting and lead automation | Make.com, Gemini, Calendar, Notion and Gmail meeting workflow; n8n inquiry capture and notification workflow. |

Private client and operational source code remains private. See my [professional portfolio](https://rheyverunque-portfolio.vercel.app/) for project context.

## Technical toolkit

| Area | Technologies |
| --- | --- |
| Core languages | TypeScript, JavaScript, Python, SQL |
| Frontend | React, HTML, CSS, Tailwind CSS, Vite, Phaser 3 |
| Backend & integration | Node.js, Express, Fastify, REST APIs, Socket.IO, JWT, webhooks, JSON, Zod |
| Databases | PostgreSQL, PGlite, SQLite, MySQL, MongoDB, Prisma |
| AI-assisted development | Claude Code, OpenAI Codex, ChatGPT, Gemini API |
| Automation | n8n, Make.com, GoHighLevel, Google Apps Script |
| Testing & delivery | Vitest, Playwright, Node.js test runner, Git, GitHub Actions, Vercel, Docker Compose |
| Analytics & additional languages | Excel, Google Sheets, dashboards; PHP, Java, C++ |

## Engineering approach

```mermaid
flowchart LR
    A[Requirements] --> B[Design]
    B --> C[AI-assisted implementation]
    C --> D[Review and debug]
    D --> E[Automated verification]
    E -->|Defect| C
    E -->|Pass| F[Document and deliver]
```

I prioritize understandable code, server-side validation and authorization, data integrity, idempotent integrations, regression tests, safe development environments, reproducible setup and transparent documentation of limitations.

## Education and recognition

**Bachelor of Science in Information Technology — Cum Laude**  
Dr. Yanga's Colleges, Inc. | 2022–2026

- PSITE Region 3 Most Outstanding ITE Student Excellence Award — 2026
- National and international robotics competition achievements
- Robotics coaching and technical mentoring experience

## Connect

Open to junior software development, full-stack engineering, AI automation and API integration opportunities.

[Professional portfolio](https://rheyverunque-portfolio.vercel.app/) · [LinkedIn](https://www.linkedin.com/in/rhey-c10/) · [Public repositories](https://github.com/RheyC12?tab=repositories)
