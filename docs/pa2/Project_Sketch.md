# Project Sketch

LLM-Assisted Web Accessibility Auditor with Automated Fix Suggestions: Comparison with axe-core and Lighthouse. SE-2402. Omar Aktoty, Zharylkassyn Aldiyar, Tagishev Aldiyar. 21 December 2026.

## Sketch 1 Users and goals
- Developer: Submit page HTML; Read actionable explanations; Inspect suggested changes; Export corrected HTML.
- QA reviewer: Inspect scan evidence; Review semantic uncertainty; Accept or reject changes; Compare tools and effort.
- Operator: Configure job limits; Protect model credentials; Delete retained content; Inspect audit metadata.
- External website: Provide authorised public content; Return page resources; Expose redirects for validation.
- LLM service: Receive minimal page context; Return schema-bound suggestions; Return usage metadata.
- Lighthouse / axe-core: Inspect rendered page state; Return findings and impact; Identify tool version.

## Sketch 2 Rough requirements
R1. For Developer, the system shall submit html (FR-01).
R2. For Developer, the system shall audit rendered page (FR-02).
R3. For Developer, the system shall generate constrained candidate (FR-03).
R4. For QA reviewer, the system shall re-scan candidate (FR-04).
R5. For Developer, the system shall export original and candidate (FR-05).
R6. For QA reviewer, the system shall review semantic uncertainty (FR-06).
R7. For Developer, the system shall read explanations (FR-07).
R8. For Developer, the system shall submit public url (FR-08).
R9. For QA reviewer, the system shall inspect contextual findings (FR-09).
R10. For QA reviewer, the system shall compare tool reports (FR-10).
R11. For QA reviewer, the system shall accept or reject candidate (FR-11).
R12. For QA reviewer, the system shall measure effort and usage (FR-12).
R13. For Operator, the system shall delete job data (FR-13).
R14. For Developer, the system shall inspect readable code diff (FR-14).
R15. For Operator, the system shall enforce repair budget (FR-15).
R16. For Operator, the system shall isolate untrusted content (NFR-01).
R17. For Operator, the system shall keep credentials private (NFR-02).
R18. For Operator, the system shall bound data retention (NFR-03).
R19. For Developer, the system shall support keyboard use (NFR-04).
R20. For QA reviewer, the system shall reproduce every audit (NFR-05).

## Sketch 3 Three biggest risks
1. R-01: Axe checks presence rather than intended meaning causes False confidence and rework; lost-work estimate 12 hours.
2. R-02: Contextual analysis, UI and documentation compete for time causes MVP or defense delayed; lost-work estimate 14 hours.
3. R-03: Version drift or provider unavailable causes PoC and later integration stall; lost-work estimate 16 hours.

## Sketch 4 Riskiest technical part
PatchCoordinator is the riskiest part because a structurally valid patch can be semantically wrong or introduce new errors. Experiment: remove a seeded button-name issue, reject a new image-alt violation, and preserve manual semantic review; pass only when all nine PoC tests pass.

## Sketch 5 System on one page
See diagrams/sketch-system.svg and the diagram page of Project_Sketch.pdf.

## Sketch 6 Available hours
Provisional planning ceiling: 13 hours/week per named member, 39 total, derived from PA2 specification 1.4. Actual availability is not confirmed. See G_Plan.md; this value must be confirmed before the real sprint commitment.
