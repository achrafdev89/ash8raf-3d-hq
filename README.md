<p align="center">
  <img src="demo/public/brand/ash8raf-mascot.webp" width="112" alt="Ash8raf 3D mascot" />
</p>

<h1 align="center">Ash8raf 3D HQ</h1>

<p align="center">
  <strong>A virtual headquarters for an AI-assisted creative business.</strong><br />
  Explore a real-time 3D office, organize a team of virtual specialists, and coordinate work from idea to owner review.
</p>

<p align="center">
  <img alt="Version 0.5" src="https://img.shields.io/badge/version-0.5-ef493c?style=flat-square" />
  <img alt="JavaScript" src="https://img.shields.io/badge/JavaScript-ES2023-f7df1e?style=flat-square&logo=javascript&logoColor=black" />
  <img alt="Next.js" src="https://img.shields.io/badge/Next.js-16-111111?style=flat-square&logo=next.js" />
  <img alt="React" src="https://img.shields.io/badge/React-19-61dafb?style=flat-square&logo=react&logoColor=black" />
  <img alt="Three.js" src="https://img.shields.io/badge/Three.js-WebGL-242424?style=flat-square&logo=three.js" />
  <img alt="SQLite" src="https://img.shields.io/badge/SQLite-local%20vault-4479a1?style=flat-square&logo=sqlite&logoColor=white" />
</p>

<p align="center">
  <a href="#-interactive-demo">Interactive demo</a> ·
  <a href="#-features">Features</a> ·
  <a href="#-screenshots">Screenshots</a> ·
  <a href="#-architecture">Architecture</a> ·
  <a href="#-getting-started">Getting started</a>
</p>

![Ash8raf 3D HQ — interactive headquarters dashboard](screenshots/01-headquarters.png)

## Overview

Ash8raf 3D HQ explores how a business dashboard can make AI-assisted work feel more tangible. Instead of a list of chatbots, it presents a navigable virtual studio with animated employees, dedicated workspaces, contextual conversations, and a CEO-led project workflow.

Designed for a small creative and 3D-printing business, the application brings briefing, delegation, draft delivery, and human approval into a custom red, carbon, and ivory interface.

**This is an independent portfolio project by Achraf Chibane**, demonstrating JavaScript, real-time 3D graphics, UI engineering, application architecture, and security-conscious development. This public repository includes the front-end showcase only; the full local business implementation remains private. It does not represent a real workforce or an autonomous business.

## 🎮 Interactive demo

