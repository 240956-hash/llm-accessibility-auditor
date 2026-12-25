# C Risk register

The initial three risks are R-01, R-02 and R-03; the complete register contains eight risks ranked by expected loss. Probability is a subjective planning estimate. Impact is lost person-hours. No paid API cost has been incurred in the PoC.

## Valuation rate and its source
Rate used: **2,000 KZT per person-hour**.

| Input | Value | Source |
| --- | --- | --- |
| Median monthly wage, Kazakhstan, Q3 2026 (estimate) | 332,259 KZT | Bureau of National Statistics, published 9 December 2026: https://stat.gov.kz/ru/industries/labor-and-income/stat-wags/publications/522881/ |
| Normal working time | 40 h/week | Labour Code of the Republic of Kazakhstan, 23 November 2015 No. 414-V, Article 68 |

Calculation: 40 h x 52 weeks / 12 months = 173.3 h per month; 332,259 / 173.3 = 1,917 KZT/h, rounded up to 2,000 KZT/h. The median is used because the team members are students, not salaried specialists. It values lost team time; it is not a payment or an approved budget.

Sensitivity: the average wage in information and communication, 844,985 KZT per month in the same publication, gives 844,985 / 173.3 = 4,876 KZT/h. Total exposure would then be 36 expected hours x 4,876 = 175,536 KZT instead of 72,000 KZT. The rate multiplies every risk equally, so the ranking does not change.

## Register

| Risk | Event and cause | Consequence | P | Impact h | Owner | Expected KZT calculation | Trigger and response |
| --- | --- | --- | --- | --- | --- | --- | --- |
| R-01 | Semantically wrong patch passes structural scan; Axe checks presence rather than intended meaning | False confidence and rework | 0.6 | 12 | Tagishev Aldiyar | 0.6 x 12 x 2,000 = 14,400 | Any reviewer-disputed meaning or new violation -> Block semantic auto-approval; maintain negative fixtures; cap attempts |
| R-02 | Scope exceeds weekly capacity; Contextual analysis, UI and documentation compete for time | MVP or defense delayed | 0.5 | 14 | Omar Aktoty | 0.5 x 14 x 2,000 = 14,000 | Sprint work exceeds confirmed available hours -> Defer Should/Could items; preserve upload verification core; re-estimate weekly |
| R-03 | Browser and model integration fails; Version drift or provider unavailable | PoC and later integration stall | 0.4 | 16 | Zharylkassyn Aldiyar | 0.4 x 16 x 2,000 = 12,800 | Setup fails on a second machine or adapter cannot run -> Pin dependencies; vendor licensed axe; use explicit captured adapter for verifier tests; schedule integration spike |
| R-04 | Private content reaches model; Unfiltered input excerpts | Privacy incident and redesign | 0.3 | 14 | Zharylkassyn Aldiyar | 0.3 x 14 x 2,000 = 8,400 | Personal data detected in a fixture or request -> Redact before adapter; obtain page permission; restrict MVP to local fixtures |
| R-05 | Benchmark states change; Live resources vary | Non-repeatable findings | 0.4 | 8 | Tagishev Aldiyar | 0.4 x 8 x 2,000 = 6,400 | Same input produces different DOM states -> Use versioned fixtures; record viewport and scanner version |
| R-07 | API or review cost grows; Unbounded retries or large prompts | Budget overrun | 0.3 | 10 | Zharylkassyn Aldiyar | 0.3 x 10 x 2,000 = 6,000 | Two repair attempts exhausted or usage absent -> Enforce attempt/context limits; show usage separately from labour |
| R-08 | Missing approval or submission materials; Course dates, signatures or template unconfirmed | Incomplete submission | 0.5 | 6 | Omar Aktoty | 0.5 x 6 x 2,000 = 6,000 | Unresolved checkpoint before submission -> Use release checklist; request official dates/template/declaration and supervisor review |
| R-06 | Scanner overlap misread as independence; Lighthouse uses axe-derived checks | Overstated confidence | 0.5 | 4 | Omar Aktoty | 0.5 x 4 x 2,000 = 4,000 | Report combines scores as independent evidence -> Keep separate outputs and explain overlap |

Total expected scenario exposure: 36 expected hours x 2,000 = 72,000 KZT; these events are not assumed mutually exclusive. Do not interpret this sum as a cash budget.

## Response plans for the three highest exposures
### R-01 Semantically wrong patch passes structural scan
Owner proposed: Tagishev Aldiyar. Trigger: Any reviewer-disputed meaning or new violation. Action: Block semantic auto-approval; maintain negative fixtures; cap attempts. Fallback: export the original HTML as the default and mark the candidate as an unreviewed suggestion. Recovery allocation: 12 person-hours. Escalate to the team and supervisor if the fallback changes the MVP.

### R-02 Scope exceeds weekly capacity
Owner proposed: Omar Aktoty. Trigger: Sprint work exceeds confirmed available hours. Action: Defer Should/Could items; preserve upload verification core; re-estimate weekly. Fallback: drop Should items in the order BL-10, BL-09, BL-08 and use S6-S7 to finish the remaining Must items. Recovery allocation: 14 person-hours. Escalate to the team and supervisor if the fallback changes the MVP.

### R-03 Browser and model integration fails
Owner proposed: Zharylkassyn Aldiyar. Trigger: Setup fails on a second machine or adapter cannot run. Action: Pin dependencies; vendor licensed axe; use explicit captured adapter for verifier tests; schedule integration spike. Fallback: present the recorded evidence and run the demo with the captured ModelAdapter on the machine where npm run verify last passed. Recovery allocation: 16 person-hours. Escalate to the team and supervisor if the fallback changes the MVP.
