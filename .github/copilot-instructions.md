<!-- AI Assistant Project Guidance: Coda MLO Pack -->

# .github/copilot-instructions.md

Concise, project-specific rules so an AI agent can contribute productively within minutes. Keep answers ACTIONABLE and aligned with these patterns.

## 1. Big Picture
Domain-first architecture. `src/lib` holds pure, deterministic mortgage / real estate finance logic (no Coda SDK, no IO). `src/pack` is a thin adapter that surfaces lib capabilities as Coda formulas, schemas, formats. Large file `src/pack/pack.ts` presently aggregates all formula registrations (candidate for future modular split). Path aliases (`@lib/*`, `@pack/*`) enforce layer intent.

## 2. Core Modules (Lib Layer)
- mortgages: program config + amortization + payment engines (`calculations/*`, strategy-like progression logic). Entry: `createMortgage` (wraps `calculateMortgagePayment`).
- properties: `createProperty` derives address, monthlyTax/Insurance, pricePerSqft.
- investors: `createInvestor` normalizes monthly pre/post tax income.
- deals: `createDeal` composes investor + property + mortgage, computing down payment & post-deal financial metrics.
- analysis: `analysisHelpers.ts` (credit, reserves, benefit / break-even, investment return calculators) migrated from pack layer.
- common: shared `types.ts`, `utils.ts` (`formatAddress`).

Factories follow naming `create<Entity>` returning enriched, derived objects that extend `<Entity>Input` plus computed fields (see `investors/types.ts`, `properties/types.ts`, `mortgages/types.ts`). Always prefer adding derived fields in these factories instead of ad‑hoc calculations in the pack layer.

## 3. Pack Layer Responsibilities
- Only compose: formulas, schemas (`schemas.ts`), formatting helpers (`helpers.ts` strategy pattern: Currency, Percentage, Standard), and domain orchestration.
- Do NOT implement heavy financial math here; import from `@lib/*`.
- When adding a new formula: keep execute blocks minimal; delegate to lib factory / helper; format using provided formatter strategies.

## 4. Conventions & Patterns
- Re-export pattern: each domain folder has `index.ts`; `src/lib/index.ts` aggregates; pack consumes via `@lib/...`.
- Typing: Never introduce `any`; extend existing interfaces or create new ones colocated with the domain. Add to module `types.ts` then re-export.
- Amortization: Use `amortizeLifePayments` → internally may branch for adjustable rate logic (rate progression computation). Reuse rather than reimplement payment loops.
- Configuration: Future mortgage program settings belong in `mortgageProgramConfig.ts` (currently placeholder) and referenced centrally (single source of truth for program properties).
- Formatting: Use `NumberFormatContext` + strategies (avoid manual toFixed scattered in formulas).
- Derived numeric fields: compute once in factory (e.g., `monthlyTax`, `pricePerSqft`, `monthlyPostTaxIncome`) then rely on them.

## 5. Workflow Commands (pnpm)
- Install: `pnpm install`
- Build (lib then pack via project references): `pnpm build` (runs `tsc -b` for both)
- Watch: `pnpm watch`
- Lint: `pnpm lint` (ESLint + @typescript-eslint; unused vars rule ignores leading underscore)
- Format: `pnpm format`
- Test: `pnpm test` (Mocha + ts-node; place specs under `src/tests/**`)
- Pack upload/release: `pnpm upload` / `pnpm release` (requires local Coda CLI + uncommitted API key). NEVER commit real keys—`.coda.json` should be gitignored (current committed keys must be rotated).

## 6. Adding / Modifying Logic
1. Implement pure function or factory inside appropriate `src/lib/<domain>` folder.
2. Export in that folder's `index.ts`, re-export in `src/lib/index.ts` if cross-domain usage expected.
3. Consume from pack formulas via `import { X } from '@lib/...';`.
4. If output surfaces in Coda, define / extend a schema in `schemas.ts` (keep properties explicit; avoid generic object).
5. Add or adapt tests (financial / amortization math must have at least a happy path + boundary case).

## 7. Typical Implementation Flow Example
Goal: New formula to compute savings growth.
- In lib (already exists: `calculateSavingsGrowth` in `analysisHelpers.ts`); if new, would add there.
- In pack: Add formula referencing lib function, map inputs directly, format numeric outputs with `standardNumberFormatter` or `currencyFormatter` as appropriate.

## 8. Code Quality Guardrails
- Keep lib functions pure (no logging; `console` produces warnings per ESLint). Return new objects—no mutation of caller inputs.
- Respect existing naming: financial metrics are camelCase (e.g., `monthlyPostTaxIncome`).
- Centralize new rate / program constants—avoid magic numbers inside amortization loops.

## 9. When Unsure
Search in `src/lib/mortgages/calculations` or existing `create*` factories before writing new math. Prefer extending config or adding a helper in `analysis` over inline logic inside the pack layer.

## 10. Anti-Patterns (Avoid)
- Adding heavy calculations or business branching in `pack.ts`.
- Recomputing derived fields outside factories.
- Introducing new env / IO in lib layer.
- Wide untyped objects passed between layers; always shape via interfaces.

---
Provide feedback if a convention is unclear, missing, or has drifted so this file stays authoritative.
