# ADR-03 Single service with portable audit artifacts

Status: proposed for design review. Defender: Omar Aktoty. Revised 25 December 2026.

## Context
Every audit must be exportable (FR-05), keep the review decision (FR-11) and effort data (FR-12), be deletable (FR-13), expire after 24 hours (NFR-03) and be repeatable (NFR-05). The Must items take 76 person-hours, and the plan has 39 person-hours per week. Related risk: R-02.

## Options
1. Distributed services: separate API, queue and worker services with a managed database.
2. Modular single service: one Node.js service with separate modules, where AuditStore writes one set of JSON and HTML files per job.

| Requirement | Option 1 | Option 2 |
| --- | --- | --- |
| FR-05 export | Report is assembled from the database | The stored file is the export |
| FR-13 and NFR-03 deletion | Delete in the database, the queue and file storage | Delete one job directory |
| NFR-05 repeatable audit | Needs the same deployed services | Needs the repository and the job files |
| Concurrent users | Scales by adding workers | Limited to one machine |

## Decision and justification
Option 2 is selected. FR-13 and NFR-03 are easier to verify when all data of a job is in one place, and NFR-05 is met by files that can be opened on another machine. No requirement in the SRS sets a number of concurrent users, so the main advantage of option 1 is not needed now. T05 confirms that AuditStore writes a readable report with the unchanged original.

## Consequences
- Limitation: one machine limits the number of parallel audits.
- Limitation: local files provide no access control between users; this must be added before multi-user use.
- Cost: moving to a database later requires a new AuditStore implementation; the other modules use only its interface.
- Benefit: no hosting or database cost during the course.
