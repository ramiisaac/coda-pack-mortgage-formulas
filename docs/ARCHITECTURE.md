# Architecture Overview

This project implements a domain-first mortgage / real estate investment model surfaced through a Coda Pack.

## Layering

1. `src/lib` (Pure Domain Logic)
   - Deterministic, side-effect free financial calculations and factory functions.
   - Subdomains: mortgages, properties, investors, deals, analysis, common, config, core utilities.
2. `src/pack` (Adapter Layer)
   - Minimal glue translating domain capabilities into Coda Formulas & Schemas.
   - Organised into modular formula registration files (`formulas/*`).
3. `src/services` (Light Orchestration)
   - Thin wrappers (currently optional) around factories; excluded from pack compile to keep pack bundle lean.

## Key Domain Factories

Factory pattern creates enriched objects with derived fields computed once:

- `createProperty(input: PropertyInput): Property`
- `createInvestor(input: InvestorInput): Investor`
- `createMortgage(input: MortgageInput): Mortgage`
- `createDeal(input: DealInput): Deal`

Each factory performs validation (throws `ValidationError`) and derives monthly or aggregate metrics preventing recomputation later.

## Mortgage Calculations

Mortgage payment logic lives under `mortgages/calculations` employing a staged approach:

1. `calculatePeriodicPayment` - Core amortization math for a fixed rate segment.
2. `amortizePeriodicPayments` - Period level interest/principal breakdown.
3. `amortizeLifePayments` - Full life schedule (placeholder for future adjustable rate branching).
4. `mortgagePayment` - Aggregates outputs and exposes a simplified surface consumed by `createMortgage`.

## Config & Constants

Centralized under `src/lib/config`:

- `mortgageProgramConfig.ts` enumerates supported mortgage program archetypes.
- `constants.ts` holds shared numeric factors (e.g., discounted income numerator/denominator) and validation limits.
- Future program additions extend the config file only (single source of truth).

## Validation Approach

Lightweight runtime validation uses small helpers in `core/validators.ts` throwing a typed `ValidationError`. This minimizes noise while ensuring early failure with user-visible messaging in the Pack layer (wrapped to throw `UserVisibleError`).

## Formatting Strategy

Number formatting is implemented via a Strategy context (`NumberFormatContext` with injected formatter) allowing consistent currency / percentage formatting inside formulas without scattering `toFixed` logic.

## Coda Pack Structure

- `pack/pack.ts` constructs the Pack builder and invokes modular registration helpers (`registerFormattingFormulas`, `registerCreationFormulas`).
- `schemas.ts` exposes explicit schemas for Property, Investor, Mortgage, Deal (minimal principle - only surfaced fields defined).
- Additional formula groups should follow the pattern: create `src/pack/formulas/<group>.ts` exporting a `register<Group>Formulas(pack)` function, then call it from `pack.ts`.

## Services Layer

`src/services` allows future expansion for caching, persistence, batching, or cross-aggregate orchestration. These files are purposely not imported by pack modules (except earlier transitional code replaced) keeping separation clear. Factories remain the canonical domain entry.

## Error Handling Contract

- Domain layer: throws `ValidationError`.
- Pack layer: catches and rethrows as `UserVisibleError` for friendly surfaced messages.

## Docs Generation

TypeDoc is configured (`typedoc.json`) to generate API reference into `docs/api` via `pnpm docs`, focusing on lib + pack entry points.

## Future Extensions

| Area | Opportunity |
|------|-------------|
| Adjustable Rates | Extend `amortizeLifePayments` to branch over rate reset schedule. |
| Caching | Memoize expensive long schedules using `core/cache`. |
| Persistence | Replace in-memory repositories with external storage adapter if needed. |
| Additional Metrics | Add ROI / IRR helpers in `analysis`. |
| Pack Tables | Introduce sync tables for amortization schedules. |

## Design Principles

- Single computation, multiple consumption (derive once in factories).
- Clear separation of concerns (no heavy math in pack layer).
- Explicit schemas - avoid leaking raw internal objects.
- Configuration centralization (program & numeric constants single source of truth).
- Minimal surface; grow organically with cohesive modules.
