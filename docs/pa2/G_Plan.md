# G Effort estimate and sprint plan

Planning scenario, not confirmed course calendar: eight weekly sprints from 21 December 2026 to 14 February 2027. Proposed MTR: 17 January 2027. Proposed final defense: 14 February 2027. Replace these dates with the official timetable before submission. Personal availability is unconfirmed; the specification supplies an academic allowance of 13 hours per student for PA2. We provisionally reuse that ceiling for planning, not as a statement of members' actual free time.

| Member | Provisional h/week | Evidence |
| --- | --- | --- |
| Omar Aktoty | 13 | PA2 specification 1.4; actual availability unconfirmed |
| Zharylkassyn Aldiyar | 13 | PA2 specification 1.4; actual availability unconfirmed |
| Tagishev Aldiyar | 13 | PA2 specification 1.4; actual availability unconfirmed |

Team planning capacity: 3 x 13 = 39 person-hours/week. Must requirements: 76 hours; all requirement work: 127 hours. The product delivery horizon is S2-S5, not the single PA2 preparation week. Must items constitute the complete MVP; PA2 S1 is a design-review milestone with a required PoC, not an MVP-completion milestone. S2-S5 allocate 76 hours of Must work within 156h capacity; remaining headroom covers integration/review.

| Sprint | Dates (provisional) | Goal | Items | Estimate h | Capacity h |
| --- | --- | --- | --- | --- | --- |
| S1 | 2026-12-21 to 2026-12-27 | PA2 design package and review | PA2 A-I, PoC and nine-slide review | 39 | 39 |
| S2 | 2026-12-28 to 2027-01-03 | Upload and auditable scanning | BL-01, BL-02, BL-20 | 18 | 39 |
| S3 | 2027-01-04 to 2027-01-10 | Patch verification and semantic status | BL-03, BL-04, BL-06 | 24 | 39 |
| S4 | 2027-01-11 to 2027-01-17 | Review controls; partial-progress MTR | BL-05, BL-11, BL-13, BL-15 | 18 | 39 |
| S5 | 2027-01-18 to 2027-01-24 | Complete all Must items; MVP gate | BL-16, BL-17, BL-19 | 16 | 39 |
| S6 | 2027-01-25 to 2027-01-31 | Explain and audit approved URLs | BL-07, BL-08, BL-18 | 22 | 39 |
| S7 | 2027-02-01 to 2027-02-07 | Context and scanner comparison | BL-09, BL-10, BL-12 | 23 | 39 |
| S8 | 2027-02-08 to 2027-02-14 | Diff, evaluation and proposed final defense | BL-14, evaluation/report/rehearsal reserve 20h | 26 | 39 |

S1 is a proposed 39-hour allocation for this package; it is not a time log. S2-S8 total 147 hours including 20 hours of evaluation/rehearsal work, against 273 hours capacity. No requirement is counted twice. Confirm actual calendars and move milestones rather than silently overloading a member. Scope reduction: uploaded HTML and constrained fixes first; URL/context/Lighthouse extras follow the stable verification core. If real capacity is lower, defer Should/Could items.

## Load per member
No member is planned above 13 hours in any sprint. BL-06, BL-12, BL-17 and BL-20 were reassigned on 25 December 2026, because Tagishev Aldiyar had 16 h in S3 and 15 h in S7.

| Sprint | Omar Aktoty | Zharylkassyn Aldiyar | Tagishev Aldiyar | Total h |
| --- | --- | --- | --- | --- |
| S2 | BL-01: 6 | BL-02: 8 | BL-20: 4 | 18 |
| S3 | BL-04: 8 | BL-06: 6 | BL-03: 10 | 24 |
| S4 | BL-13: 4 | BL-05, BL-11: 10 | BL-15: 4 | 18 |
| S5 | BL-16, BL-19: 12 | 0 (review and integration) | BL-17: 4 | 16 |
| S6 | BL-07: 8 | BL-08: 10 | BL-18: 4 | 22 |
| S7 | BL-10: 8 | BL-12: 5 | BL-09: 10 | 23 |
| S8 | reserve: 8 | BL-14: 6; reserve: 4 | reserve: 8 | 26 |
| Total | 54 | 49 | 44 | 147 |

## Seven-day checkpoint requirement
The specification calls for commits on seven separate days. The package was drafted on 21 December 2026, but the repository has commits only from 25 December 2026. Commits have not been backdated. A single completed package cannot substitute for the required seven-day process evidence.


## Explicit completion gates
- PA2 design-review package: S1, 21-27 December 2026, 39 planned person-hours for A-I, a narrow PoC and review materials. This is not a commitment to complete all product requirements.
- MTR: proposed 17 January 2027, a partial-progress review. Remaining Must security/keyboard work is still visible.
- Product MVP: proposed 24 January 2027, end of S5. All 76 Must hours, including review controls, isolation and keyboard use, must be completed and accepted together. S2-S5 capacity is 156 person-hours; 76 are allocated, leaving 80 for integration, review and uncertainty.
- Final defense: proposed 14 February 2027. Should/Could work is conditional on the accepted MVP and actual confirmed capacity.
These dates are explicit scenario gates, not institutional deadlines. If the course requires an earlier MVP, re-prioritise openly with the supervisor; do not relabel a partial PoC as the product MVP.
