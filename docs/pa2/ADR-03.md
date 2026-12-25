# ADR-03 Single service with portable audit artifacts

Status: proposed for design review. Defender: Omar Aktoty.

## Context
Supports FR-05,11,12,13; NFR-03,05; the project needs reproducible acceptance and an explainable boundary between PoC and full service.

## Options
1. Use distributed microservices, remote queue and managed database now.
2. Use a modular API and local audit-artifact store first, with stable IDs and JSON reports.

## Decision and justification
Choose the second option to keep deployment and reproducibility within student capacity; preserve module boundaries for later database migration.

## Consequences
Limited concurrency and local storage; deletion and multi-user access controls need implementation.
