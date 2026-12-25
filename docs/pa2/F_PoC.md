# F Proof of concept

## Technical question
Can PatchCoordinator apply a constrained captured candidate in a real browser, verify a targeted accessibility improvement using axe-core, reject an introduced rule violation, and preserve semantic uncertainty?

## Pass condition
The seeded button-name issue disappears after adding aria-label; a candidate removing image alternative text is rejected for a new image-alt issue; unsupported schema/missing target is rejected; original HTML remains unchanged; a plausible but unhelpful alt value never gets semantic approval. All automated tests must pass.

## Method
Run node --test tests/*.test.cjs and node src/demo.cjs. The browser blocks all outbound requests and executes four axe rules: button-name, image-alt, label, link-name. The captured ModelAdapter returns a fixed proposal, not a live model response. No external API credential is required for this isolated experiment.

## Observed result
Nine automated tests passed, zero failed, on 21 December 2026. Raw output is evidence/test-output.txt; demo-result.json records real before/after findings, browser version, viewport and axe version. Test IDs T03-T06 cover only the stated PoC subcases. This does not mean all corresponding end-to-end product requirements pass.

## Effect on design
The verifier is feasible for a narrow edit set. Keep the structural acceptance state distinct from semantic approval. The experiment cannot establish live-model quality, arbitrary-website safety, Lighthouse comparison, full preservation of interactions or production isolation. The next spike must add supervised model proposals and richer interaction assertions; do not expand auto-acceptance based on this fixture result.


Revision 25 December 2026: the same nine-case browser verification suite was re-executed and passed. Current raw output: evidence/test-output-2026-12-25.txt. Main report and nine-slide deck were completed on this revision date.
