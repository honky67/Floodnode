# FloodNode

**Municipal Decision Support System for Flood Emergency Response and Resource Allocation**

FloodNode is a human-in-the-loop decision support prototype designed for the **Municipal Disaster Risk Reduction and Management Office/Council (MDRRMO/MDRRMC)** of **Magarao, Camarines Sur, Philippines** (developed by Group 18, School of Computer and Information Sciences, University of Nueva Caceres).

It pairs an **offline-first mobile reporting interface** for Barangay Secretaries and Kagawads with a **desktop Emergency Operations Center (EOC) console** for MDRRMO Focal Persons, Incident Commanders, and Administrators—replacing ad-hoc chat and voice reporting with structured Situation Reports (SitReps), deterministic priority flagging, resource matching, dispatch tracking, and provincial PDRRMO export previews.

> **Scope note:** FloodNode is an advisory, human-in-the-loop prototype. It uses aggregate counts only (no resident names, per RA 10173) and requires human confirmation for all verifications, priority overrides, and resource dispatches.

## Project Team (Group 18)

**School of Computer and Information Sciences — University of Nueva Caceres**

- John Paulo Bautista
- John Paulo Buena
- Jec Dainel Mojeco
- Maddox Dimitri Sacayan

---

## Highlighted Documents

All project specifications, requirements, wireframes, UI deliverables, and research evaluations live in [`documents/`](./documents/):

| Document | Format | Summary |
| --- | --- | --- |
| [**FLOODNODE_PROJECT_CONTEXT.md**](./documents/FLOODNODE_PROJECT_CONTEXT.md) | Markdown (1,229 lines) | **Primary Project Knowledge Base (Sections A–P)** documenting project overview, TELOS objectives, Magarao baseline workflow & pain points (`PP1`–`PP7`), stakeholder roles, system modules, workflows, business rules, technical architecture, data dictionary, security/RA 10173 governance, development status, decision log, and glossary. |
| [**SysReq1.md**](./documents/SysReq1.md) | Markdown (132 lines) | **Requirements Specification Document** (Information Systems coursework deliverable) covering stakeholder matrix, KII & document-analysis findings, MoSCoW Functional Requirements (`FR1`–`FR14`), Non-Functional Requirements (`NFR1`–`NFR7`), User Stories (`US1`–`US5`), assumptions, constraints, and open issues. |
| [**Floodnode-Wireframe.pdf**](./documents/Floodnode-Wireframe.pdf) | PDF (33 pages) | Low-fidelity wireframe specification across **27 screens (Sections A–E)**: Access (`A-01`–`A-02`), Module 1 Field SitRep (`M1-01`–`M1-07`), Module 2 Evacuation & Vulnerability (`M2-01`–`M2-05`), Module 3 Focal Person (`M3-01`–`M3-07`), and Module 4 Incident Commander (`M4-01`–`M4-06`), including user flows and design annotations. |
| [**floodnode-final-ui.pdf**](./documents/floodnode-final-ui.pdf) / [**floodnode-final-ui.docx**](./documents/floodnode-final-ui.docx) | PDF (23 pages) / DOCX (27 screens) | Final high-fidelity UI walkthrough covering the Barangay Secretary mobile reporting flow, MDRRMO Focal Person EOC views, Admin Rules & Zone Registry, Audit Log, and read-only MDRRMC/IMT overview. |
| [**floodnode-initial-ui.docx**](./documents/floodnode-initial-ui.docx) | DOCX (18 screens) | Initial UI prototype screen collection capturing the early baseline mobile and desktop layouts used as the "Before" reference in the UX evaluation. |
| [**UX_Evaluation_Case_Study_Laws_of_UX.pdf**](./documents/UX_Evaluation_Case_Study_Laws_of_UX.pdf) | PDF (34 pages) | **HCI Case Study & UX Evaluation Report** analyzing Magarao's flood-response friction points (`PP1`–`PP7`), evaluating 7 applied Laws of UX, recommending optimizations using 7 additional Laws of UX (Doherty Threshold, Postel's Law, Peak-End Rule, Law of Common Region, Zeigarnik Effect, Parkinson's Law, Von Restorff Effect), and presenting 7 side-by-side Before/After screen comparisons. |
| [**GRP18_Accessibility-UX-Case-Study.pdf**](./documents/GRP18_Accessibility-UX-Case-Study.pdf) | PDF (19 pages) | **WCAG 2.1 / 2.2 Benchmark Accessibility Audit** of the national DSWD DROMIC portal (`dromic.dswd.gov.ph`) across POUR principles (11 findings, PWD persona matrix, before/after remediation wireframes), establishing 5 concrete accessibility directives for FloodNode. |

