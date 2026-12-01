	

# 

# **Requirements Specification Document**

Development and Evaluation of FloodNode: A Digital Situational Reporting and Barangay Zone-Based Priority Flagging System for the Magarao MDRRMO Flood Response

Prepared by: Jec Dainel Mojeco   
Course: Information Systems  
Submitted to: Sir Joenhel C. Arcilla, MIT

1. # **Project Overview and Stakeholder List**

## **1.1 Project Overview**

FloodNode is a municipal decision support system (DSS) developed for the Municipal Disaster Risk Reduction and Management Council/Office (MDRRMC/MDRRMO) of Magarao, Camarines Sur. Its central purpose is to digitize the barangay-to-MDRRMO-to-PDRRMO flood situation-report (sitrep) reporting flow, which currently runs through informal Messenger chat threads with no structured fields and no systematic way to flag urgent zones. FloodNode replaces this informal flow with structured digital reporting, consolidates barangay-level reports into a single MDRRMO-level view, and applies rule-based priority flags grounded in already-known flood-prone zones (e.g., from DOST's Hazard Hunter and the MDRRMO's own institutional experience) rather than computing priority from a weighted scoring formula. It also gives MDRRMO visibility into emergency resource status (rescue equipment, personnel, vehicles/boats) for coordinating response. FloodNode explicitly excludes relief-goods distribution, which remains a DSWD function, and is scoped to the during/response phase of disaster risk reduction and management (DRRM), with light pre-disaster context (flood-prone zones, vulnerability profiles) supporting that phase. The system follows a human-in-the-loop design: it surfaces consolidated information and flags, but MDRRMO/MDRRMC personnel retain all final decision-making authority.

The system's core workflow is: Collect → Consolidate → Analyze → Prioritize → Recommend → Decide.

## **1.2 Stakeholders**

| Stakeholder | Role | Main Interests/Concerns |
| :---- | :---- | :---- |
| MDRRMO personnel | Primary end users/ focal persons | Fast, consolidated situational picture during response; minimal added workload on top of existing duties; final decision authority falls to the Council Members |
| Barangay Secretaries | Report submitters/ consolidators | Ease of use given limited digital familiarity for some long-tenured secretaries; tool must work under weak signal |
| Barangay Kagawads | Ground-Level Reporters | Need a simple way to relay zone-level Information to the Secretary. |
| PDRRMO (Provincial Office)  | Report Recipient/ Emergency Operations Center | Timely, standardized reports to MDRRMO for provincial-level situational awareness. |
| MDRRMC Council Members | Decision-Makers | Reliable Information to convene response and coordinate to IMT (Incident Management Team) |
| Augmenting Agencies (BFP, PNP, Army, Coast Guard, Volunteer Groups) | Resource/Coordination Partners | Visibility into where their support is needed; avoiding duplicated deployments. |

2. # **Information-Gathering Methods and Summary of Findings**

## **2.1 Methods Used**

