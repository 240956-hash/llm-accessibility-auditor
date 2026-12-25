# A Software requirements specification

Project: LLM-Assisted Web Accessibility Auditor with Automated Fix Suggestions: Comparison with axe-core and Lighthouse. Group SE-2402. Date 21 December 2026; revised 25 December 2026.

The four project problems are semantic coverage, developer expertise, manual effort and ungrounded model output. We retain the PA1 direction and define a staged implementation. Requirements are proposed product commitments; their limits are not measured benefits. The PA2 PoC implements a narrow verification experiment, not the complete service.

## Users and goal coverage
| Actor | Goals | Requirements |
| --- | --- | --- |
| Developer | Submit HTML; read guidance; inspect changes; export HTML | FR-01,03,05,07,08,14; NFR-04 |
| QA reviewer | Inspect evidence; review semantics; decide; compare tools/effort | FR-02,04,06,09,10,11,12; NFR-05 |
| Operator | Configure limits; protect secrets; delete content; inspect metadata | FR-13,15; NFR-01,02,03,05 |
| External website | Provide authorised content/resources/redirects | FR-08; NFR-01 |
| LLM service | Receive context; suggest; return usage | FR-03,09,12,15; NFR-02 |
| Lighthouse / axe-core | Inspect; report findings; identify version | FR-02,04,10; NFR-05 |

## Requirements
### FR-01 Submit HTML
Type: Functional. Actor: Developer. Priority: Must.

The system shall accept an HTML file uploaded by a developer and create an audit job for it.

Acceptance: Accept one UTF-8 HTML upload up to 1 MiB and return a job ID; reject larger or non-HTML input with a validation error.

Test: T01. State: Specified; not yet implemented.

### FR-02 Audit rendered page
Type: Functional. Actor: Developer. Priority: Must.

The system shall audit the rendered page with axe-core and report every detected violation.

Acceptance: For a seeded page, return rule ID, impact, target and affected HTML for every detected node.

Test: T02. State: Executed PoC subcase: rule and affected HTML.

### FR-03 Generate constrained candidate
Type: Functional. Actor: Developer. Priority: Must.

The system shall accept a repair candidate only as a list of schema-valid attribute edits.

Acceptance: Accept only schema-valid attribute patches on unique ID targets; reject executable attributes, unknown fields and missing targets.

Test: T03. State: Executed: schema/selector cases.

### FR-04 Re-scan candidate
Type: Functional. Actor: QA reviewer. Priority: Must.

The system shall re-scan each repair candidate and compare its findings with those of the original page.

Acceptance: Compare findings by rule and target, record resolved/new issues and reject candidates introducing any new scanned violation.

Test: T04. State: Executed: fix and regression fixtures.

### FR-05 Export original and candidate
Type: Functional. Actor: Developer. Priority: Must.

The system shall let a developer export the original HTML, the candidate HTML and the audit report.

Acceptance: Download original HTML, candidate HTML and a JSON report with the same job ID; original bytes remain unchanged.

Test: T05. State: Executed: core export/original preservation.

### FR-06 Review semantic uncertainty
Type: Functional. Actor: QA reviewer. Priority: Must.

The system shall keep every repair candidate pending until a QA reviewer has judged its meaning.

Acceptance: A structurally valid candidate remains pending semantic review until the reviewer records a decision; scanner success alone never sets semantic approval.

Test: T06. State: Executed: semantic-review invariant.

### FR-07 Read explanations
Type: Functional. Actor: Developer. Priority: Should.

The system shall explain each finding to a developer in terms of user impact and the proposed code change.

Acceptance: Each displayed issue includes user impact, affected element, supporting context and a proposed code explanation.

Test: T07. State: Specified; not yet implemented.

### FR-08 Submit public URL
Type: Functional. Actor: Developer. Priority: Should.

The system shall audit a public web page submitted as a URL after validating its destination.

Acceptance: Accept public HTTP/S destinations only after address and redirect validation; blocked destination fixtures never receive a browser request.

Test: T08. State: Specified; not yet implemented.

### FR-09 Inspect contextual findings
Type: Functional. Actor: QA reviewer. Priority: Should.

The system shall show a QA reviewer contextual findings that rule-based scanners do not report.