---

## Project Folder Structure

```text
Floodnode/
├── README.md                   # Project overview, highlighted documents, and folder guide
├── index.html                  # Desktop EOC HTML entry point
├── package.json                # Project metadata, React/Vite dependencies, and npm scripts
├── package-lock.json           # Locked npm dependency tree
├── styles.css                  # Global stylesheet for the desktop EOC interface
├── src/                        # Desktop EOC / Operations Console (React)
│   ├── main.jsx                # Mounts the desktop App component and styles
│   └── App.jsx                 # Desktop views: Dashboard, SitRep Reports, Priority Queue,
│                               #   Resources, Dispatch, Export preview, and Admin Rules/Registry
├── mobile/                     # Mobile Frontline Field Reporting App (React)
│   ├── index.html              # Mobile prototype HTML entry point
│   ├── main.jsx                # Mounts SecretaryApp and mobile styles
│   ├── SecretaryApp.jsx        # Barangay Secretary/Kagawad flow: PIN sign-in, 4-step SitRep
│   │                           #   wizard, review, receipt, and offline sync queue (localStorage)
│   └── styles.css              # Mobile UI stylesheet
├── assets/                     # Shared SVG icons and brand graphics
│   ├── brand-mark.svg          # FloodNode logo mark
│   ├── dispatch-stage-complete.svg  # Completed milestone icon for dispatch timeline
│   └── dispatch-stage-pending.svg   # Pending milestone icon for dispatch timeline
└── documents/                  # Project context, requirements, wireframes, UI deliverables, & case studies
    ├── FLOODNODE_PROJECT_CONTEXT.md
    ├── SysReq1.md
    ├── Floodnode-Wireframe.pdf
    ├── floodnode-initial-ui.docx
    ├── floodnode-final-ui.docx
    ├── floodnode-final-ui.pdf
    ├── UX_Evaluation_Case_Study_Laws_of_UX.pdf
    └── GRP18_Accessibility-UX-Case-Study.pdf
```

### Folder & File Descriptions

- **`src/` (Desktop EOC Console):** Implements the MDRRMO Focal Person and Admin interface with client-side routing for:
  - `/` — **Dashboard** (municipal coverage across 15 Magarao barangays, schematic grid, advisory queue, resource & sync summaries)
  - `/reports`, `/return-question`, `/enter-on-behalf` — **SitRep Reports** (barangay receipt register, clarification prompts, and radio/phone/paper on-behalf entry)
  - `/priority-queue` — **Priority Queue** (rule-based flood advisories with human approval and justification-required tier overrides)
  - `/resources` — **Resources** (14-row municipal asset ledger, deployment validation, and advisory matching)
  - `/dispatch` — **Dispatch Tracker** (multi-stage deployment timelines)
  - `/export` — **PDRRMO Export** (draft Municipal Flood Situation Report preview)
  - `/admin` — **Rules & Zone Registry** (if-then advisory rules, scenario tester, and chronic-zone flags)
- **`mobile/` (Barangay Field Reporting App):** Implements the mobile-first Barangay Secretary / Kagawad flow (`/secretary/login`, `/secretary/home`, `/secretary/report/*`, `/secretary/sync-queue`) featuring a 4-step SitRep wizard (Location/Time, Water & Road Access, People & Evacuation counts, Incident Notes & Low-Bandwidth mode) with `localStorage` draft persistence.
- **`assets/`:** Lightweight SVG icons for the FloodNode brand mark and dispatch timeline states.
- **`documents/`:** All project knowledge-base, requirements, design, and academic deliverables—covering the comprehensive system context (`FLOODNODE_PROJECT_CONTEXT.md`), IS requirements specification (`SysReq1.md`), low-fidelity wireframes, initial and final UI packages, Laws of UX evaluation, and WCAG 2.1/2.2 accessibility benchmark study.

---

## Running the Prototypes Locally

**Prerequisites:** Node.js and npm (uses React 19 and Vite 6).

```bash
# Install dependencies (if not already installed)
npm install

# Run the Desktop EOC console
npm run dev

# Run the Mobile Barangay Secretary prototype
npm run dev:mobile
```

Build or preview the desktop and mobile bundles:

```bash
npm run build
npm run preview
npm run build:mobile
```