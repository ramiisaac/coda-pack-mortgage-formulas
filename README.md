<!-- Coda Pack for Mortgage Loan Originators -->

# Coda Pack for Mortgage Loan Originators

A powerful Coda Pack that helps mortgage loan originators and real estate investors analyze deals, calculate mortgage payments, and evaluate investment properties.

## Features

### 1. Mortgage Calculations
- Calculate monthly payments for various mortgage types:
  - Fixed-rate mortgages (15 and 30 year)
  - Adjustable-rate mortgages (3/1, 5/1, 7/1, 10/1 ARM)
  - Interest-only ARMs
- Generate complete amortization schedules
- Calculate APR and total interest paid
- Support for rate adjustments and cap structures


### 2. Deal Analysis
- Evaluate real estate investment opportunities
- Calculate key metrics:
  - Monthly property expenses
  - Property income and cash flow
  - Down payment requirements
  - Post-deal financial position
  - Survival months without income
  - Cash reserves relative to escrow

### 3. Property Analysis
- Price per square foot calculations
- Monthly expense breakdowns
- Property tax and insurance calculations
- HOA fee handling
- Rental income projections

## Implementation Plan

### Phase 1: Core Formulas

1. **Mortgage Calculations**
   - `CalculateMonthlyPayment`: Basic mortgage payment calculator
   - `GenerateAmortizationSchedule`: Detailed payment breakdown
   - `CalculateAdjustableRates`: ARM payment projections

2. **Property Analysis**
   - `AnalyzeProperty`: Property metrics and calculations
   - `CalculateExpenses`: Monthly expense projections
   - `ProjectRentalIncome`: Income analysis

3. **Deal Analysis**
   - `AnalyzeDeal`: Complete deal evaluation
   - `CalculateCashflow`: Monthly cash flow projections
   - `AssessRisks`: Risk metrics and survival calculations

### Phase 2: Sync Tables

1. **Properties Table**
   ```typescript
   interface Property {
     address: string;
     price: number;
     sqft: number;
     monthlyRent: number;
     // ... other property fields
   }
   ```

2. **Deals Table**
   ```typescript
   interface Deal {
     property: Property;
     mortgage: Mortgage;
     metrics: DealMetrics;
     // ... other deal fields
   }
   ```

3. **Investors Table**
   ```typescript
   interface Investor {
     name: string;
     qualifications: MortgageQualifications;
     financials: InvestorFinancials;
   }
   ```

### Phase 3: Column Formats

1. **Property Formats**
   - Address formatter
   - Price formatter
   - Square footage formatter

2. **Financial Formats**
   - Currency formatter with optional decimals
   - Percentage formatter
   - Payment schedule formatter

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


```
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