* Key Informant Interview (KII) \- a semi-structured interview with an MDRRMO Magarao Respondent; translated from the original Bikol/Tagalog transcript. This is the primary source for this requirements document.  
* Document Analysis \- RA 10121 (PDRRM Act of 2010), RA 10173 (Data Privacy Act of 2012), a 2026 Institutional readiness assessment of Naga City’s CDRRMO (Sales, 2026), and San Jose’s (2022) survey of flood-prone Camarines Sur Municipalities.  
    
  N. P. Sales. 2026\. Institutional Readiness of CDRRMO Naga City Under the Philippine DRRM Act (RA10121). International Journal of Research and Innovation in Social Science 10, 14 (2026). [https://dx.doi.org/10.47772/IJRISS.2026.1014MG0025](https://dx.doi.org/10.47772/IJRISS.2026.1014MG0025)  
      
  J. C. San Jose. 2022\. Implementation of Disaster Risk Reduction and Management in Flood-Prone Areas in Camarines Sur: Basis for Policy Recommendations. International Journal of Research and Innovation in Social Science 6, 6 (2022), 532–536. [https://doi.org/10.47772/IJRISS.2022.6613](https://doi.org/10.47772/IJRISS.2022.6613)  
   

(A recognized gap: no direct barangay-secretary respondent has yet been interviewed; barangay-side findings below are inferred from the MDRRMO respondent’s account, not independently confirmed.)

## **2.2 Summary of Findings**

* **Reporting is informal and manual**: Barangays currently report to MDRRMo through messenger chat threads (situational reports on evacuee counts and incidents) with no structured fields, forms or shared spreadsheet/tool.  
* **Reporting Chain:** PDRRMC (province) convenes MDRRMC, which cascades to the barangay (BDRRMO); assigned kagawads per zone report to the barangay secretary, who consolidates for the MDRRMO, which in turn reports back up to PDRRMO \- a repeating cycle.  
* **Consolidation is time-sensitive but works day-to-day:** MDRRMO consolidates barangay reports within a day when power and signal hold, since a report is also owed to PDRRMO, major typhoons (e.g., TC: Kristine) can cause extended power/signal loss that disrupts this cycle.  
* **Priority order is already institutionally known, not computed:** The respondent named specific chronically flood-prone zones from direct experience (San Isidro Zone 7, Sitio Tabog Near Santa Lucia, Barangays near Bombon and the Coastal Area) and identifies vulnerable persons (PWD’s, Senior Citizen, Pregnant Women, children etc.) as the standing top priority \- this is existing local knowledge, not a gap requiring multi-criteria score.  
* **Digital-literacy and connectivity constraints are real:** Some barangays have weak signals; some long-tenured secretaries are unfamiliar with digital tools, and digitization has not been prioritized locally. The respondent nonetheless expressed openness to a simple tool (e.g., something like a shared spreadsheet).  
* **Hazard-zone data already exists externally:** MDRRMO already relies on DOST’s Hazard Hunter website to check hazard exposure by location; flooding is the top hazard shown for all of Magarao, not just specific barangays.  
* **Resource inventory is partial and manual:** Equipment (including boats) is tracked via a soft copy plus periodic physical counts; a recent supply intake was not yet fully reflected. Boats are already deployed to barangays to reduce the office’s uncommitted, on hand supply.  
* Manpower is largely contractual, augmented by volunteers: Regular staffing is thin (mostly job-order/contractual); full capacity is reached only when volunteers are activated during active emergencies. Multi-agency augmentation includes BFP, PNP, the Army, the Coast Guard, and volunteer groups (Gryphon, Magarao Disaster Volunteers).

3. # **Functional Requirements**

Requirements are prioritized as Must/ Should / Could/ Won’t. “Wont” items are included deliberately to record scope decisions made after the KII, most notably the move away from a weighted multi-criteria scoring engine.

| ID | Requirement | Priority |
| :---- | :---- | :---- |
| FR1 | The system must let barangay secretaries submit a structured digital situational report (zone, evacuees, evacuee count, incidents, water-level indicator, timestamp), replacing informal messenger reporting | Must |
| FR2 | The system must consolidate all submitted barangay situational reports into a single MDRRMO-level view in real time (Or as soon as connectivity allows) | Must |
| FR3 | The system must apply rule-based priority flags derived from known, pre-existing flood-prone zone classifications (e.g., San Isidro Zone 7, Sitio Tabog, Bombon, the barangay near coastal areas) to visually highlight zones likely to need urgent attention. | Must |
| FR4 | The system must allow MDRRMO personnel to view, filter, and export a consolidated report suitable for transmission to the PDRRMO | Must |
| FR5 | The system must track the status and general location/deployment of emergency resources (Rescue equipment, vehicles, boats).  | Must |
| FR6 | The system must support offline situational report entry at the barangay level, with automatic sync once connectivity is restored. |  Must |
| FR7 | The system should allow tagging of vulnerable-population counts (PWD, elderly, children ) within a situational report | Should |
| FR8 | The system should keep an audit log of report submissions and edits, including who submitted or modified an entry and when | Should |
| FR9  | The system should let MDRRMO personnel manually override or annotate a rule-based priority flag, preserving human-in-the-loop decision-making | Should |
| FR10 | The system could show multi-agency resource-sharing visibility (BFP, PNP, Army, Coast Guard, Volunteer groups such as Gryphon and the Magarao Disaster volunteers) | Could |
| FR11 | The system could display reference hazard-zone data linked from DOST Hazard Hunter rather than re-collecting it. | Could |
| FR12 | The system will not perform relief-goods distribution or inventory management for relief items \- this remains a DSWD function | Won’t |
| FR13  | The system will not perform flood forecasting or function as an early-warning system | Won’t |
| FR14 | The system will not implement a weighted multi-criteria scoring algorithm to compute priority order \- the KII established that priority order is already institutionally known, the system instead flags known zones (see FR3) | Won’t |

4. # **Non-Functional Requirements**

| ID | Requirement | Priority |
| :---- | :---- | :---- |
| NFR1 | Usability: The system must achieve a system usability scale (SUS) score of at least 68 when UAT is conducted with MDRRMO personnel, including staff with limited prior digital-tool experience, during the development’s later testing phase. | Must |
| NFR2 | Availability: Situational Report entry must remain fully functional with zero connectivity; once connectivity is restored, unsynced entries must sync within 5 minutes | Must |
| NFR3 | Data Privacy: resident/household data must be encrypted at rest and in transit, and access-controlled, per RA 10173 (Data Privacy Act of 2012). | Should |
| NFR4 | Performance: The Consolidated MDRRMO dashboard should refresh within 3 seconds under typical municipal-scale report volume. | Should |
| NFR5 | Reliability: The system should retain unsynced local data for at least 72 hours during power/signal outage, reflecting the extended outages reported during Typhoon Kristine. | Should |
| NFR6 | Accessibility: The interface could offer a low-bandwidth/lite mode for weak-signal conditions common in some barangays. | Could |
| NFR7 | Learnability: a barangay secretary could complete a first situational submission within 10 minutes without formal training, given that some secretaries are long-tenured and less familiar with digital tools | Could |

5. # Key Use Cases/ User Stories

* **US1**: As a barangay secretary, I want to submit a structured flood situation report from a phone so that MDRRMO receives accurate, timely information without relying on an informal Messenger thread.  
* **US2**: As an MDRRMO focal person, I want a consolidated auto-flagged view of all barangay reports so that I can quickly see which zones likely need urgent response without manually piecing together Messenger messages under time pressure.  
* **US3**: As an MDRRMO focal person, I want the system’s priority flags to be based on already-known flood-prone zones (e.g., San Isidro, Ponong, Barobaybay, Carigsa, Sitio Tabog) so that the tool checks and confirms my own experimental judgement rather than asking me to trust an unfamiliar scoring formula.  
* **US4**: As an MDRRMO resource officer, I want to see the current status and deployment of rescue equipment and boats so that I can decide to send remaining resources during ongoing operations.  
* **US5**: As a PDRRMO recipient, I want to receive a standardized, exportable consolidated report from MDRRMO instead of a manually compiled account so that province-level situational awareness is faster and more consistent across municipalities.

6. # **Assumptions, Constraints, and Open Issues**

## **6.1 Assumptions**

* Barangay secretaries have access to at least a basic smartphone, even where digital familiarity is limited.   
* Existing flood-prone zone classifications (Hazard Hunter plus MDRRMO's own experiential knowledge) are stable enough to serve as the initial rule set for priority flagging.   
* MDRRMO's office retains power/connectivity long enough on most days to consolidate and transmit reports to PDRRMO, consistent with the KII's "within a day" account under normal conditions. ●  
* DSWD will continue to independently handle relief-goods distribution outside FloodNode's scope.

## **6.2 Constraints**

* Technical: PostgreSQL with a rules-based (not weighted-scoring) engine; React, Node.js, and PostGIS are the provisional stack.   
* Regulatory: must comply with RA 10121 (PDRRM Act) and RA 10173 (Data Privacy Act); evaluated against ISO/IEC 25010 and SUS. 	  
* Time: the capstone timeline (August–December 2026\) limits delivery to a functional prototype, not a full municipal deployment.   
* Data: there is no existing validated dataset at MDRRMO to test the originally proposed 85% expert-agreement benchmark; the validation approach needs redesign now that scoring is rule-based rather than weighted.   
* Evidence: no direct barangay-secretary respondent has been interviewed yet, so barangay-side usability requirements are inferred rather than directly validated.

## **6.3 Open Issues**

* How should the offline-first design be validated, given that even the MDRRMO office itself loses power/signal during major typhoons (e.g., Typhoon Kristine)?   
* What governance or audit process should apply if the rule-based flood-zone priority classifications need to be updated after deployment?   
* Should a lightweight onboarding/training feature be included for secretaries with limited digital-tool experience, or is that out of scope for a capstone prototype?   
* The theoretical framework and statistical test design for the broader thesis remain pending adviser confirmation, which may affect how system evaluation is ultimately framed.

7. # **Attachment of Data-Gathering Evidence**

The following evidence supports the findings in Section 2 and is attached/referenced separately from this document

**Key Informant Interview transcript (English Translation)- MDRRMO Magarao Personnel**  
[https://docs.google.com/document/d/1fdr9K56Pp\_kbMrgFbdh\_tki0QLo2CKNPkJo67QB\_ZK4/edit?usp=sharing](https://docs.google.com/document/d/1fdr9K56Pp_kbMrgFbdh_tki0QLo2CKNPkJo67QB_ZK4/edit?usp=sharing)

**Guide Interview Questions**  
[https://docs.google.com/document/d/1g8RAIcdDwnfbXrGzidWD8B2FA57-g8tJeWqtRTeWvsE/edit?usp=sharing](https://docs.google.com/document/d/1g8RAIcdDwnfbXrGzidWD8B2FA57-g8tJeWqtRTeWvsE/edit?usp=sharing) 

**Picture of the researchers along with the MDRRMO secretary**  
