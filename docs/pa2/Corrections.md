# Response to PA2 review

## Changes made
1. Live artifacts: actual A-I source, code, two test suites, README, task board and an HTML index are packaged. npm run verify executes file, traceability, board and runtime checks and emits a machine-readable evidence record.
2. Report scope: the PA2 submission version contains I (including I.B), II, III, IV, VIII, IX, References and required statements. Product implementation/testing/results are summarized under IV's PoC boundary. Extra numbered V, VI, VII and X chapters are removed while original course section numbers are retained.
3. MVP horizon: all Must items remain one 76-hour MVP due at the S5 product gate (proposed 24 January 2027), within 156 provisional hours. S1 is a distinct PA2 design/PoC checkpoint. No claim is made that a partial PoC completes the MVP.
4. Table IV: sprint, dates, goal/items, estimated hours and capacity are separate columns. All hour values are plain numbers; the S7 row has a single consistent item list.
5. Component names: BrowserWorker, RuleScanner, PatchCoordinator, ModelAdapter and AuditStore now have identically named source modules and classes. Diagrams and documentation use those exact spellings.
6. Typography: blue/teal authored text is black; long dashes are replaced with ASCII hyphens in the revised human-facing material. The presentation uses visual diagrams, comparisons, a capacity exhibit and actual PoC before/after cases.

## Second revision, 25 December 2026
1. Requirements: every sentence now names what the system does; states match the traceability table.
2. Risks: the hourly rate has a source and a calculation; each of the three response plans has its own fallback.
3. Plan: load per member is shown and stays within 13 h per sprint.
4. ADRs: options are compared by requirement; limitations are listed.
5. Diagrams: the sequence diagram includes BrowserWorker and all return steps; Lighthouse appears in the context, container and component views.
6. Standards: concerns are listed per view; national documents are prepared for the supervisor check.
7. Repository link and shared task board added to the report and slides.

Open items are in Submission_Checklist.md.
