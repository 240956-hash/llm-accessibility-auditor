# D Architecture description

Views: diagrams/context.svg (C4 context), diagrams/container.svg (C4 container), diagrams/component.svg (C4 component), diagrams/sequence.svg (UML sequence), and diagrams/data-model.svg (UML class/data model). Editable DOT or SVG sources accompany rendered PNG files. Dashed elements are planned; the PoC boundary is marked separately.

Stakeholders and concerns: developers need understandable/exportable repairs; QA reviewers need semantic uncertainty and regressions visible; operators need bounded processing, secrets protection and retention; supervisors need evidence and traceability. The context view addresses boundaries, the container/component views address deployment and responsibilities, the sequence addresses acceptance, and the data model addresses provenance.

All diagrams use identical names: UserInterface, ApiService, BrowserWorker, RuleScanner, ModelAdapter, PatchCoordinator, AuditStore. The PoC implements RuleScanner and PatchCoordinator in src/PatchCoordinator.cjs and a captured-input ModelAdapter in src/ModelAdapter.cjs. BrowserWorker is the browser execution boundary used by PatchCoordinator, not a separately deployed service in the PoC. UserInterface and ApiService are planned application components; the local TaskBoard is course evidence, not the auditor UI. AuditStore in the PoC is evidence JSON written by src/demo.cjs, not a complete retention service.

External LLMService and Lighthouse are planned integrations. axe-core 4.10.3 is actually executed in Chrome; Lighthouse is not executed in this experiment. No diagram implies that pending containers are deployed.

Data constraints: Job has one original Artifact and zero or more candidate Artifacts; ScanRun belongs to a Job and stores Findings; PatchProposal belongs to a Job and targets an element; ReviewDecision belongs to a PatchProposal. Findings record rule and target; rule-based acceptance and semantic decisions remain separate. Delete cascades must remove page-content artifacts; metadata retention policy requires supervisor review.
