# ADR-02 Upload-first isolated browser worker

Status: proposed for design review. Defender: Zharylkassyn Aldiyar. Revised 25 December 2026.

## Context
The system renders HTML that it does not control. NFR-01 requires outbound network access to be blocked for uploaded HTML, and NFR-02 requires provider credentials to stay on the server side. FR-01 (upload, Must) and FR-08 (public URL, Should) are two ways to submit a page. Related risk: R-03.

## Options
1. URL-first: ApiService fetches any public address and renders it in the same process.
2. Upload-first: the MVP accepts HTML uploads only and renders them in BrowserWorker, a separate browser context that aborts every request. URL mode follows as FR-08.

| Requirement | Option 1 | Option 2 |
| --- | --- | --- |
| FR-01 upload | Supported later | Supported first |
| FR-08 public URL | Available from the start | Deferred to sprint S6 |
| NFR-01 no outbound access | Cannot hold: the page must load its own resources | Holds: all requests are aborted |
| NFR-02 credentials | Untrusted content shares a process with ApiService, which holds the key | The browser context has no access to the key |

## Decision and justification
Option 2 is selected. NFR-01 is a Must requirement and FR-08 is a Should requirement, so the design that satisfies NFR-01 comes first. In option 1 a submitted address could point to an internal service, and address, redirect and subresource checks would be needed before the first release. The PoC confirms the isolation for its fixture: in T16 a listening HTTP server receives zero requests.

## Consequences
- Limitation: the MVP cannot audit a live site; the user must save and upload its HTML.
- Limitation: styles, scripts and images from other addresses do not load, so rules that depend on them (for example contrast) are not reliable.
- Cost: FR-08 later needs address, redirect and subresource validation (BL-08, 10 h).
- Benefit: the same upload always gives the same page state, which supports NFR-05.
