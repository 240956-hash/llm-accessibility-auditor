# SE-2402 PA2 Accessibility Auditor

Prepared for Omar Aktoty, Zharylkassyn Aldiyar and Tagishev Aldiyar. Supervisor: Talapiden Kulash. Current revision: 25 December 2026.

## What is implemented

A narrow, running patch-verification experiment: axe-core scans a local HTML fixture in a real browser; constrained captured patches are applied; a second scan identifies resolved and new findings; new violations are rejected; semantic approval always remains a separate human decision. Twelve meaningful automated tests passed on the recorded environment. This is not a deployed auditor or a live-model benchmark.

## Run the experiment

Prerequisites: Node.js 24 (the recorded run used v24.24.0) and Chrome, or Playwright's installed Chromium.

```sh
npm ci
npx playwright install chromium
npm test
npm run demo
```

On macOS, installed Google Chrome is used automatically when present. Else the installed Playwright Chromium is used. For another browser executable, set `BROWSER_EXECUTABLE` to its absolute path. On this Codex machine, the already-bundled Playwright runtime can be reused through `RUNTIME_NODE_MODULES`; the recorded run did not install packages into the managed runtime. No model key is required or used for these captured-proposal tests. Before adding real provider calls, configure credentials separately and retain a clearly marked adapter mode.

`npm run demo` writes `docs/pa2/evidence/demo-result.json`. It preserves original HTML and writes the actual candidate, original/remaining findings, resolution list and environment. `npm test` prints twelve cases; saved output is in `docs/pa2/evidence/test-output-current.txt`.

## Open the product backlog

Open `board.html` in a browser. It works without a server and contains every requirement card. Dragging is not required: select the card's status. Changes persist locally in that browser. The reset button restores the initial planned states.

Alternatively:

```sh
npm run board
```

Then visit `http://127.0.0.1:8765`. This is the course task board, not the proposed auditor UI. Opening the file directly also makes repository-relative documentation links usable.

## Submission artifacts

- `docs/pa2/PA2_Report_SE-2402.pdf`: main course-template IEEE report.
- `docs/pa2/PA2_Report_SE-2402.tex`: editable IEEE source; compile from `docs/pa2` with Tectonic or pdfLaTeX. Figures are in `diagrams/`.
- `docs/pa2/PA2_Design_Review_SE-2402.pptx`: editable nine-slide deck, with speaking notes.
- `docs/pa2/PA2_Design_Review_SE-2402.pdf`: nine-slide PDF.
- `docs/pa2/Project_Sketch.pdf`: six sketches, three text pages plus one diagram page.
- `docs/pa2/Architecture_Diagrams.pdf`: the five required architecture views.
- `docs/pa2/README.md`: index of all A-I components and design-review script.
- `docs/pa2/Declaration_Review_Record.pdf`: unsigned supplementary aid; obtain the official missing declaration.

## Planning assumptions and remaining human actions

The first-MVP scope is uploaded HTML; public URLs, contextual discovery and Lighthouse comparison are staged later. No unsupported accessibility-accuracy or productivity percentages are presented as product results.

The sprint dates, roles, workload estimates, 13 h/student/week ceiling and internal risk valuation are explicitly provisional. Confirm actual calendars and institutional dates. The national-requirements check with Talapiden Kulash is pending; no approval is invented. The provided five-page specification references an absent Section 10 declaration and an unavailable slide template. The deck is a neutral local layout, pending the course template.

The local Git repository and commit reflect actual preparation. No backdated seven-day history, signatures, individual work claims or LMS submission have been manufactured. See `docs/pa2/Submission_Checklist.md` before submitting.

## Dependencies and licenses

Playwright is pinned in `package.json`. Vendored axe-core 4.10.3 retains its upstream license in `vendor/LICENSE`; `vendor/provenance.json` identifies its official npm archive. The authored PoC code and generated documents are project materials. The experiment does not redistribute scanned third-party websites.


## Verify the live package before the defense

```sh
npm ci
npx playwright install chromium
npm run verify
```

The verifier checks required files, 20 requirements, 20 matching task-board cards, named executable components, all twelve browser/store tests and the actual demo. It writes docs/pa2/evidence/verification.json and test-output-current.txt. Open Artifact_Index.html to inspect source, board, documents and evidence directly. Open docs/pa2/Corrections.md for the review fixes and exact remaining formal gaps. Both report and slides now distinguish the PA2 design checkpoint from the S5 product MVP deadline.


## Public repository

https://github.com/240956-hash/llm-accessibility-auditor

The public repository was published after the local report was prepared. Statements in the PDF about the remote URL being pending describe its earlier preparation state; this README supplies the current link. Seven-day history, supervisor review and signed official forms remain separate requirements.
