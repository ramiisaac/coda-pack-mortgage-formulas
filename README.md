<!-- Coda Pack for Mortgage Loan Originators -->

# Coda MLO Pack

Advanced mortgage + real estate analysis Pack for loan originators and investors.

## Key Capabilities (Implemented)

- Mortgage program engine (fixed, ARM, interest-only variants)
- Amortization timelines & payment scenario comparisons
- Refinance analysis (rate/term, cash-out, break-even, benefit scoring)
- Risk & qualification scoring (DTI, LTV, reserves, credit)
- HELOC + ARM scenario modeling
- Property value projections with volatility
- Closing cost + fee decomposition
- Advanced payment strategy evaluation (biweekly, extra, lump sum)

## Architecture

Layered to keep Pack code thin:

````markdown
lib (pure domain logic)
├─ common (types, utils)
├─ mortgages (config + amortization)
├─ properties
├─ investors
├─ deals
└─ analysis (refinance / risk / fee / projection helpers)
pack (Coda integration)
├─ pack.ts (formulas & formats)
├─ helpers.ts (format strategies)
├─ schemas.ts
└─ README.MD

````

## Recent Refactor

analysisHelpers moved from src/pack → src/lib/analysis for a clean separation of business logic.

## Planned Enhancements

- Additional domain modules: assets, liabilities, taxes, cashFlows
- Sync tables (Properties, Deals, Investors) once external data ingestion defined
- Modularize pack.ts into multiple domain registration files
- Add comprehensive unit tests around analysis edge cases

## Development

Install deps:

```bash
pnpm install
```

Build:

```bash
pnpm build
```

Watch:

```bash
pnpm run watch
```

Upload (after configuring secure API key handling outside repo):

```bash
pnpm run upload
```

## Import Paths

Configured via tsconfig path aliases:

- `@lib/*` → `src/lib/*`
- `@pack/*` → `src/pack/*`

## Contribution Guidelines

- Place all new calculation logic in lib
- Keep pack formula executors declarative
- Explicit schemas (no opaque any / unstructured objects)
- Add tests for non-trivial financial math

## Security Note

Remove API keys from committed .coda.json files before public distribution.

## License

ISC

### Phase 4: Actions

1. **Property Actions**
   - Import property details
   - Generate property report
   - Compare multiple properties

2. **Deal Actions**
   - Generate deal analysis
   - Create investor presentation
   - Export amortization schedule

## Usage Examples

```plaintext
mlo
├─ .DS_Store
├─ .eslintrc
├─ .jest.config.js
├─ .vscode
│  └─ settings.json
├─ README.md
├─ package-lock.json
├─ package.json
├─ src
│  ├─ lib
│  │  ├─ README.md
│  │  ├─ common
│  │  │  ├─ index.ts
│  │  │  ├─ types.ts
│  │  │  └─ utils.ts
│  │  ├─ deals
│  │  │  ├─ createDeal.ts
│  │  │  ├─ index.ts
│  │  │  └─ types.ts
│  │  ├─ index.ts
│  │  ├─ investors
│  │  │  ├─ createInvestor.ts
│  │  │  ├─ index.ts
│  │  │  └─ types.ts
│  │  ├─ mortgages
│  │  │  ├─ calculations
│  │  │  │  ├─ amortizeLifePayments.ts
│  │  │  │  ├─ amortizePeriodicPayments.ts
│  │  │  │  ├─ calculatePeriodicPayment.ts
│  │  │  │  ├─ index.ts
│  │  │  │  └─ mortgagePayment.ts
│  │  │  ├─ config
│  │  │  │  ├─ index.ts
│  │  │  │  └─ mortgageProgramConfig.ts
│  │  │  ├─ createMortgage.ts
│  │  │  ├─ index.ts
│  │  │  └─ types.ts
│  │  ├─ properties
│  │  │  ├─ createProperty.ts
│  │  │  ├─ index.ts
│  │  │  └─ types.ts
│  │  └─ tsconfig.lib.json
│  └─ pack
│     ├─ helpers.ts
│     ├─ pack.ts
│     ├─ schemas.ts
│     ├─ tsconfig.pack.json
│     └─ types.ts
├─ tests
└─ tsconfig.json

```
