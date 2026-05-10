# Domain Library (`src/lib`)

This directory contains the core domain logic for the Mortgage Formulas pack.

## Current Modules

- `common`: Shared types and utilities.
- `mortgages`: Mortgage program configuration, amortization, and payment engines.
- `properties`: Property entity creation and derived metrics.
- `investors`: Investor entity and income normalization.
- `deals`: Deal synthesis (investor, property, and mortgage).
- `analysis`: Refinance, payment, risk, and fee helper calculations (moved from pack).

## Design Principles

- Pure deterministic functions.
- No SDK or IO side effects.
- Re-export via `src/lib/index.ts` for concise imports (`@lib/*`).

## Planned or Not Yet Implemented Modules

- `assets`: Contains logic for asset-related operations.
- `liabilities`: Contains logic for liability-related operations.
- `income`: Advanced normalization.
- `expenses`: Contains logic for expense-related operations.
- `taxes`: Contains logic for tax-related operations.
- `cashFlows`: Contains logic for cash flow-related operations.
- `reports`: Contains logic for report-related operations.
- `analytics`: Contains logic for analytics-related operations.
- `settings`: Contains logic for settings-related operations.
- `api`: Contains logic for API-related operations.
- `ui`: Contains logic for UI-related operations.
- `hooks` and `contexts`: Only if React adapter layer is added.

## Adding A Module

1. Create a folder under `src/lib/<module>`.
2. Export from its `index.ts`.
3. Re-export in `src/lib/index.ts`.
4. Consume from the pack layer via path alias.

## Moving Logic From Pack

All business and math helpers belong in the lib. Pack should only compose formulas, schemas, and formatting.

# Lib Layer Documentation

## Overview

The lib layer contains all pure, deterministic business logic for mortgage and real estate calculations. This layer is completely independent of the Coda SDK and has no side effects or I/O operations.

## Directory Structure

```
lib/
├── analysis/           # Financial analysis and calculations
│   ├── analysisHelpers.ts
│   └── index.ts
├── common/            # Shared utilities and types
│   ├── types.ts
│   ├── utils.ts
│   └── index.ts
├── config/            # Configuration and constants
│   ├── constants.ts
│   ├── error-messages.ts
│   ├── validation-rules.ts
│   └── index.ts
├── core/              # Core utilities and infrastructure
│   ├── cache.ts
│   ├── logger.ts
│   ├── result.ts
│   ├── validation-error.ts
│   ├── validators.ts
│   └── index.ts
├── deals/             # Deal orchestration
│   ├── createDeal.ts
│   ├── types.ts
│   └── index.ts
├── investors/         # Investor domain
│   ├── createInvestor.ts
│   ├── types.ts
│   └── index.ts
├── mortgages/         # Mortgage calculations
│   ├── calculations/
│   │   ├── amortizeLifePayments.ts
│   │   ├── amortizePeriodicPayments.ts
│   │   ├── calculatePeriodicPayment.ts
│   │   └── mortgagePayment.ts
│   ├── config/
│   │   └── mortgageProgramConfig.ts
│   ├── createMortgage.ts
│   ├── types.ts
│   └── index.ts
├── properties/        # Property domain
│   ├── createProperty.ts
│   ├── types.ts
│   └── index.ts
└── index.ts          # Main barrel export
```
