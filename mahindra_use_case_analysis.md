# 🚗 Project Analytics Dashboard — Value for Mahindra Automotive & Manufacturing

> **Platform:** Industrial Analytics Platform (FastAPI + React)
> **Version:** 1.0.0
> **Analysis Date:** June 10, 2026

---

## Executive Summary

The **Project Analytics Dashboard** is a full-stack industrial project management and analytics platform purpose-built for complex, multi-team engineering environments. Its feature set — spanning project lifecycle management, budget intelligence, milestone tracking, AI-assisted meeting capture, issue escalation, and enterprise-grade role-based access — maps directly onto the operational complexity of a large automotive and manufacturing conglomerate like **Mahindra & Mahindra (M&M)**.

This document outlines how each platform capability delivers measurable value for Mahindra's automotive and manufacturing operations.

---

## 🏭 Mahindra's Operational Context

Mahindra operates across:
- **Automotive R&D** — New vehicle program launches (SUVs, EVs, trucks)
- **Manufacturing Plants** — Nashik, Chakan, Haridwar, Zaheerabad, and more
- **Procurement & Supply Chain** — Thousands of Tier-1 & Tier-2 vendors
- **Cross-functional Teams** — Engineering, Finance, QA, Procurement, IT, HR
- **Design & Release Cycles** — Gate-based product development (PDP/DVP)

The platform addresses pain points in all of these areas.

---

## 📋 Module-by-Module Value Analysis

---

### 1. 🗂️ Project Master — Vehicle Program & Plant Initiative Management

**Platform Capability:**
- Centralized project registry with sub-categories, ownership, and status tracking
- Role-based visibility — admins, project leads, VPs, and team members see only what is relevant
- VP Dashboard (`VPProjectDashboard.jsx`) for portfolio-level rollups

**Mahindra Application:**

| Scenario | How the Platform Helps |
|---|---|
| **New SUV / EV Program Launch** | Create a project per vehicle program (e.g., *BE 6e EV*, *Thar Roxx*) with sub-categories for Body, Powertrain, Electronics, Software |
| **Plant Capacity Upgrade Projects** | Track civil, machinery, and commissioning phases under a single plant project |
| **IT/Digital Transformation Initiatives** | Manage ERP rollouts, IoT deployments as structured projects with owners |
| **Cross-plant Coordination** | Assign teams across Chakan, Nashik plants within the same project workspace |

**Key Benefit:** Eliminates siloed Excel trackers and email threads — all program data in one governed repository.

---

### 2. 📅 Milestone & Baseline Tracking — Design Gate / DVP Compliance

**Platform Capability:**
- Full milestone lifecycle: creation, column-level configuration, dependency mapping, baselines, and task follow-ups
- `ProjectMilestone`, `ProjectBaseline`, `ProjectDependency`, `ProjectRelease` models
- Gantt-style timeline views with late/on-track/completed status

**Mahindra Application:**

| Scenario | How the Platform Helps |
|---|---|
| **PDP Gate Reviews (G0–G6)** | Map each design gate as a milestone with owner, planned vs. actual dates, and baseline freeze |
| **DVP/DVR Test Milestone Tracking** | Track Design Validation Plan completion per system (brakes, ADAS, NVH) as milestones |
| **Production Readiness Milestones** | Monitor PPAP sign-off, SOP (Start of Production) readiness, and pre-launch activities |
| **Baseline vs. Actuals Analysis** | Instantly see schedule slippage vs. the approved baseline for MRM/QMR reviews |
| **Design Release Excel Integration** | The existing `Design_Release_Expanded.xlsx` in the repo signals that design release data is already being ingested into the platform |

**Key Benefit:** Replaces fragmented MS Project files with a live, web-accessible milestone tracker that management can review anytime.

---

### 3. 💰 Budget Master & Intelligence — Program Cost Governance

**Platform Capability:**
- Budget summaries and revision tracking (`budget_summaries`, `budget_revisions` DB tables)
- Multi-currency support (`currency.py` API)
- Procurement intelligence module with automated scheduler (`scheduler_service`)
- Budget upload via Excel with validation
- VP-level budget rollup views

**Mahindra Application:**

| Scenario | How the Platform Helps |
|---|---|
| **Capex Tracking for Plant Expansion** | Log approved Capex, track actuals vs. budget per project phase |
| **Program Development Cost (PDC) Monitoring** | Track engineering spend, tooling costs, and testing budgets per vehicle program |
| **Vendor Purchase Order Intelligence** | Procurement intelligence engine surfaces cost anomalies, vendor delays, and overrun risks |
| **Budget Revision Audit Trail** | Every budget revision is stored with timestamps — full auditability for Finance and MRM |
| **Multi-currency Support** | Useful for import content (chips, raw materials priced in USD/EUR) |