Acceptance: Run contextual review on a clean structural fixture and label model findings as suggestions with element/context references.

Test: T09. State: Specified; not yet implemented.

### FR-10 Compare tool reports
Type: Functional. Actor: QA reviewer. Priority: Should.

The system shall present axe-core and Lighthouse results for the same page side by side.

Acceptance: Store axe-core and Lighthouse outputs separately with versions and explain overlapping rule coverage; do not average scores.

Test: T10. State: Specified; not yet implemented.

### FR-11 Accept or reject candidate
Type: Functional. Actor: QA reviewer. Priority: Must.

The system shall let a QA reviewer accept or reject a repair candidate and record the reason.

Acceptance: Record reviewer decision and explanation; rejected candidates cannot replace the original export.

Test: T11. State: Specified; not yet implemented.

### FR-12 Measure effort and usage
Type: Functional. Actor: QA reviewer. Priority: Should.

The system shall record audit time, reviewer time and model usage for each job.

Acceptance: Record automated elapsed time, reviewer active time and model token counts as separate fields; missing usage is null with a reason.

Test: T12. State: Specified; not yet implemented.

### FR-13 Delete job data
Type: Functional. Actor: Operator. Priority: Must.

The system shall let an operator delete all stored data of a job.

Acceptance: Deleting a job removes its stored HTML and artifacts and makes its report endpoint return not found.

Test: T13. State: Specified; not yet implemented.

### FR-14 Inspect readable code diff
Type: Functional. Actor: Developer. Priority: Could.

The system shall show a developer the attribute changes of a candidate as a readable diff.

Acceptance: Show added and removed attributes for each candidate without executing the candidate markup in the report page.

Test: T14. State: Specified; not yet implemented.

### FR-15 Enforce repair budget
Type: Functional. Actor: Operator. Priority: Must.

The system shall limit the number of repair attempts for each job.

Acceptance: Stop after two candidate attempts per job and report budget exhausted without discarding the original.

Test: T15. State: Specified; not yet implemented.

### NFR-01 Isolate untrusted content
Type: Non-functional. Actor: Operator. Priority: Must.

The system shall render uploaded HTML without any outbound network access.

Acceptance: Block outbound network in uploaded-fixture mode; tests show no subresource fetch reaches a listening endpoint and no host credentials enter page content.

Test: T16. State: Executed PoC subcase: outbound request blocked; wider isolation pending.

### NFR-02 Keep credentials private
Type: Non-functional. Actor: Operator. Priority: Must.

The system shall keep model provider credentials on the server side only.

Acceptance: Repository and browser-facing JSON contain no provider key; only the server-side adapter may read credentials from environment.

Test: T17. State: Specified; not yet implemented.

### NFR-03 Bound data retention
Type: Non-functional. Actor: Operator. Priority: Should.

The system shall delete stored page content no later than 24 hours after the job is created.

Acceptance: A scheduled deletion test with an injected clock removes artifacts older than the configured 24-hour retention limit.

Test: T18. State: Specified; not yet implemented.

### NFR-04 Support keyboard use
Type: Non-functional. Actor: Developer. Priority: Must.

The system shall let a user complete the submit, review and download flow with the keyboard alone.

Acceptance: The submit-review-download flow works using Tab, Shift+Tab and Enter, with visible focus and accessible control names.

Test: T19. State: Specified; not yet implemented.

### NFR-05 Reproduce every audit
Type: Non-functional. Actor: QA reviewer. Priority: Must.

The system shall store with every report the data needed to repeat the audit.

Acceptance: Every report records input digest, browser/scanner versions, viewport, rules, timestamp and adapter mode; missing required fields fail validation.

Test: T20. State: Specified; not yet implemented.

## Scope and exclusions
Must items define the first MVP: uploaded HTML, audit, bounded candidate processing, review, export and isolation. URL fetching, contextual discovery and tool comparison are staged Should items, preserving the full PA1 direction while limiting first-release scope. No automatic deployment or conformance certification. A full live LLM adapter is pending credential setup; the PoC uses clearly marked captured proposals.


Delivery horizon clarification: every Must requirement is part of one product MVP, scheduled for the end of S5 (proposed 24 January 2027). The one-week PA2 design/PoC package is an earlier checkpoint, not a different smaller MVP.
