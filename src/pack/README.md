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

# Pack Layer Documentation

## Overview

The pack layer serves as the adapter between the pure domain logic (`lib`) and the Coda Pack SDK. This layer is responsible for:

- Formula registration and orchestration
- Schema definitions for Coda types
- Column format definitions
- Sync table implementations
- Error handling translation (ValidationError → UserVisibleError)

## Directory Structure

```
pack/
├── formulas/           # Domain-specific formula modules
│   ├── analysis.ts     # Credit, reserves, loan analysis
│   ├── creation.ts     # Entity creation formulas
│   ├── formatting.ts   # Currency, percentage, rate formatting
│   ├── mortgage.ts     # Amortization, ARM, HELOC analysis
│   ├── payment.ts      # Payment strategies and calculations
│   ├── property.ts     # Property projections, tax/insurance
│   ├── qualification.ts # Lending ratios and qualification
│   ├── refinance.ts    # Refinance analysis and scenarios
│   ├── risk.ts         # Risk assessment and stress testing
│   └── index.ts        # Barrel export
├── sync-tables/        # Sync table implementations
│   ├── amortization.ts # Amortization schedule sync
│   ├── deals.ts        # Deal records sync
│   └── index.ts        # Barrel export
├── helpers.ts          # Formatting strategies and utilities
├── schemas.ts          # Coda schema definitions
├── types.ts            # Pack-specific types
└── pack.ts            # Main pack orchestration

```

## Design Principles

### 1. Thin Adapter Pattern
The pack layer should be as thin as possible, delegating all business logic to the `lib` layer:

```typescript
// Good: Thin wrapper
execute: async function ([param1, param2]) {
  const result = libFunction(param1, param2);
  return formatResult(result);
}

// Bad: Business logic in pack
execute: async function ([param1, param2]) {
  if (param1 > 100) { // Business logic should be in lib
    return param1 * 0.5;
  }
  // ...
}
```

### 2. Error Translation
Convert domain errors to user-friendly messages:

```typescript
try {
  const result = createDeal(input);
  return result;
} catch (error) {
  if (error instanceof ValidationError) {
    throw new coda.UserVisibleError(error.message);
  }
  throw error;
}
```

### 3. Modular Formula Registration
Each domain has its own formula registration module:

```typescript
// formulas/mortgage.ts
export function registerMortgageFormulas(pack: coda.PackDefinitionBuilder) {
  pack.addFormula({ /* ... */ });
}

// pack.ts
registerMortgageFormulas(pack);
```

### 4. Formatting Strategies
Use consistent formatting strategies for numeric outputs:

```typescript
const formatContext = new NumberFormatContext(currencyFormatter);
return formatContext.format(value);
```

## Formula Categories

### Creation Formulas
- `CreateProperty`: Creates property with derived fields
- `CreateInvestor`: Creates investor with income calculations
- `CreateMortgage`: Creates mortgage with payment schedule
- `CreateDeal`: Orchestrates full deal creation

### Analysis Formulas
- `AnalyzeCredit`: Credit profile analysis
- `CalculateRequiredReserves`: Reserve requirements
- `CalculateMaxLoanAmount`: Maximum qualifying loan
- `BreakEvenAnalysis`: Break-even timeline

### Payment Formulas
- `CalculatePaymentFrequency`: Different payment schedules
- `AdvancedPaymentAnalysis`: Payment strategies
- `BiweeklyPaymentAnalysis`: Biweekly payment benefits

### Mortgage Formulas
- `GenerateAmortizationSchedule`: Full amortization
- `ARMScenarioAnalysis`: ARM risk analysis
- `HELOCAnalysis`: HELOC scenarios

### Qualification Formulas
- `CalculateRatios`: LTV, DTI, housing ratios
- `QualificationAnalysis`: Comprehensive qualification

### Risk Formulas
- `RiskAssessment`: Risk scoring and stress testing
- Probability of default calculations
- Mitigation strategies

### Refinance Formulas
- `RefinanceAnalysis`: Complete refinance scenarios
- `RefinanceScenarioComparison`: Multiple scenario comparison
- `ClosingCostAnalysis`: Detailed fee breakdown

### Property Formulas
- `PropertyValueProjections`: Value appreciation models
- `CalculateInsuranceAndTaxes`: Escrow calculations

## Sync Tables

### AmortizationSchedules
Provides detailed amortization schedules with:
- Period-by-period breakdown
- Interest and principal allocation
- Running balance tracking

### Deals
Tracks investment deals with:
- Investor information
- Property details
- Mortgage terms
- Financial metrics

## Column Formats

Custom column formats for better data presentation:
- `Currency`: Formats as currency with optional decimals
- `Percentage`: Formats as percentage
- `Rate`: Formats as interest rate
- `MonthlyPayment`: Formats monthly payment amounts
- `LoanAmount`: Formats loan amounts

## Best Practices

1. **Always validate inputs** in the lib layer, not the pack layer
2. **Use TypeScript strict mode** for type safety
3. **Keep formula descriptions clear** and parameter descriptions helpful
4. **Return structured objects** rather than primitives when possible
5. **Use consistent naming** across formulas and parameters
6. **Document edge cases** in formula descriptions
7. **Handle errors gracefully** with user-friendly messages

## Testing Formulas

While unit tests are in the lib layer, you can test formulas by:

1. Building the pack: `pnpm build`
2. Uploading to Coda: `pnpm upload`
3. Testing in a Coda doc with various inputs
4. Checking edge cases and error handling

## Adding New Formulas

1. Identify the appropriate domain module in `formulas/`
2. Add the formula registration in that module
3. Import any needed lib functions
4. Use appropriate formatting strategies
5. Add proper error handling
6. Update this documentation if adding a new category

## Common Patterns

### JSON Bridge Pattern
For complex object inputs:
```typescript
parameters: [
  coda.makeParameter({
    type: coda.ParameterType.String,
    name: "dealDataJson",
    description: "JSON string of deal data"
  })
],
execute: async function ([dealDataJson]) {
  const dealData = JSON.parse(dealDataJson);
  // Process...
}
```

### Array Result Pattern
For returning multiple items:
```typescript
resultType: coda.ValueType.Array,
items: coda.makeObjectSchema({ /* ... */ }),
execute: async function (params) {
  return items.map(item => ({ /* ... */ }));
}
```

### Nested Schema Pattern
For complex return structures:
```typescript
schema: coda.makeObjectSchema({
  properties: {
    analysis: coda.makeObjectSchema({
      properties: { /* ... */ }
    })
  }
})
```