**Key Benefit:** Finance and Program Management can align on the same live cost data, eliminating month-end reconciliation surprises.

---

### 4. 🤝 Meetings & MOM (Minutes of Meeting) — Governance & Decision Traceability

**Platform Capability:**
- Full meeting lifecycle: scheduling, live speech-to-text capture (`SpeechToText.jsx`), transcript processing (`transcribe.py`), MOM generation, and saved MOM archival
- AI-assisted transcript summarization with action item extraction
- Real-time WebSocket-based meeting capture
- Google Calendar token integration for meeting sync

**Mahindra Application:**

| Scenario | How the Platform Helps |
|---|---|
| **Program Review Meetings (MRM/PRM)** | Capture decisions, action items, and owners in real time — auto-generate MOM |
| **Plant Operations Reviews** | Weekly/monthly plant KPI meetings with AI-summarized outcomes and assigned actions |
| **Design Review Meetings** | Engineering gate reviews with linked project milestones and issue tracking |
| **Cross-functional Sync Meetings** | Quality, Procurement, Finance, and Engineering on the same meeting record |
| **Action Item Follow-up** | `ProjectTaskFollowup` model ensures every MOM action is tracked to closure |
| **Audit-ready Governance** | Full meeting history, transcripts, and MOMs stored and searchable — critical for IATF 16949 compliance |

**Key Benefit:** Eliminates the *"who said what in which meeting"* problem. Every decision and action item is traceable — a critical need for automotive program governance.

---

### 5. 📁 Tracker & Dataset Management — Engineering Data Ingestion

**Platform Capability:**
- Tracker upload module (`UploadTrackers.jsx`, `tracker_api.py`) for Excel/CSV ingestion
- `TrackerIngestion` model for managing upload state
- `ExcelTableViewer.jsx` for in-browser Excel preview
- Dataset management API (`datasets.py`) with 40KB of logic — filtering, search, pagination

**Mahindra Application:**

| Scenario | How the Platform Helps |
|---|---|
| **Design Release Tracker** | Upload and manage the existing `Design_Release_Expanded.xlsx` — track drawing releases, revisions, and responsible engineers |
| **PPAP Tracker** | Upload part approval matrices and track approval status across Tier-1 suppliers |
| **Quality / Defect Tracker** | Ingest field return data or warranty trackers for trend analysis |
| **Test & Validation Tracker** | DVP status updates from test teams uploaded as structured datasets |
| **Supplier Delivery Tracker** | Track on-time delivery performance of critical component suppliers |

**Key Benefit:** Turns static, email-shared Excel files into searchable, filterable, version-tracked datasets accessible to all authorized stakeholders.

---

### 6. ⚠️ Issues & Escalation Management — Problem Resolution Governance

**Platform Capability:**
- Full issue lifecycle: creation, comments, actions, escalations (`Issue`, `IssueAction`, `IssueComment`, `IssueEscalation` models)
- Linked to projects and milestones
- Audit log of all issue state changes

**Mahindra Application:**

| Scenario | How the Platform Helps |
|---|---|
| **Product Quality Issues (8D/CAPA)** | Log quality issues with structured root cause, action plan, and escalation path |
| **Supplier Non-conformances** | Track NCRs against specific suppliers, link to procurement data |
| **Plant Production Stoppages** | Immediate issue logging with escalation to Plant Head / VP level |
| **Engineering Change Request (ECR) Issues** | Capture change-driven issues with impact analysis links |
| **Safety & Near-miss Incidents** | Log plant safety issues with corrective action tracking |

**Key Benefit:** Replaces ad-hoc WhatsApp escalations and email chains with a structured, auditable issue management system — essential for IATF 16949 / ISO 9001 compliance.

---

### 7. 👥 Employee & Team Master — Organizational Hierarchy Management

**Platform Capability:**
- Employee master with department, role, and project assignment
- Team management API (`teams.py`, `project_team.py`)
- Role-based access control (RBAC) with seeded default roles
- Department master (`departments.py`)

**Mahindra Application:**

| Scenario | How the Platform Helps |
|---|---|
| **Cross-functional Program Teams** | Map System Engineers, Testing Engineers, Procurement Leads to specific vehicle programs |
| **Plant-wise Team Segregation** | Department-level isolation ensures Chakan plant team sees only their projects |
| **VP / Director Portfolio View** | Senior leadership gets the VP Dashboard rollup without needing project-level access |
| **Contractor & Deputed Staff Management** | Manage external employees (temp, contract, deputed from JV partners) with scoped access |

