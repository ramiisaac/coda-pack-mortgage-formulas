# TASKS.md – Seed Implementation Roadmap

This file operationalizes the high-level audit & refactor plan into incremental, automatable tasks. Keep it short, living, and execution‑oriented. Prefer small PRs that close one leaf task at a time.

See [REFACTOR.md](REFACTOR.md) for reference to the refactor plan.

## Guiding Principles

- Preserve working behavior while adding safety (validation + errors) first.
- Avoid premature abstraction: service layer AFTER domain correctness (Phase 3).
- No new business math inside `src/pack`; always push into `src/lib`.
- Eliminate magic numbers by centralizing in config constants.
- Add tests when introducing validation / refactors (contrary to audit note about removing tests—quality requires them). If tests directory reinstated: `src/tests/**`.

## Phase 1 – Foundation (High Priority)

Goal: Introduce safety net (config + validation + error channel) without altering external API shapes.

| ID | Task | Deliverable / Acceptance | Dependencies |
|----|------|--------------------------|--------------|
| P1.1 | Config module scaffold | `src/lib/config/{index.ts,constants.ts,error-messages.ts,validation-rules.ts}` exporting immutable objects | none |
| P1.2 | Mortgage program config fill | Populate `mortgageProgramConfig.ts` with structured definitions (move hardcoded program settings) | P1.1 |
| P1.3 | Result type utility | `src/lib/core/result.ts` with `Ok/Err` helpers + type guards | none |
| P1.4 | Validation error class | `validation-error.ts` referencing `error-messages` | P1.3 |
| P1.5 | Basic validators | `validators.ts` (number >0, enum membership, percentage range) used by create factories | P1.4 |
| P1.6 | Integrate validation in factories | Update `createProperty`, `createInvestor`, `createMortgage`, `createDeal` to validate inputs & throw/return `Err` (decide strategy) | P1.5 |
| P1.7 | Replace magic numbers (deal calc) | Extract constants from `createDeal.ts` (e.g., income discount factors, multipliers) into config | P1.2 |
| P1.8 | Add minimal tests | Add tests for validators + one mortgage amortization edge + deal creation failure path | P1.6 |
| P1.9 | Document patterns | Section in `README.md` or new `ARCHITECTURE.md` covering Result + validation flow | P1.3–P1.8 |

## Phase 2 – Core Refactoring

Goal: Complete incomplete logic + simplify complexity while keeping API stable.

| ID | Task | Deliverable / Acceptance | Dependencies |
|----|------|--------------------------|--------------|
| P2.1 | Finish `analysisHelpers` stubs | All placeholder bodies implemented or removed; tests for each public fn | P1.8 |
| P2.2 | Decompose `amortizeLifePayments` | Split rate progression + amortization loops into smaller pure fns (`buildRateAdjustments`, `expandAdjustmentSchedule`) | P1.8 |
| P2.3 | Clarify `createDeal` financial flow | Introduce helper pure fns: `computeLoanAndDownPayment`, `computePostDealCash` | P2.2 |
| P2.4 | Formalize types vs schemas | Align `schemas.ts` with lib types; add mapping layer if necessary | P1.9 |
| P2.5 | Implement missing pack formatting formulas | Add formulas referencing existing strategies (currency, percentage) | P1.9 |
| P2.6 | Add negative path tests | Ensure graceful failure (invalid inputs) for each factory | P2.5 |

## Phase 3 – Architecture Enhancement (After Stability)

Backlog until Phase 1–2 merged & stable.

- Service layer modules (thin orchestrators) in `src/services/` referencing lib factories + validators.
- Registry pattern for formulas / column formats to reduce `pack.ts` size.
- Caching (memoizing amortization for identical (loanAmount, rate, program)).
- Optional repository abstraction if/when persistence introduced.

## Phase 4 – Quality & Docs

- Expand `ARCHITECTURE.md` (decision records: validation approach, result vs exceptions, config layout).
- JSDoc coverage: all exported lib functions have summary + param/return tags.
- Performance profiling notes (amortization hotspots) + potential optimization ideas.

## Open Questions (Flag for Maintainer Input)

1. Result vs throwing exceptions: prefer `Result` return for factories? (Current code throws nothing; adopting one pattern early avoids churn.)
2. Testing direction: Reinstate a `tests` directory (recommended) vs audit suggestion of removing tests.
3. API key hygiene: rotate committed `.coda.json` keys—should automation strip them or add pre-commit hook?
4. Should `mortgageProgramConfig` support future dynamic programs (user-defined) or remain static enum mapping first?

## Execution Checklist (Agent-Friendly)

- [ ] Create config + core scaffolds (P1.1, P1.3)
- [ ] Populate mortgage program config & constants (P1.2, P1.7)
- [ ] Implement validators + integrate into factories (P1.5–P1.6)
- [ ] Add baseline tests (P1.8)
- [ ] Document validation + result design (P1.9)
- [ ] Refactor analysis + amortization (P2.1–P2.2)
- [ ] Decompose deal creation (P2.3)
- [ ] Align schemas (P2.4)
- [ ] Formatting formulas (P2.5)
- [ ] Failure path tests (P2.6)

## Guardrails

- Keep diffs small (<300 lines) per PR where possible.
- Do not mix structural moves with logic changes.
- Ensure TypeScript build passes after each incremental change (`pnpm build`).
- Add/adjust tests alongside each refactor that changes behavior.
- Maintain existing public field names to avoid breaking downstream docs.

---
Update this file as tasks are completed or re-scoped. Keep historical rationale in commit messages, not by bloating this document.
