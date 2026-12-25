# F Proof of concept

## Technical question
Can PatchCoordinator apply a constrained captured candidate in a real browser, verify a targeted accessibility improvement using axe-core, reject an introduced rule violation, and preserve semantic uncertainty?

## Pass condition
The seeded button-name issue disappears after adding aria-label; a candidate removing image alternative text is rejected for a new image-alt issue; unsupported schema/missing target is rejected; original HTML remains unchanged; a plausible but unhelpful alt value never gets semantic approval. All automated tests must pass.

## Method
Run node --test tests/*.test.cjs and node src/demo.cjs. The browser blocks all outbound requests and executes four axe rules: button-name, image-alt, label, link-name. The captured ModelAdapter returns a fixed proposal, not a live model response. No external API credential is required for this isolated experiment.

## Observed result
Twelve automated tests passed and zero failed on 25 December 2026. The raw output is evidence/test-output-current.txt. demo-result.json records the findings before and after the edit, the browser version, viewport and axe-core version. verification.json records the time and environment of the run. All three files are written by npm run verify.

| Test | Cases | What is checked |
| --- | --- | --- |
| T02 | 1 | A finding contains the affected HTML |
| T03 | 5 | Executable attribute, extra field, empty list, markup value and missing target are rejected |
| T04 | 2 | The button-name violation is resolved; a new image-alt violation is rejected |
| T05 | 2 | The original stays unchanged; the report is stored and readable |
| T06 | 1 | alt="image" does not receive semantic approval |
| T16 | 1 | A listening HTTP server receives no request from the page |

The pass condition is met. The tests cover only these cases, not the complete product requirements.

## Effect on design
The verifier is feasible for a narrow edit set. Keep the structural acceptance state distinct from semantic approval. The experiment cannot establish live-model quality, arbitrary-website safety, Lighthouse comparison, full preservation of interactions or production isolation. The next spike must add supervised model proposals and richer interaction assertions; do not expand auto-acceptance based on this fixture result.