**Expected GitHub Pages URL:** [achrafdev89.github.io/ash8raf-3d-hq/](https://achrafdev89.github.io/ash8raf-3d-hq/)

> The URL becomes available after the repository owner enables GitHub Pages using the `main` branch and `/docs` folder. See [publishing instructions](GITHUB-PUBLISH.md). A prebuilt static demo is included; no API key or backend deployment is required.

Try the following:

1. Orbit and zoom around the 3D office, select a virtual employee, and visit a shared room.
2. Open a specialist's desk, try a sample assignment, and review its template-based deliverable.
3. Chat with Nova and experiment with temporary memory notes.
4. Hire and customize a new specialist in the team directory.
5. Open **CEO projects**, select the sample nameplate project, approve its plan, run the specialist steps, and approve the final summary.
6. Visit the Security Center to learn how the separate local edition protects its records.

The demo is interactive but **all AI replies are simulated**, business records are fictional, and every change disappears on reload or reset. It uses no live model, backend, account, or database. Do not enter sensitive information.

## ✨ Features

| Area | Capabilities |
| --- | --- |
| 3D headquarters | Interactive Three.js studio, individual offices, four shared rooms, character animations, orbit controls, close-ups and meeting visualization |
| Virtual workforce | Six founding specialists, customizable identities, roles, appearances and offices, with expansion to 12 staff slots |
| Task management | Briefs, role-specific draft deliverables, task board, review status and owner approval |
| Conversations | Employee-specific chat history, notes and bounded context in the local edition |
| CEO orchestration | Plan generation, two to four specialist contributions, ordered handoffs and a final summary requiring owner review |
| AI integration | Optional OpenAI Responses API through the local server; demo-mode fallback without a key |
| Secure local edition | Owner authentication, optional authenticator-based 2FA, session revocation, encrypted SQLite snapshot, passphrase-protected backups and migration |
| Usage visibility | Local ledger of API attempts, minute/day caps, reported tokens, configurable cost estimates and security event names |

## 📸 Screenshots

All screenshots were captured from the running application using fictional records. The public demo and local security implementation are identified separately.

### Explore the studio

| Employee close-up & chat | Conference room |
| --- | --- |
| ![Specialist close-up, memory and chat](screenshots/02-specialist-chat.png) | ![Conference room and visual meeting](screenshots/03-conference.png) |

### Build and manage a virtual team

| Team directory | Employee customization |
| --- | --- |
| ![Team directory](screenshots/04-team-directory.png) | ![Hire and customize a specialist](screenshots/05-customization.png) |

### Coordinate a project

![CEO plan with three completed contributions and owner approval](screenshots/06-ceo-delivery.png)

![Task board with fictional approved and pending assignments](screenshots/07-task-board.png)

### Protect the local workspace

![Local edition security center showing synthetic usage and backup metrics](screenshots/09-local-security-center.png)

*Local edition with an authenticated test owner and synthetic records. The browser-only public demo has an [architecture preview](screenshots/08-security-architecture.png) instead of these credential and backup controls.*

## 🧰 Technology stack

| Layer | Technologies |
| --- | --- |
| Front end | JavaScript, React 19, Next.js 16 App Router, responsive CSS, Lucide icons |
| 3D rendering | Three.js, React Three Fiber, Drei, custom geometry and canvas textures |
| Server | Next.js Route Handlers, Node.js, OpenAI Responses API (optional) |
| Data | Built-in Node SQLite, transactional business snapshot, AES-256-GCM |
| Security | Node crypto, scrypt, server-side session hashes, TOTP, security headers, same-origin validation |
| Quality | Playwright browser checks; separate local edition has Node business/security tests |

## 🏗 Architecture

The project has two clearly separated execution environments. The private edition enforces business authorization on the server. The public edition presents the same core interface with a deliberately isolated in-memory simulation.

```mermaid
flowchart LR
  U["Private owner"] --> UI["React + interactive 3D office"]
  UI --> API["Next.js protected routes"]
  API --> S["Owner session & approval checks"]
  S --> V[("Encrypted SQLite snapshot")]
  S --> A["Optional OpenAI API"]
  P["Public visitor"] --> D["Static GitHub Pages demo"]
  D --> M["In-memory fictional records"]
  D --> R["Role-specific template replies"]
```

### Project execution lifecycle

```mermaid
flowchart LR
  B["Owner brief"] --> P["CEO plan"]
  P --> G{"Owner approves?"}
  G -- No --> P
  G -- Yes --> W["Ordered specialist work"]
  W --> S["CEO summary"]
  S --> H["Final owner review"]
```

In the local edition, the server checks the status of the project and the next authorized specialist before saving a result. This prevents the interface from being the sole approval boundary. In both modes, outputs are drafts; no external action is automatically executed.

### Repository structure

```text
ash8raf-3d-hq/
├── demo/                # Next.js static application, React UI and in-memory simulator
├── docs/                # Precompiled GitHub Pages site
├── screenshots/         # Captures from public demo and separate local edition
├── scripts/             # Local static preview server
├── tests/               # Demo browser integration test
└── GITHUB-PUBLISH.md    # GitHub Pages publication guide
```

## 🚀 Getting started

Use Node.js **24 LTS** (minimum 22.18) and npm.

### Run the public demo locally

```bash
npm ci
npm run demo:build
npm run demo:preview
```

Open [http://127.0.0.1:4173/ash8raf-3d-hq/](http://127.0.0.1:4173/ash8raf-3d-hq/).

No credentials are needed. The static build lives in `demo/out/`; the supplied `docs/` is a ready-to-publish copy for GitHub Pages.

### About the private edition

The separate local edition has a protected Next.js backend, optional OpenAI integration, and encrypted SQLite storage. It is not included here. The public demo includes a read-only explanation of its architecture and shows an illustrative screenshot of its Security Center.

## 🔒 Security and scope

The separate full application is intended for **private, single-owner localhost use**. It is not an internet-ready SaaS product.

- Business records are encrypted at rest and stored outside the web root. Passwords are hashed; the database key must also be protected by the operating system.
- Authenticated mutation routes enforce origin checks, request limits and server-side approval rules.
- Production scripts use a nonce-based CSP, framing protection and other security headers.
- API keys stay on the server. AI-mode prompts and relevant context are sent to the configured provider.
- This repository contains no real business records, stored credentials or private server implementation.
- No automatic email, payment, publishing, device-control, or print jobs are enabled.

This project is security-conscious, not a claim of guaranteed protection or independent security certification. Never commit `.env.local`, database files, keys, backups, actual customer information or recovery codes.

## 🧪 Verification

```bash
npm run demo:build
npm run demo:preview
```

The separate v0.5 local release passed 22 automated tests, its production build, and a browser integration run covering login, migration, workflow authorization, backup, two-factor enrollment and recovery. Its dependency audit reported zero known vulnerabilities at the time of testing, not a guarantee against future issues. Live provider calls were replaced by mock/demo responses.

The static demo is separately browser-tested for rendering, interactions, project flow, reset and isolation. With Playwright and a compatible Chromium available, run `node tests/demo-browser.mjs` against the local preview server. It checks the interactive workflow, reset and absence of API traffic or localStorage entries.

## 🗺 Roadmap

- More detailed project timelines and activity visualization
- Structured deliverable exports and a richer virtual collaboration experience
- Improved accessibility and small-screen interaction for the 3D scene
- Carefully scoped external integrations, if explicitly authorized

These are future ideas, not implemented features.

## 👨‍💻 Author

**Achraf Chibane** — Full-stack JavaScript developer and 3D-printing enthusiast.

[GitHub · @achrafdev89](https://github.com/achrafdev89)

Created with love by **Achraf Chibane** for Ash8raf 3D.

---

*Front-end demo source shared for portfolio review. No open-source license is selected in this package. The Ash8raf 3D brand assets and third-party dependencies retain their respective rights.*
