# H Requirement traceability

| Requirement | Backlog | Architecture component | Test | Evidence state |
| --- | --- | --- | --- | --- |
| FR-01 | BL-01 | ApiService | T01 | Specified; not yet implemented |
| FR-02 | BL-02 | RuleScanner | T02 | Executed PoC subcase: rule and affected HTML |
| FR-03 | BL-03 | PatchCoordinator | T03 | Executed: schema/selector cases |
| FR-04 | BL-04 | PatchCoordinator | T04 | Executed: fix and regression fixtures |
| FR-05 | BL-05 | AuditStore | T05 | Executed: core export/original preservation |
| FR-06 | BL-06 | PatchCoordinator | T06 | Executed: semantic-review invariant |
| FR-07 | BL-07 | UserInterface | T07 | Specified; not yet implemented |
| FR-08 | BL-08 | ApiService | T08 | Specified; not yet implemented |
| FR-09 | BL-09 | ModelAdapter | T09 | Specified; not yet implemented |
| FR-10 | BL-10 | RuleScanner | T10 | Specified; not yet implemented |
| FR-11 | BL-11 | UserInterface | T11 | Specified; not yet implemented |
| FR-12 | BL-12 | AuditStore | T12 | Specified; not yet implemented |
| FR-13 | BL-13 | AuditStore | T13 | Specified; not yet implemented |
| FR-14 | BL-14 | UserInterface | T14 | Specified; not yet implemented |
| FR-15 | BL-15 | PatchCoordinator | T15 | Specified; not yet implemented |
| NFR-01 | BL-16 | BrowserWorker | T16 | Executed PoC subcase: outbound request blocked; wider isolation pending |
| NFR-02 | BL-17 | ApiService | T17 | Specified; not yet implemented |
| NFR-03 | BL-18 | AuditStore | T18 | Specified; not yet implemented |
| NFR-04 | BL-19 | UserInterface | T19 | Specified; not yet implemented |
| NFR-05 | BL-20 | AuditStore | T20 | Specified; not yet implemented |

ApiService serves FR-01/08 and NFR-02; UserInterface serves FR-07/11/14 and NFR-04; BrowserWorker serves NFR-01; ModelAdapter serves FR-09; RuleScanner serves FR-02/10; PatchCoordinator serves FR-03/04/06/15; AuditStore serves FR-05/12/13 and NFR-03/05. No product component has an unexplained requirement mapping. External services are dependencies rather than components with their own product acceptance promises.
