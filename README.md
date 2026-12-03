<h1 align="center">Rhey Christian S. Verunque</h1>
<p align="center"><strong>AI-Assisted Software Developer · Full-Stack Development · Business Automation</strong></p>
<p align="center">Philippines · BS Information Technology, Cum Laude · Open to software engineering opportunities</p>

<p align="center">
  <a href="https://rheyverunque-portfolio.vercel.app/"><img alt="Professional portfolio" src="https://img.shields.io/badge/Portfolio-Explore_my_work-18334F?style=for-the-badge"></a>
  <a href="https://www.linkedin.com/in/rhey-c10/"><img alt="LinkedIn profile" src="https://img.shields.io/badge/LinkedIn-Connect-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white"></a>
</p>

## About me

I build practical software and intelligent automation solutions for real business and operational challenges. Since 2023, I have worked on freelance and project-based development, combining full-stack applications, client websites, data analytics, robotics, and business process automation.

I use AI as a development accelerator, not a substitute for engineering fundamentals: I understand requirements, review generated code, investigate defects, validate behavior, and document the systems I deliver.

| Engineering evidence | Business impact and recognition |
| --- | --- |
| **95 passing automated test cases** across three portfolio projects, plus Dalumat's separate browser workflow | Original SK platform supports a registry of **563 registered youth** |
| **2,154 SKUs** covered by an inventory reporting system | Estimated **60% reduction** in manual reporting effort |
| **BS Information Technology, Cum Laude** | **PSITE Region 3 Most Outstanding ITE Student Excellence Award (2026)** |

## Featured engineering projects

### SK Digital Youth & Governance Portal

My flagship full-stack civic technology project. The original operational application supports youth services, events, and administrative workflows. The public portfolio edition is a separate synthetic reconstruction, with isolated services and no real constituent records.

**React · Node.js · Express · PostgreSQL · Prisma · Zod · JWT · Playwright**

