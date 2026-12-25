# ADR-01 Grounded proposals and independent verification

Status: proposed for design review. Defender: Tagishev Aldiyar.

## Context
Supports FR-03,04,06,15; the project needs reproducible acceptance and an explainable boundary between PoC and full service.

## Options
1. Let the model return a replacement page and accept its explanation.
2. Use schema-limited patches with independent re-scan and semantic-review status.

## Decision and justification
Choose the second option: it makes rejection and original preservation testable. The PoC demonstrates both a resolved rule and rejection of a new rule.

## Consequences
More browser work and a smaller supported edit set; cannot prove semantic correctness.
