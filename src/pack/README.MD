<!-- src/pack/README.md -->
# Coda Pack Underwriter SDK in @Lib

# Pack Layer

Bridges lib domain logic into Coda formulas, schemas, and column formats.

## Responsibilities

- Define formulas (mortgage, refinance, risk, payment strategy)
- Provide schemas / column formats
- Minimal orchestration & light data shaping
- Delegate calculations to @lib modules (see analysis migration)

## Structure

- pack.ts: registers all formulas & formats
- helpers.ts: number formatting strategies
- schemas.ts: standalone object schemas (example entities)
- types.ts: pack-only supplemental types

## Recently Refactored

- analysisHelpers moved to src/lib/analysis for separation of concerns

## Guidelines

- No complex math here; import from @lib/analysis or other lib modules
- Keep schemas explicit (avoid loose Object types)
- Prefer small execute blocks invoking composable helpers

## Potential Next Steps

- Split very large pack.ts by domain then aggregate
- Add sync tables (Properties / Deals / Investors) once data sources defined
- Introduce validation utilities (thin wrappers) if needed

# Tables

# Formulas

# Helper Functions

- CalculateMonthlyPayment: Calculate the monthly payment for a mortgage
- GenerateAmortizationSchedule: Generate a complete amortization schedule
- FormatCurrency: Format as currency with optional decimals
- FormatPercentage: Format as percentage
- AnalyzeProperty: Analyze a property's metrics
- AnalyzeDeal: Analyze a real estate deal
- SyncProperties: Sync property data
- SyncDeals: Sync deal data

# Schemas
