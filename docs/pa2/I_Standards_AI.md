# I Standards mapping and AI Use Statement

## Public-overview mapping
We use public summaries, not the paid full standards, and do not claim formal conformance or invent clause numbers.

| Source | Artifact | Application |
| --- | --- | --- |
| ISO/IEC/IEEE 29148:2018, public overview | FR-01, FR-03, FR-06, NFR-01; A_SRS.md and H_Traceability.md | Identify requirements; state verifiable acceptance; record priority and test links across lifecycle information items. |
| ISO/IEC/IEEE 42010:2022, public overview | D_Architecture.md; all five views; ADR-01..03 | Express architecture through stakeholder concerns, multiple views, relationships and rationale; state consistency and PoC boundary. |

### Architecture views and the concerns they address
| View | Stakeholder | Concern |
| --- | --- | --- |
| Context (C4) | Supervisor, operator | What is inside the system and what is external |
| Container (C4) | Operator, developer team | Where untrusted HTML is processed and where data is stored |
| Component (C4) | Developer team | Which module validates, scans and stores |
| Sequence (UML) | QA reviewer | When a candidate is rejected and when a person decides |
| Data model (UML) | Operator, QA reviewer | Which data is kept, linked and deleted |

Sources accessed 21 December 2026: https://www.iso.org/standard/72089.html and https://www.iso.org/standard/74393.html. The supplied PA2 specification determines required fields and deliverables.

## National requirements check with supervisor
Status: PREPARED BY THE TEAM, NOT YET CHECKED WITH THE SUPERVISOR. Supervisor: Talapiden Kulash. The table lists the documents to discuss; it is not a legal conclusion. The full current texts must be read before the meeting.

| Document | Why it may apply | Effect on the project | Question for the supervisor |
| --- | --- | --- | --- |
| Law "On Personal Data and Their Protection", 21 May 2013 No. 94-V; Article 16 covers cross-border transfer | Uploaded HTML may contain personal data, and a model provider may be abroad | NFR-02, NFR-03, FR-13, R-04: test pages without personal data, 24-hour retention, deletion | Is consent needed if only synthetic pages are used? |
| Law "On Artificial Intelligence", signed 17 November 2025, in force since January 2026 | The service will show AI-generated suggestions; users must be informed that AI is used, and synthetic content must be labelled | FR-09 labels model findings as suggestions; the user interface must state that AI is used | Do the labelling rules apply to code suggestions in a student project? |
| ST RK 2191-2023 "Information technologies. Accessibility of web content for persons with disabilities", based on WCAG 2.2 | It is the national standard for the subject of the project | Reference for the rule set and for NFR-04 | Should the evaluation refer to ST RK 2191-2023 in addition to WCAG? |
| Graduation project rules of Astana IT University | Format and approval of the project | Templates and declaration | Which forms are mandatory? |

Sources accessed 25 December 2026: https://adilet.zan.kz/rus/docs/Z1300000094 (address of the official text; it could not be opened during preparation, so the title and Article 16 heading were taken from search extracts); https://www.gov.kz/memleket/entities/maidd/press/news/details/1143060?lang=ru; https://prg.kz/m/amp/document/36072514/; https://prg.kz/m/amp/document/32946822.

### Record of the check (to be completed at the meeting)
| Field | Value |
| --- | --- |
| Date | |
| Participants | |
| Conclusion of the supervisor | |
| Required changes | |

The fields are empty because the meeting has not taken place.

## AI Use Statement
OpenAI Codex drafted the requirements, backlog, ADRs, diagrams, report and slides, and wrote the proof of concept and its tests. Anthropic Claude Code reviewed the package against the specification on 25 December 2026 and revised the requirement wording, risk valuation, ADRs, workload, diagrams, report and slides. Neither tool provided supervisor approval, signatures, official course dates, personal availability or evidence of individual contribution. The PoC ModelAdapter uses captured suggestions; it is not a live LLM experiment. Team members must review and understand this work before signing a declaration. Details are in AI_Log.md.