**Key Benefit:** Eliminates the need for manual user management in spreadsheets — a single source of truth for who owns what.

---

### 8. 🤖 AI Agent View — Intelligent Program Insights

**Platform Capability:**
- `AgentView.jsx` (102KB) — the largest frontend module, an AI-powered analytical interface
- Real-time chat interface (`chats.py`, WebSocket support)
- Natural language query over project, budget, milestone, and meeting data
- Integrated with the backend chat history (`ChatHistory` model)

**Mahindra Application:**

| Scenario | How the Platform Helps |
|---|---|
| **"What programs are at risk this quarter?"** | AI agent scans milestones, budgets, and issues to surface at-risk programs |
| **"Summarize last week's MRM action items"** | Agent pulls from MOM records and generates a consolidated summary |
| **"Which suppliers have delivery issues this month?"** | Agent queries procurement intelligence and tracker data |
| **"Show budget overruns across all active programs"** | AI aggregates budget revision data across all projects in real time |

**Key Benefit:** Provides Mahindra's program managers and VPs a conversational interface to interrogate complex, multi-project data — no SQL, no reports, just answers.

---

### 9. 🔐 Security & Enterprise Governance — Automotive-grade Controls

**Platform Capability:**
- JWT authentication with OTP-based password reset
- Rate limiting (`slowapi`), HTTPS-enforced security headers (HSTS, CSP)
- GZip compression, audit logging (`audit_logs.py`)
- Application access request workflow (`application_access.py`)
- Enterprise configuration (`enterprise.py`, `EnterprisePage.jsx`)

**Mahindra Application:**

| Scenario | How the Platform Helps |
|---|---|
| **IATF 16949 / ISO 9001 Audit Readiness** | Full audit log of every data change, user action, and system event |
| **Data Access Governance** | Role-based access ensures IP-sensitive design data is not accessible to unauthorized users |
| **Enterprise SSO Readiness** | Authentication architecture can be extended to integrate with Mahindra's corporate SSO/AD |
| **Vendor Portal Scoping** | Supplier-facing access can be scoped with limited project visibility |

---

## 📊 Summary — Business Value Matrix

| Business Area | Pain Point Addressed | Platform Module |
|---|---|---|
| Vehicle Program Management | Fragmented trackers, no single source of truth | Project Master, Milestone Tracker |
| Engineering Gate Reviews | No live milestone vs. baseline visibility | Milestone & Baseline |
| Program Cost Control | Budget overruns discovered late | Budget Master & Intelligence |
| Meeting Governance | MOMs lost, actions not tracked | Meetings & MOM (AI-assisted) |
| Design Release Management | Excel files emailed, no version control | Tracker & Dataset Management |
| Quality & Escalations | Escalations via WhatsApp / email | Issues & Escalation Module |
| Leadership Reporting | Manual PowerPoint for every MRM | VP Dashboard, AI Agent View |
| Compliance & Audit | No central audit trail | Audit Logs, Security Module |
| Cross-plant Coordination | No unified team and project visibility | Employee & Team Master |

---

## 🚀 Recommended Pilot Deployment at Mahindra

> **Suggested Pilot Program:** *Thar.e EV / BE 6e Program Office*

**Phase 1 (Months 1–2):** Onboard 1 vehicle program — configure projects, milestones, and team
**Phase 2 (Months 3–4):** Activate Budget module with Finance team; upload existing program trackers
**Phase 3 (Months 5–6):** Enable MOM capture for weekly PRM/MRM; activate AI Agent for leadership queries
**Phase 4 (Month 7+):** Roll out to additional programs; integrate with Mahindra ERP for budget sync

---

## 📝 Conclusion

The Project Analytics Dashboard is not a generic project management tool. Its **industrial DNA** — design release Excel ingestion, procurement intelligence, gate milestone tracking, AI-assisted MOM capture, and enterprise RBAC — makes it a strong fit for the **complex, multi-stakeholder, compliance-driven environment** of Mahindra Automotive & Manufacturing.

Deployed effectively, it can **reduce program reporting effort by 40–60%**, **eliminate MOM action item leakage**, and give leadership **real-time, AI-queryable visibility** into every active vehicle program and plant initiative.

---

*Document generated from live project analysis of the Industrial Analytics Platform codebase.*
*Platform: FastAPI (Python) + React (Vite) | Deployed: Render + Vercel*
