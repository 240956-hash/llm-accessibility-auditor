# C Risk register

The initial three risks are R-01, R-02 and R-03; the complete register contains eight risks ranked by expected loss. Probability is a subjective planning estimate. Impact is lost person-hours. Valuation rate is an internal scenario assumption of 2,000 KZT per person-hour, selected for sensitivity analysis on 21 December 2026; it is not a market wage, vendor price or approved budget. No paid API cost has been incurred in the PoC. Change the assumed rate and recompute before treating exposure as money at risk.

| Risk | Event and cause | Consequence | P | Impact h | Owner | Expected KZT calculation | Trigger and response |
| --- | --- | --- | --- | --- | --- | --- | --- |
| R-01 | Semantically wrong patch passes structural scan; Axe checks presence rather than intended meaning | False confidence and rework | 0.6 | 12 | Tagishev Aldiyar | 0.6 x 12 x 2,000 = 14,400 | Any reviewer-disputed meaning or new violation -> Block semantic auto-approval; maintain negative fixtures; cap attempts |
| R-02 | Scope exceeds weekly capacity; Contextual analysis, UI and documentation compete for time | MVP or defense delayed | 0.5 | 14 | Omar Aktoty | 0.5 x 14 x 2,000 = 14,000 | Sprint work exceeds confirmed available hours -> Defer Should/Could items; preserve upload verification core; re-estimate weekly |
| R-03 | Browser and model integration fails; Version drift or provider unavailable | PoC and later integration stall | 0.4 | 16 | Zharylkassyn Aldiyar | 0.4 x 16 x 2,000 = 12,800 | Setup fails on a second machine or adapter cannot run -> Pin dependencies; vendor licensed axe; use explicit captured adapter for verifier tests; schedule integration spike |
| R-04 | Private content reaches model; Unfiltered input excerpts | Privacy incident and redesign | 0.3 | 14 | Zharylkassyn Aldiyar | 0.3 x 14 x 2,000 = 8,400 | Personal data detected in a fixture or request -> Redact before adapter; obtain page permission; restrict MVP to local fixtures |
| R-05 | Benchmark states change; Live resources vary | Non-repeatable findings | 0.4 | 8 | Tagishev Aldiyar | 0.4 x 8 x 2,000 = 6,400 | Same input produces different DOM states -> Use versioned fixtures; record viewport and scanner version |
| R-07 | API or review cost grows; Unbounded retries or large prompts | Budget overrun | 0.3 | 10 | Zharylkassyn Aldiyar | 0.3 x 10 x 2,000 = 6,000 | Two repair attempts exhausted or usage absent -> Enforce attempt/context limits; show usage separately from labour |
| R-08 | Missing approval or submission materials; Repository URL, course dates, signatures or template unconfirmed | Incomplete submission | 0.5 | 6 | Omar Aktoty | 0.5 x 6 x 2,000 = 6,000 | Unresolved checkpoint before submission -> Use release checklist; request official dates/template/declaration and supervisor review |
| R-06 | Scanner overlap misread as independence; Lighthouse uses axe-derived checks | Overstated confidence | 0.5 | 4 | Omar Aktoty | 0.5 x 4 x 2,000 = 4,000 | Report combines scores as independent evidence -> Keep separate outputs and explain overlap |

Total expected scenario exposure: 72,000 KZT; these events are not assumed mutually exclusive. Do not interpret this sum as a cash budget.

## Response plans for the three highest exposures
### R-01 Semantically wrong patch passes structural scan
Owner proposed: Tagishev Aldiyar. Trigger: Any reviewer-disputed meaning or new violation. Action: Block semantic auto-approval; maintain negative fixtures; cap attempts. Fallback: keep upload-only verification and disclose unverified semantics. Recovery allocation: 12 person-hours. Escalate to the team and supervisor if the fallback changes the MVP.

### R-02 Scope exceeds weekly capacity
Owner proposed: Omar Aktoty. Trigger: Sprint work exceeds confirmed available hours. Action: Defer Should/Could items; preserve upload verification core; re-estimate weekly. Fallback: keep upload-only verification and disclose unverified semantics. Recovery allocation: 14 person-hours. Escalate to the team and supervisor if the fallback changes the MVP.

### R-03 Browser and model integration fails
Owner proposed: Zharylkassyn Aldiyar. Trigger: Setup fails on a second machine or adapter cannot run. Action: Pin dependencies; vendor licensed axe; use explicit captured adapter for verifier tests; schedule integration spike. Fallback: keep upload-only verification and disclose unverified semantics. Recovery allocation: 16 person-hours. Escalate to the team and supervisor if the fallback changes the MVP.
