# FLOODNODE: COMPREHENSIVE PROJECT CONTEXT AND SYSTEM KNOWLEDGE BASE

**A Municipal Decision Support System for Flood Emergency Response and Resource Allocation**  
**Target Beneficiary:** Municipal Disaster Risk Reduction and Management Council / Office (MDRRMC / MDRRMO), Municipality of Magarao, Camarines Sur, Philippines  
**Academic Institution:** University of Nueva Caceres (UNC), School of Computer and Information Sciences (SCIS) / College of Information and Communications Technology (CICT)  
**Academic Track:** BS Information Technology (BSIT) / BS Information Systems (BSIS) — Capstone Research Series (Needs Assessment & Feasibility Study / System Analysis & Design)  
**Research Period:** August 2026 – December 2026  
**Document Purpose:** Primary Ground-Truth Knowledge Base for Artificial Intelligence Assistants, System Architects, Researchers, and Software Engineers  

---

## TABLE OF CONTENTS
1. [A. Project Overview](#a-project-overview)
2. [B. Background and Problem Statement](#b-background-and-problem-statement)
3. [C. Research Context](#c-research-context)
4. [D. Stakeholders and User Roles](#d-stakeholders-and-user-roles)
5. [E. System Modules and Functionalities](#e-system-modules-and-functionalities)
6. [F. System Workflows](#f-system-workflows)
7. [G. Business Rules and System Logic](#g-business-rules-and-system-logic)
8. [H. Technical Architecture](#h-technical-architecture)
9. [I. Database and Data Dictionary](#i-database-and-data-dictionary)
10. [J. User Interface and System Design](#j-user-interface-and-system-design)
11. [K. Security and Data Management](#k-security-and-data-management)
12. [L. Development Status](#l-development-status)
13. [M. Known Issues, Limitations, and Unresolved Questions](#m-known-issues-limitations-and-unresolved-questions)
14. [N. Important Project Decisions](#n-important-project-decisions)
15. [O. Terminology and Glossary](#o-terminology-and-glossary)
16. [P. Reference Files Catalog](#p-reference-files-catalog)

---

# A. Project Overview

### 1. Project Identification
- **Official Research Title:** *Development and Evaluation of a Municipal Decision Support System for Flood Emergency Response and Resource Allocation*
- **System Name:** **FloodNode** (referred to in systems design and human-computer interaction artifacts as **MFRM-DSS**: Municipal Flood Response and Resource Matching Decision Support System)
- **Target Organization:** Municipal Disaster Risk Reduction and Management Council (MDRRMC) and Municipal Disaster Risk Reduction and Management Office (MDRRMO)
- **Target Local Government Unit (LGU):** Municipality of Magarao, Camarines Sur, Bicol Region (Region V), Philippines
- **Project Proponents:** John Paulo Bautista, Jec Dainel Mojeco, John Paulo Buena, Maddox Dimitri Sacayan
- **Academic Course Alignment:** Quantitative Methods in Research (Quamet), Human-Computer Interaction (HCI), Systems Analysis and Design (SysReq01 / IS Coursework), and BSIT/BSIS Senior Capstone Series
- **Course Instructor / Faculty Evaluator:** Sir Joenhel C. Arcilla, MIT

### 2. Project Description
FloodNode is a specialized, knowledge-driven Municipal Decision Support System (DSS) engineered to support the local disaster coordination hierarchy of Magarao, Camarines Sur during flood emergencies. The platform replaces fragile, informal social media reporting channels (unstructured Facebook Messenger chat groups) and single-person manual consolidation bottlenecks with an offline-first, structured digital Common Operational Picture (COP). 

FloodNode operationalizes an established six-stage emergency information pipeline:
$$\mathbf{Collect \longrightarrow Consolidate \longrightarrow Analyze \longrightarrow Prioritize \longrightarrow Recommend \longrightarrow Decide}$$

Through this pipeline, authorized village-level officials submit standardized digital Situational Reports (SitReps), localized flood depths, and shelter occupancy figures from mobile devices. The municipal Emergency Operations Center (EOC) automatically consolidates these incoming data streams in real time (or as soon as intermittent connectivity permits), evaluates conditions against pre-classified institutional flood hazard zones and vulnerable demographic concentrations using deterministic rules, and generates decision-support recommendations matching scarce municipal rescue assets (e.g., motorized fiberglass rescue boats, utility trucks, response personnel) to high-priority inundated zones.

### 3. Project Purpose
The primary purpose of FloodNode is to reduce emergency reporting latency, eliminate manual transcription errors, prevent data loss during telecommunication blackouts, and provide transparent operational triage support to municipal disaster decision-makers. Rather than acting as a passive management information system (MIS) that merely archives post-disaster statistics, FloodNode provides active operational decision support during the critical 72-hour emergency response window, enabling local disaster authorities to allocate limited life-saving rescue resources where they are most urgently needed.

### 4. Project Objectives
In strict accordance with the University of Nueva Caceres Research Manual (Revised Edition 2025) and academic committee directives, the study is framed as a **Needs Assessment and Feasibility Study (Problem Domain Analysis)** for Capstone 1, laying the empirical and architectural foundation for full software engineering in Capstone 2.

#### 4.1 General Objective
The general objective of this study is to assess the operational needs and determine the operational, technical, legal, and economic feasibility of developing **FloodNode: A Municipal Decision Support System for Flood Emergency Response and Resource Allocation** for the MDRRMC and MDRRMO of Magarao, Camarines Sur.

#### 4.2 Specific Objectives (Structured under the TELOS Feasibility Framework)
1. **Assess Baseline Operational and Regulatory Needs (Operational and Legal Dimensions):** Conduct an empirical baseline assessment documenting field reporting latency, manual consolidation bottlenecks, communication channels, and statutory compliance (RA 10121 disaster mandates and RA 10173 data privacy rules) within the current informal Messenger-based disaster response workflow across all 15 barangays of Magarao.
2. **Evaluate Technical Feasibility of Knowledge-Driven Logic (Technical Dimension):** Determine the technical feasibility of formalizing the MDRRMO's institutional triage heuristics into a transparent, deterministic rule-based priority flagging engine that evaluates structured water levels, historical chronic hazard zones, and vulnerable population counts without complex multi-criteria weighted scoring algorithms.
3. **Evaluate Operational Feasibility and Frontline Receptivity (Operational Dimension):** Evaluate the operational feasibility, digital self-efficacy, and pre-implementation user acceptance toward candidate low-friction digital reporting interfaces among MDRRMO staff and barangay reporting personnel using the Technology Acceptance Model (TAM), targeting a composite weighted mean benchmark of $\bar{x}_w \ge 3.40$ (with post-implementation usability testing benchmarked at $\text{SUS} \ge 68$ reserved for prototype testing in Capstone 2).
4. **Evaluate Algorithmic Decision Concordance (Technical & Decision Validity Dimension):** Determine the preliminary algorithmic concordance of the candidate rule-based priority flagging logic by evaluating whether system-generated priority tiers achieve substantial concordance (targeting raw agreement $P_A \ge 85.0\%$ and linear-weighted Cohen's kappa $\kappa_w \ge 0.70$) against the manual expert triage ratings of experienced MDRRMO personnel when evaluated across standardized historical flood scenarios.
5. **Establish Architectural Specifications and Requirements Traceability (Design Dimension):** Synthesize empirical findings into an ISO/IEC/IEEE 29148-compliant Software Requirements Specification (SRS), a formalized Data Dictionary, and an ISO 9241-210:2019 Human-Centered Design UI prototype specification ensuring end-to-end traceability between ground-level operational pain points and software design constraints.

### 5. Intended Deployment Environment
- **Geographic and Administrative Locale:** Municipality of Magarao, Camarines Sur, Philippines.
- **Topographical Context:** A fourth-class rural municipality encompassing 15 component barangays, situated within the lower Bicol River basin and coastal plains of San Miguel Bay. Magarao is characterized by low-lying alluvial topography, high water tables, tidal backflow, and acute susceptibility to chronic riverine overflow, monsoon depressions, and severe tropical cyclones.
- **Participating Barangays (Complete Census, $N = 15$):**
  1. Barobaybay (Coastal / Surge-prone)
  2. Bell
  3. Carangcang
  4. Carigsa (Tidal influx / River boundary)
  5. Casuray
  6. Monserrat (Chronic flashpoint / Lowland)
  7. Ponong (Coastal / Tidal influx)
  8. San Francisco
  9. San Isidro (Chronic flashpoint — Zone 7 creek overflow)
  10. San Juan
  11. San Miguel
  12. San Pantaleon
  13. Santa Lucia (Chronic flashpoint — Sitio Tabog stream overflow)
  14. Santa Rosa
  15. Santo Tomas (Poblacion border)
- **Deployment Infrastructure:**
  - *Frontline Field Layer:* Responsive mobile Progressive Web App (PWA) operating on low-to-mid-range Android smartphones utilized by Barangay Secretaries and Zone Kagawads, designed for intermittent cellular data (2G/3G/4G) and complete offline field caching.
  - *Municipal Command Layer:* Desktop web dashboard operating at the Magarao MDRRMO Emergency Operations Center (EOC), deployed on local on-premise hardware with local area network (LAN) accessibility during internet outages, with cloud failover synchronization when external backhaul is available.

### 6. Project Scope and Boundaries

#### 6.1 In-Scope Functionalities
- **Structured Digital SitRep Intake:** Mobile data entry capturing standardized flood depths, road passability, and incident details tagged to specific zones.
- **Evacuation and Shelter Monitoring:** Facility-by-facility tracking of displaced families, individual headcounts, capacity saturation, and disaggregated vulnerable demographics (PWDs, senior citizens, pregnant women, infants/children).
- **Offline-First Resilience:** Client-side local queuing (IndexedDB), zero data loss over 72-hour communication blackouts, automatic network state detection, and idempotent background synchronization.
- **Centralized EOC Common Operational Picture:** Automated municipal consolidation rendering color-coded situation tables, interactive zone grids, and aggregated metrics.
- **Deterministic Rule-Based Priority Flagging:** Automated classification of reported zones into High (Tier 1), Medium (Tier 2), and Low (Tier 3) urgency based on water depth thresholds, chronic hazard exposure, and vulnerable populations.
- **Human-in-the-Loop Decision Governance:** Compulsory human authorization for priority flag overrides (with mandatory audit annotations) and explicit Accept / Modify / Reject controls for resource recommendations.
- **Emergency Resource Allocation Matching:** Real-time operational tracking of municipal rescue assets (boats, utility vehicles, response teams) and decision-support matching to high-priority zones.
- **Standardized Institutional Export:** Automated compilation of validated municipal situation reports formatted for transmission to the Provincial DRRMO (PDRRMO).
- **Immutable Security Audit Trail:** Append-only logging of report submissions, field edits, priority overrides, resource state alterations, and report exports.

#### 6.2 Explicit System Boundaries and Non-Goals (Out-of-Scope)
To maintain technical feasibility and avoid critical operational overclaiming, FloodNode strictly enforces the following delimitations:
1. **NOT a Flood Forecasting or Hydrological Simulation System:** FloodNode does not run predictive hydrodynamic models, 2D hydraulic flood routing, or precipitation runoff simulations. It processes observed, reported field conditions.
2. **NOT a Weather Forecasting System:** The system does not forecast meteorological phenomena, typhoon tracks, or barometric pressures.
3. **NOT an Automated Early-Warning Broadcast Platform:** FloodNode does not transmit public cell-broadcast SMS, siren triggers, or mass social media alerts.
4. **NOT an Autonomous Emergency Dispatch System:** The software will never autonomously deploy vehicles, order evacuations, or dispatch personnel. All system outputs are strictly advisory; command authority remains with human officials.
5. **NOT an Open Public Crowdsourcing Application:** Direct citizen registration and unfiltered public chat feeds are excluded to prevent misinformation, panic, trolling, and server congestion during crises. Reporting is restricted to accredited local officials.
6. **NO Relief-Goods Inventory or Commodity Logistics Management:** Managing relief packs, food commodities, and non-food items is the statutory mandate of the Department of Social Welfare and Development (DSWD) and the Municipal Social Welfare and Development Office (MSWDO) (per Functional Requirement **FR12**).
7. **NO Personal Identifiable Information (PII) or Tactical Last-Mile Household GPS Tracking:** To ensure absolute compliance with the Data Privacy Act of 2012 (RA 10173), FloodNode records only aggregate demographic counts per zone. It does not record resident names, private medical histories, or individual household coordinates. Last-mile physical navigation through interior village paths is performed by local Zone Kagawads and BDRRMC marshals at the zone rendezvous point.
8. **NO Weighted Multi-Criteria Scoring (MCDA / AHP / TOPSIS):** As established by primary field data and Functional Requirement **FR14**, FloodNode deliberately rejects arbitrary mathematical weighting algorithms in favor of transparent, deterministic rule-based flagging.

---

# B. Background and Problem Statement

### 1. Existing Situation and Baseline Workflow
In the Municipality of Magarao, disaster response operations are initiated through an administrative hierarchy mandated by Republic Act No. 10121. The operational chain follows a cyclical multi-tier structure:
1. **Provincial Convening:** The Camarines Sur Provincial DRRMC (PDRRMC) convenes and issues weather directives to component LGUs.
2. **Municipal Activation:** The Magarao MDRRMC convenes municipal department heads, the local police (PNP), fire bureau (BFP), and army units, acting as the Incident Management Team (IMT).
3. **Barangay Cascading:** Operational directives cascade to the 15 Barangay Disaster Risk Reduction and Management Committees (BDRRMC).
4. **Ground Observation:** Within each barangay, Barangay Kagawads assigned to specific geographic zones (puroks) observe localized flooding, road conditions, and stranded households.
5. **Informal Transmission:** Kagawads verbally or via SMS communicate observations to the Barangay Secretary. The Secretary compiles these reports and transmits them to the MDRRMO via an informal Facebook Messenger group chat thread.
6. **Manual Synthesis:** A single MDRRMO focal person at the municipal EOC reads the disparate chat messages, manually transcribes figures into an Excel spreadsheet or paper logbook, cross-references external mapping websites, and compiles an official Situation Report (SitRep).
7. **Provincial Transmission:** The compiled municipal SitRep is transmitted up to the PDRRMO within a mandatory same-day (24-hour) reporting window.

```mermaid
flowchart TD
    subgraph Baseline Reporting Workflow (Current Fragile Chain)
        A[PDRRMC Province] -->|Weather Alert & Directives| B[MDRRMC / MDRRMO Magarao]
        B -->|Directives Cascade| C[15 BDRRMCs / Barangay Councils]
        C -->|Zone Monitoring| D[Zone Kagawads / Purok Observers]
        D -->|Verbal / SMS Reports| E[Barangay Secretary]
        E -->|Unstructured Narrative Posts| F[(Informal Facebook Messenger Group Chats)]
        F -->|Manual Reading & Parsing| G[Single MDRRMO Focal Person]
        G -->|Manual Data Entry| H[(Standalone Excel Spreadsheet / Paper Logbook)]
        G -->|Context-Switching Check| I[DOST HazardHunterPH Website]
        G -->|Manual Export & Relay| A
    end
    
    style F fill:#ffcccc,stroke:#cc0000,stroke-width:2px;
    style G fill:#ffcccc,stroke:#cc0000,stroke-width:2px;
    style H fill:#ffcccc,stroke:#cc0000,stroke-width:2px;
```

### 2. Identified Operational Problems: The Seven User Pain Points (PP1–PP7)
Primary empirical investigation—specifically the Key Informant Interview (KII) conducted with frontline Magarao MDRRMO personnel (`context/interview-magarao-mdrrmo.md`) and the master survey of 117 barangay officials (`chapters/chapter4.md`)—revealed seven severe operational pain points:

| Pain Point ID | Core Operational Finding | Ground-Truth Field Evidence | Operational Impact & System Implication |
| :--- | :--- | :--- | :--- |
| **PP1: Unstructured Reporting Chaos** | Field reporting arrives as unformatted, free-text narrative posts with inconsistent structures and missing fields. | 91.5% of barangays ($n=107$) rely on Facebook Messenger group chats; reports mix water heights, evacuee counts, and emotional pleas in single paragraphs. | Inflicts severe cognitive load on EOC staff; missing fields require repeated follow-up calls; high risk of transcription error. |
| **PP2: Single-Person Consolidation Bottleneck** | A lone MDRRMO staff member carries the sole burden of manually compiling and synthesizing data under strict deadlines. | The respondent confirmed she personally consolidates all 15 barangay reports within a strict 24-hour cycle owed to the PDRRMO. | Reporting speed and operational accuracy are directly constrained by the physical stamina and mental bandwidth of one individual. |
| **PP3: Total System Collapse During Peak Crisis** | Commercial electrical grids and cellular communication networks routinely collapse during severe typhoons. | 84.6% of survey respondents ($n=99$) lose cellular signal during floods; during Severe Tropical Storm Kristine (October 2024), total blackout paralyzed communication. | Cloud-only and Messenger-dependent reporting breaks down precisely when floodwaters peak and emergency rescue is critical. Offline-first architecture is mandatory. |
| **PP4: Digital Literacy & Resistance Barriers** | Long-tenured barangay secretaries exhibit hesitation and low self-efficacy toward complex digital enterprise tools. | Survey baseline reveals low self-efficacy in spreadsheet formulas ($\bar{x} = 2.45$); respondent noted secretaries have been in office for decades and avoid complex software. | Candidate tools must feature ultra-simple, progressive disclosure interfaces requiring sub-10-minute onboarding without steep learning curves. |
| **PP5: Documented Negative Finding: Priority Logic Known** | Triage intuition and chronic flood flashpoints are already institutionally known; there is NO scoring deficit. | Respondent unhesitatingly recalled chronic zones (San Isidro Zone 7, Sitio Tabog, coastal areas) and named vulnerable groups as standing top priority. | Proves that complex multi-criteria weighted scoring formulas (AHP/TOPSIS) are inappropriate. The need is capturing and communicating known heuristics, not calculating scores. |
| **PP6: Resource Inventory Drift** | Emergency equipment inventory is tracked via static ledgers and is only ever approximately known. | Equipment is tracked via soft-copy files and physical counts; pre-deployed rescue boats in barangays and recent intakes cause administrative drift. | Dispatchers operate with unverified mental estimates of uncommitted rescue assets, risking delayed response or double-booking. |
| **PP7: Decoupled Hazard Reference Tools** | Hazard baseline data exists in external government platforms detached from active operational reporting. | MDRRMO consults the DOST HazardHunterPH website, but it operates independently of live disaster reporting logs. | Forces personnel into disruptive context-switching between third-party mapping portals and manual incident sheets during live emergencies. |

### 3. Issues with the Current Reporting Process
Under the current Facebook Messenger workflow, reporting is asynchronous and disorganized. Messages arrive out of chronological order, lack standardized terminology (e.g., descriptions like "high water" or "near the store" instead of standardized water level landmarks), and fail to disaggregate vulnerable populations. Evacuee numbers are frequently reported without clarifying whether the figures represent families or individual persons. Furthermore, because chat threads are continuous streams, critical updates become buried under social chatter, inquiries, and media uploads.

### 4. Communication and Connectivity Challenges
The telecommunications infrastructure in Magarao is highly vulnerable to hydrometeorological impacts. Survey data reveals that:
- **84.6% of barangay disaster personnel** experience total loss of cellular signal during flood events.
- **73.5% of personnel** experience commercial electrical power blackouts lasting from 24 to over 72 hours.
- Heavy rainfall causes extreme signal attenuation, reducing 4G/LTE mobile broadband to intermittent 2G or complete disconnection.
Consequently, any system that relies on constant cloud connectivity or real-time API transactions will fail during the peak of a typhoon.

### 5. Emergency Resource Tracking Problems
Magarao possesses a severely limited cache of municipal rescue assets, including motorized fiberglass rescue boats, aluminum utility boats, 6x6 high-clearance transport trucks, and portable generators. Prior to typhoon landfall, the MDRRMO pre-deploys rescue boats to high-risk coastal and riverine barangays. However, because field inventory is tracked via standalone spreadsheets, the central EOC loses real-time visibility into the operational condition and deployment status of these assets. During emergencies, dispatch decisions are made based on approximate verbal recollections, leading to critical deployment delays.

### 6. Why the Proposed System is Needed: User-First Rationale
FloodNode is needed not because local disaster managers lack a software system, but because their existing human workflow suffers from structural friction that endangers human lives. A user-first analysis reveals that:
1. Standardizing field intake reduces data parsing time from hours to seconds.
2. Automating consolidation removes the single-person transcription bottleneck, allowing the focal person to focus on operational dispatch rather than data entry.
3. Providing client-side offline storage guarantees that reports entered during communication blackouts are preserved and automatically transmitted the moment signal flickers back.
4. Formalizing chronic hazard zones into rule-based flags allows the system to check and support the commander's triage intuition rather than replacing it with an unverified mathematical black box.

---

# C. Research Context

### 1. Academic and Institutional Grounding
- **University:** University of Nueva Caceres (UNC), Naga City, Camarines Sur, Philippines.
- **Research Agenda Alignment:** Aligned with the UNC Institutional Research Agenda under *Environmental Conservation / Disaster Risk Management* and *Accelerating Infrastructure Development through Science and Technology*.
- **United Nations Sustainable Development Goals (UN SDGs):**
  - **SDG 11 (Sustainable Cities and Communities):** Target 11.5 (Significantly reduce the number of people affected by water-related disasters).
  - **SDG 13 (Climate Action):** Target 13.1 (Strengthen resilience and adaptive capacity to climate-related hazards and natural disasters).
- **National Statutory Mandates:**
  - **Republic Act No. 10121 (PDRRM Act of 2010):** Sections 2, 12, and 14 requiring LGUs to establish operational disaster risk reduction capabilities and standardized reporting mechanisms.
  - **Republic Act No. 10173 (Data Privacy Act of 2012):** Enforcing data minimization, encryption, and protection of vulnerable citizen records during disaster operations.

### 2. Target Respondents and Stakeholders
The empirical baseline of this research is established through a complete census and stratified sampling across the municipal disaster apparatus:
- **Primary Field Interview:** Frontline Operations Focal Person and Consolidator, Magarao MDRRMO.
- **Survey Master Sample ($n = 117$):**
  - **Barangay Secretaries ($n = 15$, 100% Census):** One accredited reporting secretary from every component barangay in Magarao.
  - **Barangay Zone Kagawads ($n = 102$):** Grassroots council members assigned to monitor specific territorial zones/puroks across all 15 barangays.
- **Executive Reviewers:** Municipal Disaster Risk Reduction and Management Officer, Municipal Mayor (MDRRMC Chairperson), and local Incident Management Team (IMT) commanders.
- **Secondary Data Sources:** Institutional assessments of neighboring Naga City CDRRMO (Sales, 2026), provincial DRRM studies in Camarines Sur (San Jose, 2022; Artiaga & Palaoag, 2023), and historical hydrometeorological damage logs from Severe Tropical Storm Kristine (October 2024).

### 3. Intended Beneficiaries
- **MDRRMO Operations Focal Person:** Relieved of manual transcription and synthesis fatigue; receives automated, structured municipal aggregations.
- **MDRRMC Incident Commanders:** Gain real-time situational awareness, transparent priority queues, and equipment-to-zone recommendations.
- **Barangay Secretaries and Zone Kagawads:** Empowered with a lightweight, offline-resilient reporting tool that guarantees their field observations reach municipal authorities.
- **Vulnerable Community Residents:** Protected by prioritized, risk-informed rescue asset allocation during live inundation events without compromising personal data privacy.
- **Camarines Sur PDRRMO:** Receives standardized, validated municipal SitReps on a predictable 24-hour cycle.

### 4. Data Gathering Activities
The research team executed four primary empirical data collection activities:
1. **Key Informant Interview (KII):** A semi-structured interview conducted with the Magarao MDRRMO operational staff, transcribed, translated from Bikol/Tagalog, and synthesized into evidence-backed findings (`context/interview-magarao-mdrrmo.md`).
2. **Comprehensive Field Survey ($n = 117$):** Administration of a validated 7-part questionnaire across all 15 barangays measuring baseline communication channels, disaster reporting practices, telecommunication outage durations, digital self-efficacy (DSE), and pre-implementation Technology Acceptance Model (TAM) dimensions (`context/survey-responses.csv`).
3. **Secondary Disaster Document Analysis:** Review of the Magarao Comprehensive Land Use Plan (CLUP), DOST HazardHunterPH municipal flood assessments, and regional DRRM literature.
4. **Exploratory Concordance Trial ($m = 10$):** Extraction of 10 historical flood scenarios from past disaster events (including STS Kristine) to benchmark the candidate rule-based priority flagging logic against human expert triage ratings.

### 5. Relevant Operational Frameworks
- **Rapid Damage and Needs Assessment (RDANA):** FloodNode supports and incorporates RDANA data collection standards (structural damage categories, affected families, critical infrastructure status) during the active response and early recovery phases.
- **Pre-Disaster Risk Assessment (PDRA):** The system maintains light pre-disaster contextual information (master lists of flood-prone zones, shelter directories, baseline equipment inventory) to support pre-positioning.
- **Incident Command System (ICS):** System roles and workflows directly mirror ICS principles, establishing clear operational boundaries between ground observers, reporting officers, and command personnel.

### 6. Research Objectives and Methodological Alignment (TELOS Framework)

```
+-------------------------------------------------------------------------------------------------------------+
|                                    TELOS FEASIBILITY EVALUATION MATRIX                                      |
+-------------------------------------------------------------------------------------------------------------+
| Dimension       | Research Objective & Empirical Focus             | Analytical Method & Data Source        |
+-----------------+--------------------------------------------------+----------------------------------------+
| **Technical**   | Algorithmic concordance of rule-based logic;     | Concordance trial ($m = 10$), Cohen's   |
|                 | offline store-and-forward architecture fit.      | linear-weighted kappa ($\kappa_w$).    |
+-----------------+--------------------------------------------------+----------------------------------------+
| **Economic**    | Resource requirements within 4th-class municipal | Hardware inventory, device census,     |
|                 | fiscal constraints; zero added licensing costs.  | open-source stack sustainability.      |
+-----------------+--------------------------------------------------+----------------------------------------+
| **Legal**       | Compliance with RA 10121 (LGU disaster mandate)  | Statutory audit; zero PII data         |
|                 | and RA 10173 (Data Privacy Act of 2012).         | minimization architecture.             |
+-----------------+--------------------------------------------------+----------------------------------------+
| **Operational** | User receptivity, digital self-efficacy, and fit | TAM Likert survey ($n = 117$),         |
|                 | with frontline municipal reporting workflows.    | Spearman's rank correlation ($\rho$).  |
+-----------------+--------------------------------------------------+----------------------------------------+
| **Schedule**    | Completion of needs assessment, modeling, and    | Phased SDLC Gantt milestone tracking   |
|                 | prototype within the Aug–Dec 2026 academic term. | (Milestones 1–5).                      |
+-------------------------------------------------------------------------------------------------------------+
```

### 7. Research Limitations and Methodological Considerations
- **Preliminary Concordance Sample Size ($m = 10$):** In Capstone 1, concordance testing was conducted on an exploratory set of 10 historical scenarios. While raw agreement was $90.0\%$ and linear-weighted kappa was $\kappa_w = 0.8913$, the small sample size yields a wide Clopper-Pearson 95% exact confidence interval ($[55.5\%, 99.7\%]$). This is explicitly treated as a preliminary proof-of-concept, with a formal commitment to an expanded 30-to-50 scenario vignette bank in Capstone 2.
- **Pre-Implementation Instrument Framing:** Survey responses on hypothetical tool utility (TAM items Q54–Q63) are subject to acquiescence and optimistic hypothetical bias. Consequently, the research treats survey ratings not as summative validation of FloodNode, but as user-defined architectural prerequisites (e.g., Q59 rating of $\bar{x} = 4.28$ proves that offline capability is non-negotiable).
- **Usability Testing Scope:** Summative usability testing using the System Usability Scale (targeting $\text{SUS} \ge 68$) cannot be executed on paper surveys and is formally reserved for live prototype testing in Capstone 2.
- **Administrative Compliance vs. Voluntary Adoption:** Statistical analysis revealed that correlations between Perceived Usefulness/Ease of Use and Behavioral Intention were not statistically significant ($p > 0.40$). This reflects the public-sector organizational reality: frontline disaster workers adopt tools based on municipal executive mandates rather than discretionary consumer preference.

---

# D. Stakeholders and User Roles

FloodNode defines distinct administrative roles aligned with the statutory Incident Command System (ICS) and municipal DRRM coordination hierarchy:

```
                                  +---------------------------------+
                                  |         PDRRMO PROVINCE         |
                                  |     (External Report Sink)      |
                                  +---------------------------------+
                                                   ▲
                                                   │ PDRRMO_EXPORT (Standard SitRep)
                                                   │
                                  +---------------------------------+
                                  |    MDRRMC INCIDENT COMMANDER    |
                                  |    (Executive Decision-Maker)   |
                                  +---------------------------------+
                                                   ▲
                                                   │ Approved Deployments / Overrides
                                                   │
                                  +---------------------------------+
                                  |     MDRRMO EOC FOCAL PERSON     |
                                  |    (Municipal Consolidator)     |
                                  +---------------------------------+
                                                   ▲
                                                   │ Synchronized Digital SitReps
                                                   │
                                  +---------------------------------+
                                  |       BARANGAY SECRETARY        |
                                  |  (Accredited Reporting Officer) |
                                  +---------------------------------+
                                                   ▲
                                                   │ Verbal / SMS Field Observations
                                                   │
                                  +---------------------------------+
                                  |      BARANGAY ZONE KAGAWAD      |
                                  |     (Ground Purok Observer)     |
                                  +---------------------------------+
```

### 1. Detailed Stakeholder Matrix

| Stakeholder Role | Administrative Position | Core System Responsibilities | Access Level & UI View | Operational Interaction Boundaries |
| :--- | :--- | :--- | :--- | :--- |
| **Barangay Zone Kagawad / Observer** | Ground Observer / Purok Representative | Observes physical flood depths, road cut-offs, and stranded households; relays raw data to Secretary. | No Direct System Account (relays data verbally or via SMS). | Informant only. Does not enter data into the system directly to maintain strict data validation and accountability. |
| **Barangay Secretary** | Accredited Barangay Reporting Officer | Compiles zone reports into structured digital SitReps; logs shelter occupancy; submits data; manages local sync queue. | **Role: `BARANGAY_SECRETARY`**<br>Mobile PWA: Simplified 3-step intake, local sync manager, submission history. | Limited strictly to their assigned barangay. Cannot view or edit reports from other barangays or access resource matching. |
| **MDRRMO Operations Focal Person** | Municipal Consolidator / EOC Duty Officer | Monitors inbound SitReps from all 15 barangays; reviews automated priority flags; logs flag overrides; manages resource inventory. | **Role: `MDRRMO_FOCAL` / `MDRRMO_ADMIN`**<br>Desktop Web: Consolidated situation table, interactive map, override dialogs, asset ledger. | Can view municipal-wide data, input and update asset statuses, manually override priority flags with text reasons, and export reports. |
| **MDRRMC Incident Commander** | Municipal Mayor / MDRRMO Chief / IMT Head | Reviews consolidated common operational picture; evaluates priority queues; formally authorizes resource deployments. | **Role: `MDRRMC_VIEWER` / `COMMANDER`**<br>Large-Screen EOC Briefing Display & Mobile Executive View. | Full executive view. Has explicit `Accept`, `Modify`, and `Reject` authority over system resource recommendations. |
| **Camarines Sur PDRRMO** | Provincial DRRMO / Provincial EOC | Receives official consolidated municipal SitReps for provincial situational awareness and secondary asset mobilization. | **External Entity (Report Sink)**<br>Receives exported PDF/CSV transmission packages. | No direct database login. Interacts strictly via standardized exported data packages aligned with provincial templates. |
| **Augmenting Agencies (BFP, PNP, Army, Coast Guard, Volunteers)** | Response Partners (Bureau of Fire, Police, Military, Gryphon) | Provide personnel, heavy vehicles, and specialized water rescue teams to augment municipal operations. | **Role: `AGENCY_VIEWER` (Could Scope)**<br>Read-only tactical deployment view or manual resource logging. | Operational collaborators. Can view where their augmented support is assigned to prevent duplicate deployments. |
| **System Administrator** | SCIS Technical Team / LGU IT Officer | Manages user accounts, enforces RBAC, audits security logs, configures hazard baseline parameters, manages backups. | **Role: `SYSTEM_ADMIN`**<br>Desktop Administration Panel: User management, audit ledger viewer, system configuration. | Maintains technical infrastructure, database integrity, and encryption keys. Cannot alter operational disaster decisions. |

---

# E. System Modules and Functionalities

The FloodNode architecture is structured around **four core functional modules** supported by centralized audit and administration subsystems:

```
+---------------------------------------------------------------------------------------------------------+
|                                         FLOODNODE PIPELINE FLOW                                         |
+---------------------------------------------------------------------------------------------------------+
|                                                                                                         |
|   +-----------------------+     +-----------------------+                                               |
|   |       MODULE 1        |     |       MODULE 2        |                                               |
|   |   Incident & SitRep   |     |      Evacuation &     |                                               |
|   |       Reporting       |     | Vulnerability Monitor |                                               |
|   +-----------------------+     +-----------------------+                                               |
|               │                             │                                                           |
|               +--------------+--------------+                                                           |
|                              │                                                                          |
|                              ▼                                                                          |
|                   [ COLLECT -> CONSOLIDATE ]                                                            |
|               Digital SitReps, Water Levels,                                                            |
|               Evacuee Counts, PWD/Senior Data                                                           |
|                              │                                                                          |
|                              ▼                                                                          |
|                   +---------------------+                                                               |
|                   |      MODULE 3       |                                                               |
|                   | Flood Priority &    |                                                               |
|                   | Assessment Scoring  |                                                               |
|                   +---------------------+                                                               |
|                              │                                                                          |
|                              ▼                                                                          |
|                   [ ANALYZE -> PRIORITIZE ]                                                             |
|               Cross-reference Hazard Zones,                                                             |
|               Rule-Based Priority Flagging                                                              |
|                              │                                                                          |
|                              ▼                                                                          |
|                   +---------------------+                                                               |
|                   |      MODULE 4       |                                                               |
|                   | Resource Allocation |                                                               |
|                   |   & Recommendation  |                                                               |
|                   +---------------------+                                                               |
|                              │                                                                          |
|                              ▼                                                                          |
|                   [ RECOMMEND -> DECIDE ]                                                               |
|               Equipment-to-Zone Matching,                                                               |
|               MDRRMO Human Authorization                                                                |
|                                                                                                         |
+---------------------------------------------------------------------------------------------------------+
```

---

### 1. Module 1: Incident & SitRep Reporting Module
- **Pipeline Stage:** $\mathbf{Collect \longrightarrow Consolidate}$
- **Purpose:** Serve as the primary operational intake for localized flood conditions, replacing unstructured Facebook Messenger chats with standardized digital situational reports.
- **Intended Users:** Barangay Secretary (Primary Submitter), MDRRMO Operations Focal Person (Reviewer).
- **Main Functionalities:**
  - Secure offline-capable user authentication for accredited Barangay Secretaries.
  - Standardized digital SitRep form with mandatory structured fields.
  - Standardized water level landmark selection (`No Flooding`, `Ankle`, `Knee`, `Waist`, `Chest`, `Above Head / Roof`).
  - Road passability status logging (`Passable`, `Light Vehicles Only`, `Not Passable / Submerged`).
  - Specific incident categorization (e.g., creek overflow, culvert blockage, electrical hazard, trapped household).
  - Client-side offline queuing via IndexedDB during telecommunications blackouts.
  - Automatic background synchronization upon reconnection with visual delivery indicators (`Pending Sync` vs. `Synchronized`).
  - Immutable creation timestamps and client-side idempotency tracking to prevent duplicate submissions.
- **Inputs:** Submitter credentials, Barangay ID, Zone/Purok ID, Water Level code, Road Status code, Incident Flag, Incident Narrative, Local Timestamp.
- **Processing:** Client-side field validation; generation of UUID (`SITREP_ID`); attachment of submitter session token; offline buffering check; background HTTP POST transmission to `/api/v1/sitreps`.
- **Outputs:** Stored `SITREP_RECORD` in database; submission acknowledgement with sync status to client device; audit log trigger.
- **Related Database Entities:** `D1: SITREP_FILE`, `D6: USER_ACCOUNT_FILE`, `D5: AUDIT_LOG`.
- **Dependencies:** Relies on `FLOOD_ZONE_FILE` for valid zone identifiers; feeds into Module 3.
- **Implementation Status:** 
  - *Conceptual & HCI Design:* Fully completed (Screen flows 1–6 in Figma prototype; detailed in `chapters/UX_Case_Study_FloodNode.md`).
  - *Requirements Specification:* Fully completed (FR1.1–FR1.9 in `system-requirements-specification.md`).
  - *Software Implementation:* Planned for Capstone 2 (Vue/React PWA + IndexedDB + Node.js endpoint).

---

### 2. Module 2: Evacuation & Vulnerability Monitoring Module
- **Pipeline Stage:** $\mathbf{Collect \longrightarrow Consolidate}$
- **Purpose:** Capture and track displaced household metrics, shelter occupancy rates, and disaggregated vulnerable demographic headcounts across all designated evacuation facilities.
- **Intended Users:** Barangay Secretary / Camp Manager, MDRRMO Focal Person.
- **Main Functionalities:**
  - Pre-registered municipal evacuation center directory selection and temporary shelter registration.
  - Shelter occupancy metrics entry (Displaced Families count, Total Individual Headcount, Facility Capacity Ceiling).
  - Automated mathematical calculation of occupancy percentage and remaining capacity.
  - Visual shelter saturation indicators (`Normal` <75%, `Near Capacity` 75%–99%, `Full / Over Capacity` $\ge$100%).
  - Disaggregated vulnerable sector tracking (PWDs, Senior Citizens [60+], Pregnant/Lactating Women, Infants/Children [0–5]).
  - Stranded household tracking (count of unevacuated individuals remaining in inundated zones awaiting rescue extraction).
  - Municipal-wide automated aggregation across all 15 barangays.
- **Inputs:** Facility ID, Displaced Families count, Displaced Individuals count, Maximum Capacity, Vulnerable Demographic tags with counts.
- **Processing:** Numerical consistency checks (verifying individual counts logically align with family totals); calculation of occupancy percentage:
  $$\text{Occupancy \%} = \left(\frac{\text{Total Individuals}}{\text{Capacity Ceiling}}\right) \times 100$$
- **Outputs:** Active shelter occupancy ledger; municipal displaced population summary; feeds demographic vulnerability counts into Module 3.
- **Related Database Entities:** `D1: SITREP_FILE` (`VULNERABLE_POP_TAG`), `D5: AUDIT_LOG`.
- **Dependencies:** Operates concurrently with Module 1; directly feeds vulnerable counts into Module 3.
- **Implementation Status:** 
  - *Conceptual & HCI Design:* Fully completed (Screen 3 and Screen 10 in Figma prototype).
  - *Requirements Specification:* Fully completed (FR2.1–FR2.8 in `system-requirements-specification.md`).
  - *Software Implementation:* Planned for Capstone 2.

---

### 3. Module 3: Flood Priority Assessment & Scoring Module
- **Pipeline Stage:** $\mathbf{Analyze \longrightarrow Prioritize}$
- **Purpose:** Ingest consolidated situational and vulnerability data, evaluate conditions against known chronic hazard baselines using deterministic conditional logic, and generate transparent priority urgency queues with human override capabilities.
- **Intended Users:** MDRRMO Operations Focal Person (Primary Operator), MDRRMC Incident Commander (Reviewer).
- **Main Functionalities:**
  - Automated ingestion of synchronized SitReps and vulnerability metrics.
  - Cross-referencing reported zones against a pre-classified baseline master list of historically vulnerable flood zones (e.g., San Isidro Zone 7, Sitio Tabog in Santa Lucia, coastal Barobaybay/Ponong, Carigsa).
  - Deterministic rule-based priority tier assignment:
    - **High Priority (Tier 1):** Water level $\ge$ Chest Depth, OR Zone matches known chronic flashpoint with rising water, OR presence of stranded vulnerable individuals (PWD, bedridden, elderly).
    - **Medium Priority (Tier 2):** Water level Waist-to-Knee Depth with limited vehicle passability, OR evacuation center near capacity ($\ge$75%).
    - **Low Priority (Tier 3):** Water level Ankle Depth, roads passable to all vehicles, no stranded vulnerable individuals.
  - Color-coded visual Common Operational Picture (Red = Tier 1, Amber = Tier 2, Green = Tier 3) with secondary text and shape badges for accessibility.
  - Transparent rule justification display (showing the exact condition that triggered the flag).
  - Mandatory Human-in-the-Loop (HITL) manual override interface requiring a mandatory text justification.
  - Filterable and sortable municipal assessment queue.
- **Inputs:** Synchronized SitReps, zone vulnerability metrics, `FLOOD_ZONE_FILE` hazard classifications, manual override inputs.
- **Processing:** Execution of deterministic IF-THEN conditional rules; logging of system flag; evaluation of manual override inputs; audit entry generation.
- **Outputs:** `PRIORITY_FLAG_RECORD` (System Flag Level, Override Flag Level, Annotation); prioritized municipal response queue; triggers Module 4 asset matching.
- **Related Database Entities:** `D2: FLOOD_ZONE_FILE`, `D4: PRIORITY_FLAG_FILE`, `D5: AUDIT_LOG`.
- **Dependencies:** Ingests outputs from Modules 1 and 2; feeds prioritized zone list into Module 4.
- **Implementation Status:** 
  - *Logic Formulation & Modeling:* Fully modeled and validated in Python (`revisions/analysis/concordance_analysis.py`).
  - *Concordance Validation:* Preliminary trial on $m = 10$ historical scenarios completed ($P_A = 90.0\%, \kappa_w = 0.8913$).
  - *HCI & UI Design:* Fully completed (Screens 12–14 in Figma prototype).
  - *Software Implementation:* Planned for Capstone 2 (PostgreSQL rules engine / backend service).

---

### 4. Module 4: Resource Allocation & Recommendation Module
- **Pipeline Stage:** $\mathbf{Recommend \longrightarrow Decide}$
- **Purpose:** Track real-time status and deployment locations of scarce municipal emergency rescue assets, match assets to prioritized zones using rule-based decision support, and record human command authorizations.
- **Intended Users:** MDRRMC Incident Commander (Decision-Maker), MDRRMO Logistics / Resource Officer (Asset Tracker).
- **Main Functionalities:**
  - Active operational registry of municipal rescue equipment (Motorized Fiberglass Boats, Aluminum Utility Boats, High-Clearance Transport Trucks, Ambulances, Response Teams, Water Rescue Kits).
  - Real-time asset operational status tracking (`Available / In-Station`, `Pre-Deployed to Barangay`, `Dispatched / En Route`, `On-Mission`, `Under Maintenance / Unserviceable`).
  - Rule-based asset-to-zone decision-support matching:
    - *Rule 1:* If Zone = High Priority AND Depth $\ge$ Chest Depth AND Road = Impassable $\longrightarrow$ Recommend *Motorized Fiberglass Rescue Boats* or *Inflatable Rubber Boats*.
    - *Rule 2:* If Zone = Medium/High Priority AND Depth = Knee-to-Waist Depth AND Road = Light Vehicles Only $\longrightarrow$ Recommend *High-Clearance Transport / 6x6 Dump Trucks*.
    - *Rule 3:* If Shelter = Near Capacity ($\ge$75%) with high vulnerable count $\longrightarrow$ Recommend *Medical Response Team* and auxiliary transport.
  - Interactive recommendation dashboard displaying Target Zone, Recommended Asset, Matched Justification Rule, and Operational Status.
  - Compulsory Human Command Authorization: System strictly prohibits autonomous dispatch; provides explicit `Accept`, `Modify`, and `Reject` action buttons for the Incident Commander.
  - Automatic status updating to `Dispatched` upon human acceptance; prevention of asset double-booking.
- **Inputs:** Validated priority queue from Module 3, current `RESOURCE_FILE` registry, Incident Commander authorization commands.
- **Processing:** Execution of equipment-matching conditional logic; validation of asset availability; state transition management; generation of deployment summary ledger.
- **Outputs:** Active resource deployment ledger; timestamped resource dispatch logs; consolidated Resource Deployment Summary.
- **Related Database Entities:** `D3: RESOURCE_FILE`, `D5: AUDIT_LOG`.
- **Dependencies:** Ingests priority rankings from Module 3; outputs data to Process 5.0 (PDRRMO Exporter).
- **Implementation Status:** 
  - *Conceptual & HCI Design:* Fully completed (Screens 18–20 in Figma prototype).
  - *Requirements Specification:* Fully completed (FR4.1–FR4.9 in `system-requirements-specification.md`).
  - *Software Implementation:* Planned for Capstone 2.

---

### 5. Supporting Subsystems (Processes 5.0, 6.0, and 7.0)
- **Process 5.0: Standardized PDRRMO Report Generator:** Compiles consolidated municipal SitReps, shelter statistics, priority classifications, and resource deployments into standardized provincial reporting formats (PDF/CSV) to satisfy the 24-hour PDRRMO reporting mandate.
- **Process 6.0: System Audit Trail Logger:** Enforces accountability by automatically capturing an immutable, append-only log of every report submission, field edit, priority flag override, and resource status change with user ID and timestamp metadata.
- **Process 7.0: User Account & Access Administration:** Manages user credentials, enforces Role-Based Access Control (RBAC), and secures sensitive demographic data in compliance with RA 10173.

---

# F. System Workflows

### 1. Incident Reporting and Offline-First Synchronization Workflow

```mermaid
sequenceDiagram
    autonumber
    actor Kagawad as Zone Kagawad / Observer
    actor Sec as Barangay Secretary
    participant PWA as Mobile PWA Client (IndexedDB)
    participant Net as Network Connection Monitor
    participant Srv as Municipal Backend API
    participant DB as PostgreSQL Database
    actor Focal as MDRRMO Focal Person

    Kagawad->>Sec: Relays localized flood depth, road status, and stranded counts
    Note over Sec,PWA: Offline-Capable Field Data Entry
    Sec->>PWA: Enters Zone ID, Water Level, Road Status, and Demographics
    PWA->>PWA: Generates UUID, attaches local timestamp & session token
    
    alt Network Disconnected / Storm Blackout
        PWA->>PWA: Cache record in IndexedDB sync queue (SYNC_STATUS = 'PENDING_SYNC')
        PWA-->>Sec: Displays visual badge: "Saved Locally (Pending Sync)"
    else Network Restored / Connected
        PWA->>Srv: Transmits queued SitRep records via HTTP POST
        Srv->>Srv: Verifies user role & performs idempotency check
        Srv->>DB: Persists SITREP_RECORD into D1
        Srv->>DB: Appends audit entry into D5
        Srv-->>PWA: HTTP 201 Created (Acknowledgement + Timestamp)
        PWA->>PWA: Updates local record: SYNC_STATUS = 'SYNCED'
        PWA-->>Sec: Displays visual badge: "Synchronized (Delivered)"
        Srv-->>Focal: Pushes real-time update to Consolidated Dashboard
    end
```

### 2. Situational Consolidation and Priority Assessment Workflow

```mermaid
sequenceDiagram
    autonumber
    participant DB as PostgreSQL Database
    participant RuleEng as Rule-Based Priority Engine
    participant Dash as EOC Consolidated Dashboard
    actor Focal as MDRRMO Focal Person
    actor Cmdr as MDRRMC Incident Commander

    DB->>RuleEng: Ingests new SITREP_RECORD and VULNERABLE_POP_TAG
    DB->>RuleEng: Queries baseline FLOOD_ZONE_FILE for reported zone
    RuleEng->>RuleEng: Evaluates deterministic rules (Depth >= Chest? Chronic Zone? PWDs stranded?)
    RuleEng->>DB: Persists SYSTEM_FLAG_LEVEL (High / Med / Low) into D4
    RuleEng->>Dash: Updates Consolidated Common Operational Picture
    
    Dash-->>Focal: Displays color-coded priority queue with rule trigger justification
    
    opt Human Override of Priority Flag
        Focal->>Dash: Triggers Manual Override (e.g., Promote Med to High)
        Focal->>Dash: Submits mandatory justification text (e.g., "Tidal backflow velocity")
        Dash->>DB: Persists OVERRIDE_FLAG_LEVEL, OVERRIDE_ANNOTATION, USER_ID into D4
        Dash->>DB: Logs override transaction in D5 (AUDIT_LOG)
    end
    
    Dash-->>Cmdr: Renders validated priority list for resource matching
```

### 3. Emergency Resource Matching and Human-in-the-Loop Decision Workflow

```mermaid
sequenceDiagram
    autonumber
    participant DB as PostgreSQL Database
    participant MatchEng as Resource Matching Engine
    participant Dash as Command Center Review Panel
    actor Cmdr as MDRRMC Incident Commander
    actor Field as Municipal Rescue Team / Drivers

    DB->>MatchEng: Ingests validated Tier 1 (High Priority) zones
    DB->>MatchEng: Queries active RESOURCE_FILE (Status = 'AVAILABLE')
    MatchEng->>MatchEng: Applies matching rules (Chest flood + Impassable road = Rescue Boat)
    MatchEng->>Dash: Presents candidate recommendation (Asset ID, Target Zone, Matched Rule)
    
    Note over Dash,Cmdr: Mandatory Human Command Authorization (HITL)
    Dash-->>Cmdr: Prompts Commander with [ACCEPT] [MODIFY] [REJECT]
    
    alt Commander Accepts Recommendation
        Cmdr->>Dash: Clicks [ACCEPT]
        Dash->>DB: Updates asset status: CURRENT_STATUS = 'DISPATCHED'
        Dash->>DB: Records target zone and deployment timestamp
        Dash->>DB: Logs authorization in D5 (AUDIT_LOG)
        Dash-->>Field: Issues physical deployment order / dispatch slip
    else Commander Modifies Recommendation
        Cmdr->>Dash: Clicks [MODIFY] (Selects alternative vehicle or team)
        Dash->>DB: Updates alternative asset to 'DISPATCHED' with override note
    else Commander Rejects Recommendation
        Cmdr->>Dash: Clicks [REJECT] with operational reason
        Dash->>DB: Retains asset as 'AVAILABLE'; logs rejection in audit trail
    end
```

### 4. PDRRMO Reporting and Monitoring Workflow
1. At the conclusion of the operational shift or preceding the 24-hour provincial deadline, the MDRRMO Focal Person selects the active reporting window in the dashboard.
2. The system queries `D1` (Sitreps), `D2` (Zones), `D3` (Resources), and `D4` (Priority Flags), aggregating metrics across all 15 barangays.
3. The system generates a standardized `CONSOLIDATED_REPORT` detailing total displaced families, active shelter headcounts, disaggregated vulnerable counts, flooded zone statuses, and deployed rescue equipment.
4. The Focal Person reviews the generated summary and executes the export function (`PDF` or `CSV` format).
5. The export transaction is written to `D5: AUDIT_LOG`, and the formatted package is transmitted to the Camarines Sur PDRRMO Emergency Operations Center via radio, official email, or physical courier.

---

# G. Business Rules and System Logic

### 1. Priority Flagging Rules and Urgency Logic
In accordance with Functional Requirement **FR14**, FloodNode deliberately rejects multi-criteria weighted scoring algorithms. The system executes transparent, deterministic conditional rules that evaluate live field inputs against pre-classified institutional hazard baselines:

```
+--------------------------------------------------------------------------------------------------------------------------+
|                                        DETERMINISTIC PRIORITY FLAGGING RULES                                             |
+--------------------------------------------------------------------------------------------------------------------------+
| Operational Tier       | Exact Triggering Logic Conditions                                      | Advisory Action        |
+------------------------+------------------------------------------------------------------------+------------------------+
| **High Priority**      | - Reported Water Level IN ('CHEST', 'ROOF')                            | Immediate life-safety  |
| **(Tier 1 - Red)**     |   OR (Reported Zone IS_CHRONIC = TRUE AND Water Level >= 'KNEE')       | extraction; prioritize |
|                        |   OR Reported Stranded Vulnerable Individuals (PWD/Elderly) > 0        | motorized rescue boats |
|                        |   OR Immediate Structural Collapse / Electrical Hazard Reported = TRUE | and search teams.      |
+------------------------+------------------------------------------------------------------------+------------------------+
| **Medium Priority**    | - Reported Water Level = 'WAIST' AND IS_CHRONIC = FALSE                | Evacuation assistance; |
| **(Tier 2 - Amber)**   |   OR Road Status = 'LIGHT_VEHICLES_ONLY' AND Water Level = 'KNEE'      | deploy high-clearance  |
|                        |   OR Evacuation Shelter Capacity Saturation >= 75%                     | transport trucks and   |
|                        |   OR Rising Floodwaters reported with no immediate stranded lives      | medical support teams. |
+------------------------+------------------------------------------------------------------------+------------------------+
| **Low Priority**       | - Reported Water Level IN ('ANKLE', 'NO_FLOODING')                     | Routine monitoring;    |
| **(Tier 3 - Green)**   |   AND Road Status = 'PASSABLE'                                         | periodic check-ins;    |
|                        |   AND Stranded Vulnerable Individuals = 0                              | no asset deployment    |
|                        |   AND Evacuation Shelter Capacity Saturation < 75%                     | currently required.    |
+--------------------------------------------------------------------------------------------------------------------------+
```

### 2. Operational Asset Matching Rules

```
+--------------------------------------------------------------------------------------------------------------------------+
|                                         RESOURCE-TO-ZONE MATCHING RULES                                                  |
+--------------------------------------------------------------------------------------------------------------------------+
| Rule Identifier | Trigger Conditions in Target Zone                      | Recommended Rescue Asset Category             |
+-----------------+--------------------------------------------------------+-----------------------------------------------+
| **MATCH-RULE-1**| Priority Tier = 'HIGH' AND Water Level >= 'CHEST'      | Motorized Fiberglass Rescue Boat OR           |
|                 | AND Road Status = 'NOT_PASSABLE'                       | Heavy Inflatable Rubber Boat with Outboard    |
+-----------------+--------------------------------------------------------+-----------------------------------------------+
| **MATCH-RULE-2**| Priority Tier = 'HIGH'/'MEDIUM' AND Water Level='KNEE' | High-Clearance 6x6 Utility Dump Truck OR      |
|                 | AND Road Status = 'LIGHT_VEHICLES_ONLY'                | Heavy Disaster Transport Vehicle              |
+-----------------+--------------------------------------------------------+-----------------------------------------------+
| **MATCH-RULE-3**| Evacuation Center Status = 'NEAR_CAPACITY' (>=75%)     | Municipal Medical Response Team AND           |
|                 | AND Disaggregated Elderly/PWD Count > 10               | Auxiliary Transport for Secondary Relocation  |
+-----------------+--------------------------------------------------------+-----------------------------------------------+
| **MATCH-RULE-4**| Submerged Roadway Approach / Night Operations          | Portable Diesel Generator + High-Output       |
|                 | Reported = TRUE                                        | Floodlight Tower Kit                          |
+--------------------------------------------------------------------------------------------------------------------------+
```

### 3. Formal System Business Rules (BR-01 to BR-17)
As specified in the SRS Data Dictionary (`deliverables/FloodNode_Data_Dictionary.md`):

| Rule ID | Statement of Business Rule and Data Constraint | Traced Requirement |
| :--- | :--- | :--- |
| **BR-01** | `SITREP_ID` must be an immutable, universally unique identifier generated at record creation. | FR1.4, FR1.8 |
| **BR-02** | Every SitRep submission must reference a valid, pre-registered `BARANGAY_ZONE_ID` existing in the master `FLOOD_ZONE_FILE`. | FR1.2, FR3.2 |
| **BR-03** | Priority flags are derived exclusively from deterministic rule-based matching against known hazard classifications. The system must not implement weighted multi-criteria scoring. | FR3.3, FR14 |
| **BR-04** | When an MDRRMO operator overrides a system-generated priority flag, the original `SYSTEM_FLAG_LEVEL` must be preserved alongside `OVERRIDE_FLAG_LEVEL`, `OVERRIDE_ANNOTATION`, and `OVERRIDE_BY`. | FR3.6, FR3.7, FR9 |
| **BR-05** | An emergency resource item (`RESOURCE_ID`) may be assigned `DEPLOYED` or `ON_MISSION` status to at most one target zone at any given time. Double-allocation is prohibited. | FR4.2, FR4.8 |
| **BR-06** | Audit log entries (`LOG_ENTRY_ID`) are strictly append-only. Once committed, log records cannot be updated, overwritten, or deleted by any user role. | FR8, FR3.7 |
| **BR-07** | SitRep records queued offline (`SYNC_STATUS = 'PENDING_SYNC'`) must automatically synchronize within 60 seconds upon network restoration. | FR1.6, NFR2, NF1.2 |
| **BR-08** | Client-side devices must persistently retain unsynchronized local records for a minimum of 72 hours without data purge during total power/cellular collapse. | NFR5, NF1.1 |
| **BR-09** | Personal data elements (`USER_FULL_NAME`, contact numbers) and sensitive demographic totals must be encrypted at rest and in transit per RA 10173. Zero resident PII may be stored. | NFR3, NF2.1 |
| **BR-10** | Access to system functions is governed strictly by Role-Based Access Control (`USER_ROLE`). Barangay Secretaries can submit reports only for their assigned barangay. | FR1.1, BR-10 |
| **BR-11** | The consolidated MDRRMO dashboard must refresh situational metrics within 3 seconds of receiving new or synchronized field transactions. | NFR4, ONF4 |
| **BR-12** | The user interface must attain a minimum System Usability Scale (SUS) score of 68 during post-implementation prototype testing in Capstone 2. | NFR1, ONF1 |
| **BR-13** | The system does not manage relief-goods inventory, commodity warehousing, or relief distribution (statutory DSWD/MSWDO mandate). | FR12 |
| **BR-14** | The system does not generate weather forecasts, flood predictions, or public warning broadcasts. | FR13 |
| **BR-15** | Numerical fields (`EVACUEE_COUNT`, individual headcounts) must be non-negative integers. Negative values are rejected at client-side validation. | NF2.2 |
| **BR-16** | Referential integrity must be strictly maintained across SitReps, Flood Zones, Priority Flags, and User Accounts via foreign key constraints. | Data Integrity |
| **BR-17** | Tagging disaggregated vulnerable counts within a SitRep is optional but, when present, individual counts must be positive integers ($\ge 1$). | FR2.5, FR7 |

---

# H. Technical Architecture

### 1. Architectural Overview and Paradigms
FloodNode is architected as a **Knowledge-Driven, Offline-First Decision Support System**. It avoids heavy, bandwidth-intensive microservice architectures in favor of a resilient, lightweight client-server model tailored to rural infrastructure constraints:

```
+---------------------------------------------------------------------------------------------------------+
|                                    FLOODNODE TECHNICAL ARCHITECTURE                                     |
+---------------------------------------------------------------------------------------------------------+
|                                                                                                         |
|   [ FRONTLINE CLIENT TIER ]                                                                             |
|   +-------------------------------------------------------------------------------------------------+   |
|   | Progressive Web App (PWA) — HTML5, CSS3, Modern JavaScript                                      |   |
|   | • Responsive Field Intake UI (Mobile Viewport >= 360px)                                         |   |
|   | • Service Worker (Offline Resource Caching & Background Sync API)                               |   |
|   | • Local Storage Layer: IndexedDB (SitRep Queue & 72h Persistent Buffer)                          |   |
|   +-------------------------------------------------------------------------------------------------+   |
|                                                   ▲                                                     |
|                                                   │ Intermittent HTTPS / TLS 1.3                       |
|                                                   ▼                                                     |
|   [ APPLICATION SERVER TIER (EOC / LOCAL HOSTING) ]                                                     |
|   +-------------------------------------------------------------------------------------------------+   |
|   | Node.js / Express RESTful API Server                                                            |   |
|   | • Authentication Middleware (JWT / Session Tokens, RBAC Verification)                           |   |
|   | • Idempotency Reconciliation & Sync Deduplication Engine                                        |   |
|   | • Deterministic Priority Flagging Engine (Rule Evaluation Service)                              |   |
|   | • Decision-Support Asset Matching Service                                                       |   |
|   | • Report Export Formatting Engine (PDFKit / CSV Exporter)                                       |   |
|   +-------------------------------------------------------------------------------------------------+   |
|                                                   ▲                                                     |
|                                                   │ Connection Pooling / SQL Queries                    |
|                                                   ▼                                                     |
|   [ DATA PERSISTENCE TIER ]                                                                             |
|   +-------------------------------------------------------------------------------------------------+   |
|   | PostgreSQL Relational Database Management System + PostGIS Spatial Extension                    |   |
|   | • Relational Tables: SitReps, Flood Zones, Resources, Priority Flags, Users                    |   |
|   | • PostGIS Layers: Spatial Zone Boundaries, DOST Hazard Baselines, Road Networks                 |   |
|   | • Immutable Append-Only Ledger: Audit Logs                                                      |   |
|   +-------------------------------------------------------------------------------------------------+   |
|                                                                                                         |
+---------------------------------------------------------------------------------------------------------+
```

### 2. Frontend Architecture
- **Framework/Language:** Progressive Web App (PWA) built with modern component-based JavaScript (React.js or Vue.js candidate framework), utilizing responsive CSS/Tailwind.
- **Offline Storage Engine:** Browser **IndexedDB** managed via client-side storage wrappers. IndexedDB provides structured, non-volatile client-side storage capable of holding thousands of offline SitRep transactions across multi-day power blackouts.
- **Service Workers:** Implements standard Service Worker lifecycle scripts to cache application shell assets (HTML, CSS, JS, icon sets) for instantaneous offline loading, intercept network requests, and register background synchronization tasks via the `SyncManager` API.
- **Form Design:** Tabular, multi-step progressive intake forms with 48px minimum touch targets, high contrast styling, and client-side validation logic.

### 3. Backend Architecture
- **Server Runtime:** Node.js runtime executing an Express.js or Fastify RESTful API service.
- **API Architectural Pattern:** Resource-oriented RESTful API returning structured JSON payloads, enforcing HTTPS/TLS 1.3 encryption.
- **Middleware Services:**
  - `authMiddleware`: Validates JWT bearer tokens and enforces role permissions.
  - `idempotencyMiddleware`: Evaluates client-supplied UUIDs to reject duplicate submissions caused by network retries.
  - `auditMiddleware`: Intercepts mutating requests (POST, PUT, PATCH) to write immutable entries to `D5: AUDIT_LOG`.

### 4. Database Architecture
- **Database Engine:** PostgreSQL 15+ Relational Database Management System (RDBMS).
- **Spatial Extension:** **PostGIS** extension enabled to store geographic boundaries (Polygons) of Magarao's 15 barangays and chronic hazard corridors (LineStrings/Polygons), enabling spatial queries that correlate reported zone coordinates with HazardHunterPH flood depth zones.
- **Integrity Enforcement:** Strict primary key, foreign key, NOT NULL, and CHECK constraints preventing orphaned records or corrupted numerical tallies.

### 5. API Endpoint Structure (Core Candidate Routes)

| HTTP Verb | Endpoint Path | Functionality & Controller Action | Authorized Role(s) |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/v1/auth/login` | Authenticates user; returns JWT session token and offline profile. | All Registered Roles |
| `POST` | `/api/v1/sitreps` | Submits a structured digital SitRep; triggers priority flagging. | `BARANGAY_SECRETARY` |
| `GET` | `/api/v1/sitreps` | Retrieves consolidated SitReps for the active disaster event. | `MDRRMO_FOCAL`, `ADMIN` |
| `GET` | `/api/v1/sitreps/history` | Retrieves historical SitRep submissions for a specific barangay. | `BARANGAY_SECRETARY` |
| `GET` | `/api/v1/zones/hazard-master` | Retrieves pre-classified flood-prone zones and baselines. | All Authenticated Users |
| `POST` | `/api/v1/priority/override` | Submits manual override for a priority flag with mandatory reason. | `MDRRMO_FOCAL`, `ADMIN` |
| `GET` | `/api/v1/resources` | Queries active emergency resource inventory and deployment status. | `MDRRMO_FOCAL`, `COMMANDER` |
| `PATCH`| `/api/v1/resources/:id/status`| Updates operational status and deployment location of an asset. | `MDRRMO_FOCAL`, `ADMIN` |
| `POST` | `/api/v1/resources/authorize` | Commits Incident Commander decision on a recommended deployment. | `MDRRMC_COMMANDER` |
| `GET` | `/api/v1/reports/pdrrmo-export`| Generates and exports standardized PDRRMO report package (PDF/CSV).| `MDRRMO_FOCAL`, `ADMIN` |
| `GET` | `/api/v1/audit/logs` | Queries append-only audit trail entries with filtering. | `SYSTEM_ADMIN` |

### 6. Offline-First and Data Synchronization Mechanics
When a Barangay Secretary submits a SitRep during a telecommunications blackout:
1. The application checks `navigator.onLine`. If offline, the serialized SitRep object is saved to the local IndexedDB `pending_sync` store with `SYNC_STATUS = 'PENDING_SYNC'` and an immutable client-generated UUID (`SITREP_ID`).
2. The user interface updates instantly, displaying a persistent amber badge: *"Stored Locally (Pending Sync)"*. The user can continue submitting reports or logging shelter data without blocking.
3. The Service Worker listens for the window `online` event or triggers a registered background sync event.
4. Upon reconnection, the client reads all pending records from IndexedDB and flushes them sequentially to `/api/v1/sitreps` using an HTTP POST request containing an `X-Idempotency-Key` header matching the `SITREP_ID`.
5. The backend checks whether the `SITREP_ID` already exists. If it exists, the database ignores the duplicate and returns `HTTP 200 OK`. If it is new, the record is committed, priority rules execute, and `HTTP 201 Created` is returned.
6. Upon receipt of server confirmation, the client updates the local record status to `SYNC_STATUS = 'SYNCED'` and displays a green badge: *"Synchronized (Delivered)"*.

### 7. Hosting and Deployment Environment
- **Operational Reality:** Because the Magarao municipal hall and EOC also experience commercial power outages during major typhoons, the system supports a **hybrid on-premise deployment model**.
- **Primary Server:** A dedicated low-power local server (e.g., mini-PC or workstation backed by an uninterruptible power supply [UPS] and generator backup) stationed physically at the Magarao MDRRMO EOC, hosting the Node.js API and PostgreSQL instance over a local Wi-Fi / Ethernet LAN.
- **Cloud Failover:** An automated database replication mirror deployed to a secure Philippine-based cloud virtual private server (VPS). When commercial fiber/cellular backhaul operates, data synchronizes to the cloud; if external internet fails, local EOC operations continue unabated across the local municipal network.

---

# I. Database and Data Dictionary

### 1. Data Store Catalog
In accordance with the SRS Data Dictionary (`deliverables/FloodNode_Data_Dictionary.md`), FloodNode defines six logical data stores:

| Store ID | Logical Data Store Name | Description and Operational Function | Authoritative Primary Key |
| :--- | :--- | :--- | :--- |
| **D1** | `SITREP_FILE` | Persists submitted digital SitReps, flood depths, road statuses, and disaggregated vulnerable demographic tags. | `SITREP_ID` |
| **D2** | `FLOOD_ZONE_FILE` | Master directory of pre-classified flood-prone zones, hazard ratings, and reference links to DOST HazardHunterPH. | `ZONE_ID` |
| **D3** | `RESOURCE_FILE` | Operational registry of municipal emergency rescue equipment, vehicles, boats, response teams, and statuses. | `RESOURCE_ID` |
| **D4** | `PRIORITY_FLAG_FILE` | Stores automated system-generated priority flags and authorized human overrides with audit justifications. | `FLAG_ID` |
| **D5** | `AUDIT_LOG` | Append-only, tamper-evident audit ledger capturing every report creation, edit, override, and export. | `LOG_ENTRY_ID` |
| **D6** | `USER_ACCOUNT_FILE` | Stores user credentials, hashed passwords, assigned roles, assigned barangays, and session security tokens. | `USER_ID` |

---

### 2. Entity-Relationship Data Dictionary

#### 2.1 Entity: `SITREP_RECORD` (Data Store D1)
Stores individual field situational reports submitted by authorized barangay reporting officers.

| Field Name | Data Type | Constraints | Description & Ground-Truth Rationale |
| :--- | :--- | :--- | :--- |
| `sitrep_id` | UUID / VARCHAR(36) | PRIMARY KEY, NOT NULL | Unique system identifier generated client-side for idempotency. |
| `zone_id` | VARCHAR(15) | FOREIGN KEY (D2), NOT NULL | References specific reporting zone (e.g., "SANISIDRO-Z7"). |
| `barangay_name` | VARCHAR(100) | NOT NULL | Name of component barangay (one of Magarao's 15 barangays). |
| `water_level` | VARCHAR(20) | NOT NULL, ENUM | Observed flood depth: `NO_FLOODING`, `ANKLE`, `KNEE`, `WAIST`, `CHEST`, `ROOF`. |
| `road_status` | VARCHAR(25) | NOT NULL, ENUM | Road condition: `PASSABLE`, `LIGHT_VEHICLES_ONLY`, `NOT_PASSABLE`. |
| `incident_flag` | BOOLEAN | NOT NULL, DEFAULT FALSE | Whether an untoward emergency incident is reported. |
| `incident_narrative`| TEXT | NULLABLE (Max 500 chars) | Narrative field observation (culvert overflow, trapped resident). |
| `evacuee_families` | INTEGER | NOT NULL, CHECK ($\ge 0$) | Total displaced family headcount reported for this zone. |
| `evacuee_individuals`| INTEGER | NOT NULL, CHECK ($\ge 0$) | Total displaced individual headcount reported for this zone. |
| `submitter_id` | VARCHAR(15) | FOREIGN KEY (D6), NOT NULL | User ID of submitting Barangay Secretary. |
| `submission_timestamp`| TIMESTAMP WITH TZ | NOT NULL | Immutable date and time of record creation (local device time). |
| `sync_status` | VARCHAR(15) | NOT NULL, ENUM | State: `PENDING_SYNC`, `SYNCED`, `SYNC_FAILED`. |

#### 2.2 Entity: `VULNERABLE_POP_TAG` (Child of D1)
Stores disaggregated vulnerable demographic counts associated with a specific SitRep record.

| Field Name | Data Type | Constraints | Description & Ground-Truth Rationale |
| :--- | :--- | :--- | :--- |
| `tag_id` | BIGSERIAL | PRIMARY KEY, NOT NULL | Internal surrogate identifier. |
| `sitrep_id` | VARCHAR(36) | FOREIGN KEY (D1), NOT NULL | Cascade delete link to parent SitRep record. |
| `vulnerability_type` | VARCHAR(25) | NOT NULL, ENUM | Category: `PWD`, `SENIOR_CITIZEN`, `PREGNANT`, `CHILD_INFANT`, `BEDRIDDEN`. |
| `vulnerable_count` | INTEGER | NOT NULL, CHECK ($> 0$) | Headcount of individuals in this category awaiting support/shelter. |

#### 2.3 Entity: `FLOOD_ZONE_RECORD` (Data Store D2)
Master baseline registry of historically documented flood-prone zones in Magarao.

| Field Name | Data Type | Constraints | Description & Ground-Truth Rationale |
| :--- | :--- | :--- | :--- |
| `zone_id` | VARCHAR(15) | PRIMARY KEY, NOT NULL | Structured identifier (e.g., "SANISIDRO-Z7", "STALUCIA-TABOG"). |
| `zone_name` | VARCHAR(100) | NOT NULL | Colloquial landmark name (e.g., "San Isidro Zone 7", "Sitio Tabog"). |
| `barangay_name` | VARCHAR(100) | NOT NULL | Parent barangay name. |
| `is_chronic_flashpoint`| BOOLEAN | NOT NULL, DEFAULT FALSE | Flag indicating zone floods even during light rain/shear line. |
| `hazard_rating` | VARCHAR(15) | NOT NULL, ENUM | Baseline rating: `HIGH_SUSCEPTIBILITY`, `MODERATE`, `LOW`. |
| `rendezvous_point` | VARCHAR(150) | NOT NULL | Pre-designated road-water interface for municipal vehicle staging. |
| `hazard_hunter_ref` | VARCHAR(500) | NULLABLE | URL/ID reference to official DOST HazardHunterPH spatial layer. |
| `spatial_geom` | GEOMETRY(Polygon, 4326)| NULLABLE | Optional PostGIS polygon boundary of the zone. |

#### 2.4 Entity: `RESOURCE_RECORD` (Data Store D3)
Inventory registry of municipal emergency response assets and physical deployment locations.

| Field Name | Data Type | Constraints | Description & Ground-Truth Rationale |
| :--- | :--- | :--- | :--- |
| `resource_id` | VARCHAR(15) | PRIMARY KEY, NOT NULL | Asset identifier (e.g., "BOAT-FRP-01", "TRUCK-6X6-02"). |
| `resource_name` | VARCHAR(100) | NOT NULL | Descriptive name (e.g., "Fiberglass Rescue Boat Alpha"). |
| `resource_type` | VARCHAR(30) | NOT NULL, ENUM | Type: `MOTORIZED_BOAT`, `RUBBER_BOAT`, `UTILITY_TRUCK`, `AMBULANCE`, `GENERATOR`. |
| `current_status` | VARCHAR(25) | NOT NULL, ENUM | Status: `AVAILABLE`, `PRE_DEPLOYED`, `DISPATCHED`, `ON_MISSION`, `MAINTENANCE`. |
| `deployed_location` | VARCHAR(100) | NULLABLE | Current physical location (e.g., "Barangay Barobaybay Seawall"). |
| `assigned_zone_id` | VARCHAR(15) | FOREIGN KEY (D2), NULLABLE | Target zone where asset is currently executing rescue operations. |
| `custodian_agency` | VARCHAR(50) | NOT NULL, DEFAULT 'MDRRMO' | Owning agency: `MDRRMO`, `BFP`, `PNP`, `ARMY`, `VOLUNTEER_GRYPHON`. |
| `last_status_update`| TIMESTAMP WITH TZ | NOT NULL | Timestamp of most recent status transition. |

#### 2.5 Entity: `PRIORITY_FLAG_RECORD` (Data Store D4)
Maintains system-generated priority classifications and human commander overrides.

| Field Name | Data Type | Constraints | Description & Ground-Truth Rationale |
| :--- | :--- | :--- | :--- |
| `flag_id` | VARCHAR(36) | PRIMARY KEY, NOT NULL | Unique flag record UUID. |
| `sitrep_id` | VARCHAR(36) | FOREIGN KEY (D1), NOT NULL | Associated SitRep that generated this assessment. |
| `zone_id` | VARCHAR(15) | FOREIGN KEY (D2), NOT NULL | Associated target zone. |
| `system_flag_level` | VARCHAR(15) | NOT NULL, ENUM | Engine output: `HIGH_TIER_1`, `MEDIUM_TIER_2`, `LOW_TIER_3`. |
| `trigger_rule_code` | VARCHAR(30) | NOT NULL | Exact rule string that triggered classification (e.g., "RULE-1A-CHEST-DEPTH"). |
| `override_flag_level`| VARCHAR(15) | NULLABLE, ENUM | Human override level: `HIGH_TIER_1`, `MEDIUM_TIER_2`, `LOW_TIER_3`. |
| `override_annotation`| TEXT | NULLABLE (Max 500 chars) | Compulsory operational reason submitted by operator for override. |
| `override_by` | VARCHAR(15) | FOREIGN KEY (D6), NULLABLE | User ID of MDRRMO personnel executing the override. |
| `override_timestamp` | TIMESTAMP WITH TZ | NULLABLE | Date/time override was committed. |
| `created_at` | TIMESTAMP WITH TZ | NOT NULL | Date/time system flag was generated. |

#### 2.6 Entity: `AUDIT_ENTRY` (Data Store D5)
Tamper-evident, append-only security ledger tracking all system transactions.

| Field Name | Data Type | Constraints | Description & Ground-Truth Rationale |
| :--- | :--- | :--- | :--- |
| `log_entry_id` | BIGSERIAL | PRIMARY KEY, NOT NULL | Monotonically increasing sequence ID. |
| `action_type` | VARCHAR(30) | NOT NULL, ENUM | Action: `SITREP_SUBMIT`, `SITREP_EDIT`, `FLAG_OVERRIDE`, `RESOURCE_DISPATCH`, `EXPORT`. |
| `target_entity` | VARCHAR(30) | NOT NULL | Affected entity table (e.g., "SITREP", "RESOURCE", "PRIORITY_FLAG"). |
| `target_id` | VARCHAR(36) | NOT NULL | Authoritative primary key of the modified record. |
| `performed_by` | VARCHAR(15) | FOREIGN KEY (D6), NOT NULL | User ID of the authenticated user performing the action. |
| `ip_address` | VARCHAR(45) | NOT NULL | Client IP address or device MAC/UUID. |
| `change_detail` | JSONB | NOT NULL | Structured snapshot of old values vs. new values. |
| `action_timestamp` | TIMESTAMP WITH TZ | NOT NULL, DEFAULT NOW() | Tamper-evident server timestamp. |

#### 2.7 Entity: `USER_ACCOUNT` (Data Store D6)
User credentials and role-based permissions.

| Field Name | Data Type | Constraints | Description & Ground-Truth Rationale |
| :--- | :--- | :--- | :--- |
| `user_id` | VARCHAR(15) | PRIMARY KEY, NOT NULL | Structured user ID (e.g., "SEC-SANISIDRO", "MDRRMO-DUTY1"). |
| `user_full_name` | VARCHAR(100) | NOT NULL | Legal name of personnel (Protected under RA 10173). |
| `password_hash` | VARCHAR(255) | NOT NULL | Salted Argon2id or bcrypt password hash. |
| `user_role` | VARCHAR(25) | NOT NULL, ENUM | Role: `BARANGAY_SECRETARY`, `MDRRMO_FOCAL`, `MDRRMO_ADMIN`, `COMMANDER`. |
| `assigned_barangay` | VARCHAR(100) | NULLABLE | Assigned barangay (Required for Secretary; NULL for Municipal). |
| `account_status` | VARCHAR(15) | NOT NULL, ENUM | Status: `ACTIVE`, `SUSPENDED`, `LOCKED`. |
| `contact_number` | VARCHAR(20) | NULLABLE | Official mobile phone number (Encrypted). |

---

### 3. Key Entity Relationships and Cardinalities

```
+-------------------+             1:N             +-----------------------+
|  FLOOD_ZONE_FILE  | --------------------------> |     SITREP_RECORD     |
|       (D2)        |                             |         (D1)          |
+-------------------+                             +-----------------------+
          │ 1:N                                               │ 1:1
          │                                                   ▼
          │                                       +-----------------------+
          │                                       |  PRIORITY_FLAG_RECORD |
          │                                       |         (D4)          |
          ▼                                       +-----------------------+
+-------------------+                                         │ 1:N
|  RESOURCE_RECORD  | <---------------------------------------+
|       (D3)        |         Matched Deployment
+-------------------+
          ▲
          │ Writes State Alterations
+-------------------+             1:N             +-----------------------+
|    AUDIT_LOG      | <-------------------------- |     USER_ACCOUNT      |
|       (D5)        |                             |         (D6)          |
+-------------------+                             +-----------------------+
```

1. **`FLOOD_ZONE_FILE` to `SITREP_RECORD` (1 to Many):** One flood hazard zone may be referenced by zero or many SitRep submissions across different storms; each SitRep references exactly one pre-registered zone.
2. **`SITREP_RECORD` to `VULNERABLE_POP_TAG` (1 to Many):** One SitRep record contains zero to five disaggregated demographic tags; each tag belongs to exactly one parent SitRep.
3. **`SITREP_RECORD` to `PRIORITY_FLAG_RECORD` (1 to 1):** Every synchronized SitRep generates exactly one priority flag evaluation record.
4. **`PRIORITY_FLAG_RECORD` to `RESOURCE_RECORD` (Many to Many via Deployment):** High-priority zones are paired with one or more available emergency resources; an emergency resource is assigned to at most one active zone during live response.
5. **`USER_ACCOUNT` to `AUDIT_LOG` (1 to Many):** Every administrative action executed by an authenticated user appends an immutable entry to `D5: AUDIT_LOG`.

---

# J. User Interface and System Design

### 1. Prototype Design Specifications
The FloodNode user interface has been fully modeled and evaluated through a **23-screen high-fidelity prototype specification** created in Figma (`context/floodnode-figma-ui.pdf`) and comprehensively audited under ISO 9241-210:2019 and ISO 9241-110:2020 standards (`chapters/UX_Case_Study_FloodNode.md`).

### 2. Ergonomic and Field Environment Constraints
Because frontline disaster workers operate under extreme physical and emotional stress, the interface adheres to strict human factors engineering principles:
- **Rain and Tremor Resilience:** Touch targets on mobile field screens adhere to a **minimum 48px by 48px size** with 16px minimum spacing, accommodating users with trembling hands or wet touchscreens in heavy rain.
- **Lighting and Glare Adaptability:** Visual styling satisfies **WCAG 2.1 Level AA color contrast** (minimum 4.5:1 for body text, 3:1 for large headers and status badges). The interface features a high-contrast dark command mode for dimly lit EOC command centers and high-contrast light borders for outdoor sun-glare readability.
- **Color-Blind Accessible Triage Indicators:** Priority urgency tiers do not rely on color alone:
  - `High Priority (Tier 1)`: Bright Red (`#DC2626`) paired with an inverted octagon symbol (`[!]`) and bold text badge.
  - `Medium Priority (Tier 2)`: Amber/Orange (`#D97706`) paired with an alert triangle symbol (`[^]`) and bold text badge.
  - `Low Priority (Tier 3)`: Forest Green (`#16A34A`) paired with a circular check symbol (`[o]`) and bold text badge.
- **Low-Bandwidth / Text-Only Rendering:** Mobile screens eliminate heavy external raster graphics, background maps, and heavy vector animations, ensuring screens render instantaneously over throttled 2G connections.

### 3. Screen Breakdown Across the Seven Operational Flows

```
+---------------------------------------------------------------------------------------------------------+
|                                    PROTOTYPE USER INTERFACE FLOWS                                       |
+---------------------------------------------------------------------------------------------------------+
| Flow 1: Frontline Field Data Reporting & Offline Sync (Pages 1–6, Mobile)                                |
| Flow 2: MDRRMO Command Center Situational Consolidation & Verification (Pages 7–11, Desktop EOC)         |
| Flow 3: Deterministic Rule-Based Priority Triage & Human Override (Pages 12–14, 16, Desktop EOC)         |
| Flow 4: Administrative Governance, Rule Configuration, & Immutable Auditability (Pages 15, 17, Desktop) |
| Flow 5: Tactical Resource Matching & Multi-Agency Dispatch Tracking (Pages 18–20, Desktop EOC)          |
| Flow 6: Standardized Institutional Reporting & Provincial Transmission (Page 21, Desktop EOC)           |
| Flow 7: Executive & Incident Management Team Read-Only Situational Awareness (Pages 22–23, Projector)   |
+---------------------------------------------------------------------------------------------------------+
```

#### Flow 1: Frontline Field Data Reporting & Offline Sync (Pages 1 to 6 — Mobile Interface)
- **Screen 1 (Kagawad Sign-In & Mobile Dashboard):** Fast biometric or PIN authentication; explicit *"Stay signed in offline on this device"* checkbox; offline-ready token storage; persistent RA 10173 data privacy notice (*"Aggregate counts only. Zero resident names stored"*).
- **Screen 2 (Zone Status & Incident Form):** Simplified 3-step intake. Dropdown for pre-registered Zone ID; single-tap selection buttons for Water Level (`Ankle`, `Knee`, `Waist`, `Chest`, `Roof`); Road Passability toggle buttons; text note field for localized hazards.
- **Screen 3 (Shelter Occupancy & Vulnerable Demographics Form):** Pre-registered evacuation center selector; Displaced Family headcount input; Displaced Individual count input; automated capacity occupancy bar (`82% Occupied [164 / 200]`); disaggregated stepper controls for PWDs, Elderly, Pregnant women, and Children.
- **Screen 4 (Local Queue & Pending Sync Dashboard):** Displays list of unsynchronized submissions; clear visual status badges: `Pending Sync (Saved Locally)` vs. `Synchronized`; manual "Sync Now" button.
- **Screen 5 (Sync Conflict & Deduplication Modal):** Visual reconciliation dialog in the event of concurrent edits, giving preference to the latest verified field report while preserving prior drafts in the audit log.
- **Screen 6 (Submission History):** Read-only historical timeline of all SitReps submitted by the barangay during the active typhoon event.

#### Flow 2: MDRRMO Command Center Situational Consolidation (Pages 7 to 11 — Desktop EOC)
- **Screen 7 (Command Login & Session Security):** Authenticated portal for municipal focal persons enforcing multi-factor or role session tokens.
- **Screen 8 (Consolidated Municipal Common Operational Picture):** Split-screen layout. Left panel: Interactive geographic overview of Magarao's 15 barangays color-coded by active flood status. Right panel: Live municipal aggregation grid displaying reporting status, latest water depth, and active priority tier.
- **Screen 9 (Inbound SitRep Intake Queue):** Rapid approval ledger allowing focal persons to inspect raw inbound reports, verify landmark descriptions, and commit them to the municipal baseline.
- **Screen 10 (Evacuation & Shelter Monitor):** Municipal-wide shelter ledger displaying total displaced persons ($N$), shelter saturation percentages, and aggregated vulnerable demographic breakdowns.
- **Screen 11 (Zone Detail Drawer):** Slide-over modal showing historical water rise trends, past flood depths from STS Kristine, and pre-designated road-water staging interfaces.

#### Flow 3: Deterministic Rule-Based Priority Triage & Human Override (Pages 12 to 14, 16)
- **Screen 12 (Priority Triage Queue):** Ranked table of all 15 barangays sorted by priority tier (`High`, `Medium`, `Low`). Crucially, each row displays the exact rule that triggered the flag (e.g., *"Rule 1A: Water depth at Chest Level + Chronic Flood Zone"*).
- **Screen 13 (Manual Priority Flag Override Modal):** Human-in-the-loop governance dialog. Allows the focal person to upgrade or downgrade a tier; mandates selecting an operational reason code and typing a free-text justification.
- **Screen 14 (Concordance Benchmarking Panel):** Academic/administrative view displaying preliminary algorithmic concordance metrics against historical flood scenarios.
- **Screen 16 (Incident Action Plan [IAP] Preview):** Formatted summary translating prioritized zones into an ICS-compliant Incident Action Plan draft for the Incident Commander.

#### Flow 4: Administrative Governance & Auditability (Pages 15, 17)
- **Screen 15 (Hazard Zone & Rule Threshold Editor):** Administrative panel allowing authorized LGU officials to adjust water depth thresholds and update chronic zone classifications post-disaster.
- **Screen 17 (Immutable System Audit Ledger):** Tamper-evident table displaying user ID, timestamp, entity affected, previous value, updated value, and IP address for all system modifications.

#### Flow 5: Tactical Resource Matching & Allocation (Pages 18 to 20)
- **Screen 18 (Resource Inventory Ledger):** Tabular overview of all municipal boats, trucks, ambulances, and response teams with operational status badges (`Available`, `Pre-Deployed`, `Dispatched`, `Maintenance`).
- **Screen 19 (Decision-Support Asset Matching Panel):** Side-by-side recommendation view displaying Target Priority Zone on the left and Recommended Asset on the right, citing the specific matching rule. Prominently features compulsory `[ACCEPT]`, `[MODIFY]`, and `[REJECT]` authorization buttons.
- **Screen 20 (Multi-Agency Coordination View):** Tactical tracking panel showing assets augmented by external partners (BFP, PNP, Army, Gryphon Volunteers).

#### Flow 6: Standardized Institutional Reporting (Page 21)
- **Screen 21 (PDRRMO SitRep Exporter):** One-click report compilation dialog formatting municipal data into official 24-hour PDRRMO SitRep templates with export options for PDF and CSV.

#### Flow 7: Executive Command Awareness (Pages 22 to 23)
- **Screen 22 (MDRRMC Executive Projector View):** High-contrast, uncluttered summary screen designed for large command center projectors, displaying municipal flood overview, total displaced lives, and critical alerts.
- **Screen 23 (Post-Event Operational Timeline Playback):** Debriefing interface allowing disaster managers to replay report sequences and resource deployments hour-by-hour following storm recovery.

---

# K. Security and Data Management

### 1. Authentication and Session Management
- **Role-Based Access Control (RBAC):** Strict separation of privileges across four authenticated user tiers (`BARANGAY_SECRETARY`, `MDRRMO_FOCAL`, `MDRRMC_COMMANDER`, `SYSTEM_ADMIN`).
- **Offline Session Caching:** To permit data entry during cellular blackouts, mobile clients store an encrypted session token with a 72-hour expiration window, cryptographically tied to the physical device hardware fingerprint.
- **Password Hashing:** All stored administrative passwords use modern memory-hard cryptographic hash functions (Argon2id or bcrypt with cost factor $\ge 12$).

### 2. Statutory Data Governance: Republic Act No. 10173 (Data Privacy Act of 2012)
FloodNode enforces a strict architectural principle of **Complete Data Minimization**:
- **Zero Resident PII:** Under Section 13 of RA 10173, capturing resident names, sensitive medical diagnoses, and exact household coordinates on distributed mobile devices creates extreme data breach vulnerability.
- **Aggregate Triage Layer:** FloodNode operates strictly as an **EOC Macro-Triage Platform**, recording only anonymous, aggregate headcounts per zone (e.g., *"12 Senior Citizens, 4 Bedridden PWDs in San Isidro Zone 7"*).
- **Preservation of Last-Mile Privacy:** Municipal rescue vehicles navigate to the pre-designated zone rendezvous point (staging area). Tactical physical navigation to specific houses is executed directly by local Zone Kagawads and BDRRMC marshals who possess direct personal knowledge of resident locations, completely eliminating the need for centralized digital surveillance of citizens.

### 3. Data Encryption Standards
- **Data in Transit:** All client-server communications enforce Transport Layer Security (TLS 1.3) with HTTP Strict Transport Security (HSTS) and perfect forward secrecy. Unencrypted HTTP is permanently blocked.
- **Data at Rest:** Database volumes on local and cloud servers are encrypted using AES-256 via Linux Unified Key Setup (LUKS) or PostgreSQL transparent database encryption. Client-side IndexedDB stores containing pending offline reports utilize Web Cryptography API encryption tied to the local session key.

### 4. Data Integrity and Idempotency
- **Client-Side UUID Generation:** Every SitRep created on a mobile device is assigned a Version 4 UUID (`SITREP_ID`) at the exact instant of creation.
- **Network Idempotency:** During storm disruptions, mobile devices routinely experience dropped TCP connections during HTTP POST requests. By attaching `X-Idempotency-Key: SITREP_ID`, the server checks whether the transaction was already committed, preventing duplicate report insertion or inflated evacuee headcounts.
- **Validation Constraints:** All numerical inputs are validated client-side and server-side against physical impossibility (e.g., individual headcounts cannot be negative; individual evacuees cannot exceed 15 times the family count).

### 5. Auditability and Immutable Logging
- System accountability is governed by **Process 6.0 (`AUDIT_LOG`)**.
- Every mutating transaction—including report creation, amendatory edits, manual priority flag overrides, and resource status changes—triggers an immutable database trigger.
- The trigger writes an append-only record capturing the acting User ID, exact timestamp, IP address, target entity ID, and a JSON differential snapshot of the prior state versus the new state.
- Audit records cannot be modified or deleted, even by the System Administrator, providing an evidentiary ledger for post-disaster administrative inquiries.

### 6. Backup, Resilience, and Disaster Recovery
- **Local SQLite / IndexedDB Buffering:** Provides client-side fault tolerance for up to 72 hours of complete telecommunications isolation.
- **Local EOC On-Premise Failover:** The primary operational database runs on local hardware at the municipal hall, insulated from commercial fiber cable severances.
- **Automated Flat-File Snapshots:** The database executes automated hourly transactional dumps (`pg_dump`) to an external encrypted USB storage unit.
- **Asynchronous Cloud Synchronization:** Whenever commercial internet connectivity is active, transactional replication streams push database updates to a secure remote cloud repository.

---

# L. Development Status

The following matrix establishes the exact development status of FloodNode based on verified evidence in the project workspace:

```
+-------------------------------------------------------------------------------------------------------------+
|                                    FLOODNODE FEATURE STATUS BREAKDOWN                                       |
+-------------------------------------------------------------------------------------------------------------+
| Feature / Subsystem / Deliverable         | Current Status       | Verified Workspace Evidence              |
+-------------------------------------------+----------------------+------------------------------------------+
| Ground-Truth Needs Assessment (KII)       | **IMPLEMENTED**      | `interview-magarao-mdrrmo.md`, PP1–PP7   |
| Baseline Field Survey Census (n = 117)    | **IMPLEMENTED**      | `survey-responses.csv`, Chapters 3 & 4   |
| TAM Quantitative Analysis (Python)        | **IMPLEMENTED**      | `tam_analysis.py`, `tam_output.txt`      |
| Preliminary Concordance Trial (m = 10)    | **IMPLEMENTED**      | `concordance_analysis.py`, output.txt    |
| Software Requirements Spec (SRS / RTM)    | **IMPLEMENTED**      | `system-requirements-specification.md`   |
| Formal SRS Data Dictionary & DFDs         | **IMPLEMENTED**      | `deliverables/FloodNode_Data_Dictionary` |
| ISO 9241-210 UX Case Study & 23-Screen UI| **IMPLEMENTED**      | `UX_Case_Study_FloodNode.md`, Figma PDF  |
| Formal Manuscript Chapters 1 to 4         | **IMPLEMENTED**      | `chapters/` and `revisions/*_rev.md`     |
| 35-Scenario Stratified Vignette Template  | **IMPLEMENTED**      | `revisions/vignette_bank_template.csv`   |
+-------------------------------------------+----------------------+------------------------------------------+
| Deterministic Priority Flagging Logic     | **PARTIALLY IMPL.**  | Modeled in Python; DB integration pending|
| Resource-to-Zone Matching Logic           | **PARTIALLY IMPL.**  | Rules specified in SRS; code pending     |
| Offline IndexedDB Caching Layer           | **PARTIALLY IMPL.**  | Architecture specified; PWA code pending |
+-------------------------------------------+----------------------+------------------------------------------+
| PostgreSQL / PostGIS Database Engine      | **PLANNED**          | Schemas designed; DDL scripts in Capstone2|
| Node.js / Express Backend RESTful API     | **PLANNED**          | API contracts specified; implementation C2|
| React / Vue Mobile PWA Frontline App      | **PLANNED**          | UI screens designed; front-end build in C2|
| Automated PDF/CSV PDRRMO Exporter Engine  | **PLANNED**          | Layout designed; export script in Capstone2|
| Expanded Vignette Validation (m = 30-50)  | **PLANNED**          | Template designed; panel review in Cap2  |
| Post-Build Usability Testing (SUS >= 68)  | **PLANNED**          | Target set; reserved for Capstone 2      |
+-------------------------------------------+----------------------+------------------------------------------+
| Multi-Agency Live Resource Sharing (FR10) | **NOT YET IMPL.**    | Scoped as "Could" requirement            |
| DOST HazardHunterPH Spatial API Sync(FR11)| **NOT YET IMPL.**    | Scoped as "Could" reference link         |
+-------------------------------------------+----------------------+------------------------------------------+
| Governance Model for Updating Zone Rules  | **REQUIRES CLARIF.** | Open design gap identified in SysReq01   |
| MDRRMO Building Blackout Power Strategy   | **REQUIRES CLARIF.** | Generator capacity needs confirmation    |
+-------------------------------------------------------------------------------------------------------------+
```

---

# M. Known Issues, Limitations, and Unresolved Questions

### 1. Statistical Fragility of Preliminary Concordance ($m = 10$)
In Capstone 1, algorithmic decision logic was evaluated on an exploratory sample of 10 historical disaster scenarios. While raw agreement was $90.0\%$ ($9/10$) and linear-weighted Cohen's kappa was $\kappa_w = 0.8913$, each single scenario shifts raw agreement by $10.0\%$, producing a wide Clopper-Pearson 95% exact confidence interval of $[55.5\%, 99.7\%]$. This limitation is explicitly acknowledged in the manuscript, and definitive statistical generalizability requires executing the expanded 30-to-50 scenario vignette bank in Capstone 2.

### 2. Discordance Analysis: Scenario S10 (Tidal Surge Velocity)
In Scenario S10 (Carigsa), the deterministic algorithm assigned a `Medium Priority (Tier 2)` based on reported water depth ($1.1\text{m}$), but human expert raters elevated the scenario to `High Priority (Tier 1)`. Ground-truth debriefing revealed that human experts factored in the unmodeled physical velocity of incoming tidal backflow from San Miguel Bay. This discrepancy empirically proves that rule-based systems cannot account for all dynamic environmental nuances, justifying the compulsory human override mechanism and confirming that FloodNode must remain strictly an advisory decision-support tool.

### 3. Psychometric Limitations of Pre-Implementation Survey Instruments
Part VII of the survey questionnaire evaluated user receptivity toward a hypothetical system. In pre-implementation questionnaires, positively phrased Likert items are inherently subject to acquiescence bias, social desirability, and hypothetical optimism (audited comprehensively in `revisions/leading_items.md`). The study mitigates this by treating survey ratings not as proof of software success, but as user-defined environmental constraints (e.g., confirming that offline store-and-forward capability is an absolute prerequisite).

### 4. Operational Blackout at the Municipal EOC Level
While the offline-first PWA architecture guarantees that barangay-level field workers can store reports during cellular collapse, the system assumes that the municipal EOC maintains power and local server connectivity. If the MDRRMO headquarters itself suffers structural inundation, total generator failure, or equipment submergence (as partially occurred during STS Kristine), centralized consolidation collapses. The technical team must clarify off-site backup power and portable battery power-bank provisions for EOC continuity.

### 5. Absence of Primary Field Interviews with Barangay Secretaries
While a complete census of all 15 Barangay Secretaries completed the quantitative questionnaire ($n = 15$), the in-depth qualitative Key Informant Interview (KII) was conducted with a single MDRRMO municipal officer. Qualitative nuances regarding the specific daily workflows of long-tenured barangay secretaries were inferred through the municipal consolidator's account. Conducting direct qualitative focus groups with secretaries represents an open empirical recommendation.

### 6. Governance of Hazard Zone Classification Updates
Currently, flood hazard zones (e.g., San Isidro Zone 7, Sitio Tabog) are hard-coded based on historical experience and DOST HazardHunterPH data. An unresolved policy and technical question is: *What administrative process and technical authorization should govern updating, adding, or retiring flood-prone zones in `FLOOD_ZONE_FILE` following major land reclamation, dredging, or infrastructural development in Magarao?*

---

# N. Important Project Decisions

The following table consolidates the major architectural, operational, and research decisions made during the evolution of FloodNode, detailing the evidence-backed rationale for each decision:

```
+--------------------------------------------------------------------------------------------------------------------------+
|                                           MAJOR PROJECT DECISION LOG                                                     |
+--------------------------------------------------------------------------------------------------------------------------+
| Topic / Decision               | Original Proposal / Concept Note   | Final Approved Architecture       | Justifying Ground-Truth Rationale      |
+--------------------------------+------------------------------------+-----------------------------------+----------------------------------------+
| **Priority Scoring Logic**     | Weighted Multi-Criteria Scoring    | **Deterministic Rule-Based Zone** | Primary KII revealed triage intuition  |
|                                | Engine (AHP / TOPSIS formulas).    | **Flagging (FR3, FR14).**         | already exists (PP5); 82.1% of brgys   |
|                                |                                    |                                   | have data voids; black-box distrust.   |
+--------------------------------+------------------------------------+-----------------------------------+----------------------------------------+
| **Citizen / Public Crowdsource**| Public mobile app for resident     | **Closed Intra-Government LGU**   | Prevents panic, false reporting, and   |
|                                | disaster reporting and alerts.     | **Operational Tool (ICS-only).**  | server congestion; preserves data flow.|
+--------------------------------+------------------------------------+-----------------------------------+----------------------------------------+
| **Resident Profiling & PII**   | Comprehensive resident registry    | **Complete Data Minimization;**   | Compliance with RA 10173; tactical     |
|                                | storing names, GPS, medical data.  | **Aggregate Zone Counts Only.**   | extraction handled physically by BDRRMC|
+--------------------------------+------------------------------------+-----------------------------------+----------------------------------------+
| **Resource Allocation Control**| Automated resource dispatch        | **Compulsory Human-in-the-Loop**  | RA 10121 command accountability;       |
|                                | and emergency crew allocation.     | **Decision Authorization (HITL).**| ethical AI standards; disaster risk.   |
+--------------------------------+------------------------------------+-----------------------------------+----------------------------------------+
| **Relief-Goods Logistics**     | Tracking relief pack distribution  | **Explicitly Excluded (FR12);**   | Relief distribution is the statutory   |
|                                | and warehouse food stocks.         | **Scoped to Rescue Assets Only.** | mandate of DSWD / MSWDO, not MDRRMO.   |
+--------------------------------+------------------------------------+-----------------------------------+----------------------------------------+
| **Network & Sync Model**       | Cloud-hosted online web portal     | **Offline-First Progressive Web** | 84.6% of barangays lose cellular       |
|                                | requiring continuous internet.     | **App (PWA) with IndexedDB sync.**| signal during storms (PP3).            |
+--------------------------------+------------------------------------+-----------------------------------+----------------------------------------+
| **Exploratory AI Chatbot**     | Data-grounded AI chatbot for       | **Deferred / Unscoped from Core;**| Regional studies show AI adoption in   |
|                                | public inquiries and forecasting.  | **Prioritizes Determinism.**      | rural LGUs is uneven; high risk.       |
+--------------------------------+------------------------------------+-----------------------------------+----------------------------------------+
| **Research Study Framing**     | Software development and system    | **Needs Assessment & Feasibility**| Adviser directive; establishes empirical|
|                                | building project.                  | **Study (Problem Domain).**       | prerequisites prior to coding.         |
+--------------------------------+------------------------------------+-----------------------------------+----------------------------------------+
| **System Usability Benchmark** | SUS >= 68 measured on survey       | **TAM on Survey; SUS >= 68**      | Methodological rigor; SUS requires a   |
|                                | questionnaires in Capstone 1.      | **Reserved for Capstone 2.**      | live interactive software prototype.   |
+--------------------------------+------------------------------------+-----------------------------------+----------------------------------------+
| **Concordance Standard**       | Raw percentage agreement >= 85%    | **Linear-Weighted Cohen's Kappa** | Accounts for chance agreement and      |
|                                | alone.                             | **(kw >= 0.70) + Expanded Bank.** | penalizes severe ordinal discrepancies.|
+--------------------------------------------------------------------------------------------------------------------------+
```

---

# O. Terminology and Glossary

### 1. Operational Disaster Management Terminology
- **MDRRMC (Municipal Disaster Risk Reduction and Management Council):** The municipal-level policy-making and executive body established under RA 10121, chaired by the Municipal Mayor, responsible for approving emergency declarations and commanding disaster operations.
- **MDRRMO (Municipal Disaster Risk Reduction and Management Office):** The permanent municipal government department responsible for executing disaster prevention, mitigation, preparedness, response, and recovery operations.
- **BDRRMC (Barangay Disaster Risk Reduction and Management Committee):** The village-level disaster committee functioning under the Barangay Council, responsible for community-level hazard monitoring and first-response execution.
- **PDRRMO (Provincial Disaster Risk Reduction and Management Office):** The provincial-level disaster office of Camarines Sur that exercises operational oversight over component municipalities, provides secondary resource augmentation, and operates the provincial EOC.
- **EOC (Emergency Operations Center):** The centralized command facility designated by the MDRRMO to consolidate intelligence, direct emergency resources, and coordinate inter-agency response during crises.
- **IMT (Incident Management Team):** The designated operational field command unit tasked with tactical ground execution under the Incident Command System.
- **SitRep (Situational Report):** A standardized periodic administrative document summarizing current hazard parameters, flooded areas, casualty figures, displaced populations, infrastructure damages, and ongoing operational response activities.
- **RDANA (Rapid Damage Assessment and Needs Assessment):** A standardized post-disaster diagnostic tool used to quickly assess the severity and scope of damage and identify immediate relief needs.
- **PDRA (Pre-Disaster Risk Assessment):** A hazard assessment process conducted prior to storm landfall to evaluate hazard trajectories, identify exposed populations, and pre-position resources.
- **ICS (Incident Command System):** A standardized, on-scene, all-hazards incident management protocol that establishes common terminology, modular organization, and clear command hierarchies.
- **STS Kristine (Severe Tropical Storm Trami / Kristine):** The catastrophic hydrometeorological event of October 2024 that caused historic inundation across the Bicol River basin and Magarao, serving as the ground-truth benchmark disaster for this study.

### 2. Technical and Software Architecture Terminology
- **Decision Support System (DSS):** An interactive computerized information system that utilizes domain knowledge, heuristics, and data models to assist human decision-makers in resolving semi-structured or unstructured decision problems.
- **Knowledge-Driven DSS:** A specialized class of DSS that captures and automates human domain expertise, heuristic rules, and conditional logic to generate operational recommendations.
- **Common Operational Picture (COP):** A single, identical visual display of relevant operational and situational information shared across multiple command levels.
- **Progressive Web App (PWA):** A software application delivered through the web that utilizes modern browser capabilities (Service Workers, Web App Manifests, IndexedDB) to provide native-app experiences, including offline execution and background synchronization.
- **IndexedDB:** A low-level, non-volatile, transactional, NoSQL client-side database embedded within modern web browsers, utilized by FloodNode for multi-day offline transaction caching.
- **Service Worker:** A background JavaScript script executed by the browser independently of a web page, enabling offline resource caching, request interception, and background data synchronization.
- **Idempotency:** A software property whereby an operation can be applied multiple times without altering the result beyond the initial application, implemented via client-generated UUIDs to prevent duplicate SitRep insertions during unstable connectivity.
- **PostGIS:** An open-source spatial database extender for the PostgreSQL relational database that adds support for geographic objects, spatial indexing, and spatial query operations.
- **Human-in-the-Loop (HITL):** A software design paradigm where automated algorithmic processes cannot execute final operational actions without explicit human authorization, review, or override.

### 3. Academic, Statistical, and Evaluative Terminology
- **TELOS Framework:** A classical systems analysis framework evaluating candidate software feasibility across five dimensions: Technical, Economic, Legal, Operational, and Schedule.
- **PAIL-R Method:** The academic data presentation structure mandated by Chapter 8 of the UNC Research Manual: Present, Analyze, Interpret, Link, and Recommend.
- **TAM (Technology Acceptance Model):** An established information systems theoretical framework measuring user acceptance through Perceived Usefulness (PU), Perceived Ease of Use (PEOU), and Behavioral Intention (BI).
- **Digital Self-Efficacy (DSE):** A psychometric measure of a user's subjective confidence in their ability to successfully execute tasks using computer applications and digital interfaces.
- **SUS (System Usability Scale):** A standardized 10-item Likert scale yielding a global score from 0 to 100, where a score $\ge 68$ represents the benchmark for acceptable software usability.
- **Algorithmic Concordance:** The degree of agreement between system-generated operational classifications (priority tiers) and human expert assessments across standardized disaster test scenarios.
- **Linear-Weighted Cohen's Kappa ($\kappa_w$):** A chance-corrected statistical index of inter-rater agreement for ordinal data that applies weights ($w = 1.0, 0.5, 0.0$) penalizing severe classification errors more heavily than adjacent errors.
- **Clopper-Pearson Exact Interval:** A conservative binomial confidence interval based directly on the cumulative probabilities of the binomial distribution, avoiding normal approximations for small sample sizes.
- **Spearman's Rank Correlation Coefficient ($\rho$):** A non-parametric statistical measure of statistical dependence between the rankings of two variables, appropriate for ordinal Likert data that violate normality assumptions.

---

# P. Reference Files Catalog

The following table catalogs all primary source documents, data files, diagrams, and research manuscripts inspected within the FloodNode workspace, providing an authoritative guide to project artifacts:

```
+--------------------------------------------------------------------------------------------------------------------------+
|                                        WORKSPACE ARTIFACT & REFERENCE CATALOG                                            |
+--------------------------------------------------------------------------------------------------------------------------+
| Relative File Path             | Document Title / Category           | Primary Contents & Project Significance                   |
+--------------------------------+-------------------------------------+-----------------------------------------------------------+
| `context/concept-note-proposal.md`| Approved Concept Note Proposal     | Foundational academic proposal: 6Ps outputs, proponents,  |
|                                |                                     | UNC research agenda alignment, initial methodology.       |
| `context/floodnode-updated-project.md`| Updated Project Context Spec | Core design status: What FloodNode is/isn't, PDRA vs     |
|                                |                                     | RDANA positioning, SDLC 7-phase breakdown.                |
| `context/interview-magarao-mdrrmo.md`| MDRRMO KII Transcript         | Ground-truth field interview with Magarao MDRRMO focal    |
|                                | (English Translation)               | person; reporting chain, power failures, resource drift.  |
| `context/pain-points-findings.md`| User Pain Points Synthesis        | Evidence-backed extraction of pain points PP1–PP7; basis  |
|                                |                                     | for user-first problem statement and FR14 justification.  |
| `context/SysReq1.md`           | Information Systems SysReq Doc      | Coursework SRS deliverable: Stakeholder matrix, MoSCoW    |
|                                | (Arcilla Coursework Deliverable)    | requirements (FR1–FR14), initial user stories.            |
| `system-requirements-specification.md`| Comprehensive SRS Document   | Exhaustive 830-line SRS: 4 modules, 33 FRs, 17 NFRs,      |
|                                |                                     | complete presentation slides, and presentation script.    |
| `deliverables/FloodNode_Data_Dictionary.md`| SRS Data Dictionary     | Authoritative data dictionary: 6 data stores, element     |
|                                | & DFD Specifications                | dictionaries, notation, business rules BR-01 to BR-17.    |
| `FloodNode_HCI_System_Requirements.md`| HCI Requirements Package     | Human-Computer Interaction specifications: 4-module       |
|                                |                                     | breakdown, pipeline flow, presentation scripts.           |
| `chapters/UX_Case_Study_FloodNode.md`| Comprehensive UX Case Study   | Exhaustive 1,000-line ergonomic audit under ISO 9241-210;  |
|                                |                                     | detailed walkthrough of all 23 Figma prototype screens.   |
| `Case_Study_Report.md`         | PhilAWARE Case Study (ISO 9241)     | Benchmark evaluation of OCD's PhilAWARE system under      |
|                                |                                     | ISO 9241-210, establishing why macro-DSS fails in LGUs.   |
| `context/survey-responses.csv` | Master Field Survey Dataset         | Raw primary quantitative survey dataset: n = 117          |
|                                | (Complete Census, n = 117)          | respondents (15 Secretaries, 102 Kagawads, 67 columns).   |
| `revisions/analysis/tam_analysis.py`| TAM Quantitative Analysis Script| Python statistical script computing descriptive means,    |
|                                |                                     | SDs, verbal interpretations, and Spearman correlation.    |
| `revisions/analysis/tam_output.txt`| TAM Statistical Analysis Output | Output logs of TAM analysis: Descriptive tables, construct |
|                                |                                     | means, Spearman correlation matrix (df = 115).            |
| `revisions/analysis/concordance_analysis.py`| Concordance Test Script | Python script calculating exact Clopper-Pearson CIs,      |
|                                |                                     | unweighted Cohen's kappa, and linear-weighted kappa.      |
| `revisions/analysis/concordance_output.txt`| Concordance Test Output  | Output logs of preliminary concordance trial (m = 10):    |
|                                |                                     | Confusion matrix, PA = 90.0%, kappa_w = 0.8913.           |
| `revisions/vignette_bank_template.csv`| 35-Scenario Vignette Bank    | Formalized Capstone 2 vignette template: S01–S35          |
|                                |                                     | stratified across historical events and synthetic cases.  |
| `chapters/chapter1.md`         | Chapter 1: Introduction (Original)  | University manuscript Chapter 1: Background, objectives,   |
|                                |                                     | scope/delimitations, theoretical/conceptual frameworks.    |
| `chapters/chapter2.md`         | Chapter 2: Literature Review        | University manuscript Chapter 2: Technical background,     |
|                                | (Original)                          | related literature, related studies, related systems.      |
| `chapters/chapter3.md`         | Chapter 3: Methodology (Original)   | University manuscript Chapter 3: Research design, TELOS,   |
|                                |                                     | sampling census, ethical considerations, analysis tools.   |
| `chapters/chapter4.md`         | Chapter 4: Results & Discussion     | University manuscript Chapter 4: Full empirical results,   |
|                                | (Original)                          | tables 4.1–4.10, PAIL-R analysis of objectives 1 to 5.     |
| `revisions/chapter1_rev.md`    | Chapter 1 Revised Manuscript        | Audited Chapter 1 addressing peer-review critiques:        |
|                                |                                     | TAM pre-implementation reframing, preliminary concordance. |
| `revisions/chapter2_rev.md`    | Chapter 2 Revised Manuscript        | Audited Chapter 2: Strengthened statutory cross-references |
|                                |                                     | and data minimization governance explanations.             |
| `revisions/chapter3_rev.md`    | Chapter 3 Revised Manuscript        | Audited Chapter 3: Vignette bank stratification protocols, |
|                                |                                     | non-parametric statistical defenses, psychometric audits.  |
| `revisions/chapter4_rev.md`    | Chapter 4 Revised Manuscript        | Audited Chapter 4: Updated concordance derivations, kappa_w|
|                                |                                     | reporting, Clopper-Pearson discussion, PAIL-R links.       |
| `revisions/CHANGELOG.md`        | Manuscript Revision Changelog       | Detailed item-by-item record of all textual modifications  |
|                                |                                     | made across revised chapters responding to critiques A–D.  |
| `revisions/defense_answers.md`  | Defense Simulation & Q&A Strategy   | Comprehensive evidence-grounded answers to 5 core panel    |
|                                |                                     | defense simulation questions with exact citations.         |
| `revisions/leading_items.md`    | Survey Questionnaire Audit          | In-depth psychometric audit of Part VII survey items,      |
|                                |                                     | addressing acquiescence bias and instrument reframing.     |
| `context/research-manual.md`   | UNC University Research Manual      | Authoritative institutional standard (Revised Edition 2025)|
|                                |                                     | governing manuscript structure, formatting, and PAIL-R.    |
| `context/capstone-framework.md`| Problem vs Solution Domain Framework| University framework defining the 5-phase progression     |
|                                |                                     | from Problem Domain Needs Assessment to Solution Code.     |
| `context/rubrics/research-rubric.md`| Quamet Course Research Rubric   | Required grading rubric outlining required sections for    |
|                                |                                     | Chapters 1 through 5 in the Needs Assessment deliverable.  |
| `diagrams/dfd-use-case/*`      | Systems Analysis Modeling Diagrams  | Complete suite of Yourdon/DeMarco DFDs (Context, Level 0,  |
|                                |                                     | Level 1, Level 2) and UML Use Case Diagrams in SVG & MMD.  |
| `context/floodnode-figma-ui.pdf`| Figma 23-Screen Prototype UI PDF   | Multi-role high-fidelity user interface design prototype   |
|                                |                                     | covering mobile field reporting and desktop EOC command.   |
+--------------------------------------------------------------------------------------------------------------------------+
```

---
*End of FloodNode Project Context Document (`FLOODNODE_PROJECT_CONTEXT.md`)*
