# ADR-02 Upload-first isolated browser worker

Status: proposed for design review. Defender: Zharylkassyn Aldiyar.

## Context
Supports FR-01,08; NFR-01,02; the project needs reproducible acceptance and an explainable boundary between PoC and full service.

## Options
1. Fetch arbitrary URLs in the API process.
2. Start with uploaded HTML in a separate browser context with outbound requests blocked; add controlled URL fetching later.

## Decision and justification
Choose the second option to reduce network exposure and isolate the MVP from URL validation complexity.

## Consequences
No public-site fetching in the PoC; future URL mode needs DNS, redirect and subresource enforcement.