[![Frontend CI](https://github.com/RheyC12/sk-governance-portal-frontend/actions/workflows/tests.yml/badge.svg?branch=main)](https://github.com/RheyC12/sk-governance-portal-frontend/actions)
[![Backend CI](https://github.com/RheyC12/sk-governance-portal-backend/actions/workflows/tests.yml/badge.svg?branch=main)](https://github.com/RheyC12/sk-governance-portal-backend/actions)

<img src="https://raw.githubusercontent.com/RheyC12/sk-governance-portal-frontend/main/docs/screenshots/admin-dashboard.png" alt="SK Governance Portal dashboard using synthetic API fixtures" width="800">

*Dashboard screenshot captured using synthetic API fixtures; not live constituent information.*

- Role-aware dashboards, registry search and pagination, REST API integration, and server-enforced authorization.
- QR event registration, ticket reissue and invalidation, and attendance replay prevention.
- PostgreSQL transactions, row-level locking, unique constraints, capacity enforcement, and assistance waitlist promotion.
- Database isolation guards, validation, structured errors, and reproducible local setup.

**Verified December 2026 test evidence:** 41 backend tests, 17 frontend regression tests, 3 fixture-based browser tests, 3 real full-stack browser tests, and 1 real JWT-expiry browser test passed (65 total). The live browser suite used React, Express, and disposable PostgreSQL in GitHub Actions.

[Frontend repository](https://github.com/RheyC12/sk-governance-portal-frontend) · [Backend repository](https://github.com/RheyC12/sk-governance-portal-backend) · [API documentation](https://github.com/RheyC12/sk-governance-portal-backend/blob/main/docs/api.md) · [Reliability case study](https://github.com/RheyC12/sk-governance-portal-backend/blob/main/docs/reliability-case-study.md)

### Dalumat Compliance Demo

A local-first enterprise evidence and controls-review application, independently implemented with fictional organizations, personnel, controls and evidence. It is a portfolio demonstration, not a certified compliance service.

**TypeScript · Express 5 · Node.js 22 · PGlite (embedded PostgreSQL) · Playwright · ESLint**

[![Dalumat CI](https://github.com/RheyC12/dalumat-compliance-demo/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/RheyC12/dalumat-compliance-demo/actions)

<img src="https://raw.githubusercontent.com/RheyC12/dalumat-compliance-demo/main/docs/screenshots/dashboard.png" alt="Dalumat compliance dashboard with fictional assessment records" width="800">

- Organization-scoped authorization, reviewer/client workflows, and protected evidence uploads.
- Transactional revision allocation, idempotent upload retries, SHA-256 integrity verification and rollback cleanup.
- Corrective actions, replacement evidence, verified finding closure and deterministic access reconciliation.
- Repeatable-read report snapshots, historical JSON export and print-ready HTML.
- Loopback-only runtime, isolated local storage and reproducible setup without Docker or paid services.

**Verified December 2026:** 9 integration tests passed with no failures or skips; a separate real browser workflow passed from evidence submission through finding closure and immutable report verification, including tenant separation and mobile layout. Lint, type checking, build, dependency audit and post-merge CI passed.

[Source code, architecture and setup](https://github.com/RheyC12/dalumat-compliance-demo) · [Workflow screenshots](https://github.com/RheyC12/dalumat-compliance-demo/tree/main/docs/screenshots) · [Post-merge CI](https://github.com/RheyC12/dalumat-compliance-demo/actions/runs/47086978814)

### Business Automation Lab

A local-first automation engineering lab demonstrating four business workflows: lead qualification, meeting assistance, customer support routing, and failure recovery. All external integrations are simulated, and the deterministic AI fixture is not a live LLM.

**TypeScript · Node.js 22 · Express · SQLite · Zod · Playwright**

[![Automation Lab CI](https://github.com/RheyC12/business-automation-lab/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/RheyC12/business-automation-lab/actions)

<img src="https://raw.githubusercontent.com/RheyC12/business-automation-lab/main/screenshots/dashboard.png" alt="Business Automation Lab dashboard showing synthetic workflow execution" width="800">

- Workflow-scoped idempotency keys, canonical payload fingerprints and conflicting-request rejection.
- Atomic SQLite writes for simulated CRM records, notifications and execution history.
- Executable mock-service retries with bounded exponential backoff and Retry-After handling.
- Original-input failed-job replay, replay audit history and duplicate-side-effect prevention.
- Structured meeting output validation, fictional knowledge-base references and human escalation.
- Local-only execution, isolated storage, redacted displayed logs and responsive workflow inspection.

**Verified December 2026:** 20 unit/API tests and 1 browser integration test passed with no failures or skips. Lint, type checking, build, dependency audit and post-merge CI passed. The n8n workflow example and Make.com module guide are documentation and have not been executed on their respective platforms.

[Source code and setup](https://github.com/RheyC12/business-automation-lab) · [Architecture and API](https://github.com/RheyC12/business-automation-lab/blob/main/docs/architecture.md) · [Engineering case study](https://github.com/RheyC12/business-automation-lab/blob/main/docs/case-study.md) · [Post-merge CI](https://github.com/RheyC12/business-automation-lab/actions/runs/47104176317)

### Selected client and business projects

| Project | Contribution |
| --- | --- |
| [Fix Land — Canada](https://fixland.ca/) | Construction and renovation website with service pages, project showcases, and quote requests. |
| [Pinoy Tourism](https://pinoytourism.com/) | Travel agency website with destination information, holiday packages, and quotation requests. |
| Markenburg Inventory Reporting System | Internship project covering 2,154 SKUs across a 41-sheet Excel reporting system; also developed a browser-based materials receiving tool. |

Private client and operational code remains private. See my [professional portfolio](https://rheyverunque-portfolio.vercel.app/) for additional project context.

### Independent projects and automation

| Project | Engineering focus |
| --- | --- |
| RAIDBOUND | Event-driven interactive livestream game, gift-event integration, admin controls, and event deduplication |
| AI Portfolio Chatbot | Gemini API integration through a server-side proxy |
| Meeting Automation | Make.com, Gemini, Google Calendar, Notion, and Gmail integration |
| Lead Management Automation | n8n workflows for inquiry capture, record creation, and email notifications |

## Technical skills

| Area | Technologies |
| --- | --- |
| Languages | TypeScript, JavaScript, Python, PHP, Java, C++, SQL |
| Frontend | React, HTML, CSS, Tailwind CSS, Vite |
| Backend and integrations | Node.js, Express, REST APIs, JWT, webhooks, JSON |
| Databases | PostgreSQL, PGlite, SQLite, MySQL, MongoDB, Prisma |
| AI-assisted engineering | Claude Code, OpenAI Codex, ChatGPT, Gemini API |
| Automation | n8n, Make.com, GoHighLevel, Google Apps Script |
| Quality and developer tools | Node.js test runner, Playwright, Git, GitHub Actions, VS Code |
| Deployment and local infrastructure | Vercel, Docker Compose configuration |
| Data analytics | Excel, Google Sheets, SQL, dashboards and data visualization |

## How I approach engineering

```mermaid
flowchart LR
    A[Requirements] --> B[Technical plan]
    B --> C[AI-assisted implementation]
    C --> D[Code review]
    D --> E[Automated tests]
    E -->|Defect found| C
    E -->|Verified| F[Documentation and delivery]
```

- Translate business requirements into understandable technical designs.
- Review and debug AI-generated code before accepting it.
- Validate inputs, enforce authorization on the server, and protect secrets.
- Use constraints and transactions to maintain database integrity.
- Work with Git branches, pull requests, CI, and regression tests.
- Document setup, architecture, trade-offs, and known limitations.
- Isolate development and testing from operational systems.

## Education and professional achievements

**Bachelor of Science in Information Technology — Cum Laude**  
Dr. Yanga's Colleges, Inc. | 2022–2026

- PSITE Region 3 Most Outstanding ITE Student Excellence Award — 2026
- National and international robotics competition achievements
- Robotics coaching and technical mentoring experience

## Current focus

Full-stack business applications, AI-assisted software engineering, reliable API integrations, intelligent automation, and continuous improvement in software testing and security.

## Connect

[Professional portfolio](https://rheyverunque-portfolio.vercel.app/) · [LinkedIn](https://www.linkedin.com/in/rhey-c10/) · [GitHub repositories](https://github.com/RheyC12?tab=repositories)

Open to opportunities where software engineering, AI, and business problem-solving come together to deliver practical, reliable solutions.
