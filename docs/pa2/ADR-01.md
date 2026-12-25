# ADR-01 Grounded proposals and independent verification

Status: proposed for design review. Defender: Tagishev Aldiyar. Revised 25 December 2026.

## Context
A language model can return a fix that looks correct but breaks the page or carries the wrong meaning. FR-03 requires unsupported edits to be rejected, FR-04 requires a re-scan that rejects any new violation, FR-06 forbids semantic approval from a clean scan, and FR-15 limits repair attempts. Related risk: R-01.

## Options
1. Full-page replacement: the model returns a complete new HTML page, which is re-scanned before use.
2. Constrained patches: the model returns a list of attribute edits; PatchCoordinator validates them, applies them in the browser and re-scans the page.

| Requirement | Option 1 | Option 2 |
| --- | --- | --- |
| FR-03 reject unsupported edits | Hard: any part of the page may have changed, so the whole page must be compared | Direct: each edit is checked against a fixed schema before it is applied |
| FR-04 detect new violations | Possible, but element targets may change between scans | Possible; unedited elements keep their targets |
| FR-06 semantic review | The reviewer reads a whole page | The reviewer reads a short list of edits |
| Range of repairs | Any structural repair | Only aria-label and alt in the PoC |

## Decision and justification
Option 2 is selected. FR-03 can be tested as a pass or fail condition only when an edit has a fixed form, and FR-04 needs stable targets to separate resolved findings from new ones. The PoC confirms both: T03 rejects executable attributes, extra fields, markup and missing targets, and T04 rejects a patch that introduces an image-alt violation.

## Consequences
- Limitation: repairs that need new elements or a different structure cannot be proposed.
- Limitation: a clean re-scan does not prove correct meaning, so a person must review every candidate (FR-06).
- Cost: every candidate needs a second browser scan.
- Benefit: the original HTML is never modified (FR-05).
