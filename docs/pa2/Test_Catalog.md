# Test catalog

| Test | Acceptance procedure | Execution state |
| --- | --- | --- |
| T01 | Accept one UTF-8 HTML upload up to 1 MiB and return a job ID; reject larger or non-HTML input with a validation error. | Specified; not yet implemented |
| T02 | For a seeded page, return rule ID, impact, target and affected HTML for every detected node. | Executed PoC subcase: rule and affected HTML |
| T03 | Accept only schema-valid attribute patches on unique ID targets; reject executable attributes, unknown fields and missing targets. | Executed: schema/selector cases |
| T04 | Compare findings by rule and target, record resolved/new issues and reject candidates introducing any new scanned violation. | Executed: fix and regression fixtures |
| T05 | Download original HTML, candidate HTML and a JSON report with the same job ID; original bytes remain unchanged. | Executed: core export/original preservation |
| T06 | A structurally valid candidate remains pending semantic review until the reviewer records a decision; scanner success alone never sets semantic approval. | Executed: semantic-review invariant |
| T07 | Each displayed issue includes user impact, affected element, supporting context and a proposed code explanation. | Specified; not yet implemented |
| T08 | Accept public HTTP/S destinations only after address and redirect validation; blocked destination fixtures never receive a browser request. | Specified; not yet implemented |
| T09 | Run contextual review on a clean structural fixture and label model findings as suggestions with element/context references. | Specified; not yet implemented |
| T10 | Store axe-core and Lighthouse outputs separately with versions and explain overlapping rule coverage; do not average scores. | Specified; not yet implemented |
| T11 | Record reviewer decision and explanation; rejected candidates cannot replace the original export. | Specified; not yet implemented |
| T12 | Record automated elapsed time, reviewer active time and model token counts as separate fields; missing usage is null with a reason. | Specified; not yet implemented |
| T13 | Deleting a job removes its stored HTML and artifacts and makes its report endpoint return not found. | Specified; not yet implemented |
| T14 | Show added and removed attributes for each candidate without executing the candidate markup in the report page. | Specified; not yet implemented |
| T15 | Stop after two candidate attempts per job and report budget exhausted without discarding the original. | Specified; not yet implemented |
| T16 | Block outbound network in uploaded-fixture mode; tests show no subresource fetch reaches a listening endpoint and no host credentials enter page content. | Executed PoC subcase: outbound request blocked; wider isolation pending |
| T17 | Repository and browser-facing JSON contain no provider key; only the server-side adapter may read credentials from environment. | Specified; not yet implemented |
| T18 | A scheduled deletion test with an injected clock removes artifacts older than the configured 24-hour retention limit. | Specified; not yet implemented |
| T19 | The submit-review-download flow works using Tab, Shift+Tab and Enter, with visible focus and accessible control names. | Specified; not yet implemented |
| T20 | Every report records input digest, browser/scanner versions, viewport, rules, timestamp and adapter mode; missing required fields fail validation. | Specified; not yet implemented |

Planned tests are not fabricated test code or passing results. Run the implemented PoC suite for actual evidence. Broader security and functional tests require the full application.
