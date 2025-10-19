import * as coda from '@codahq/packs-sdk';
import { analyzeCreditProfile, calculateRequiredReserves, calculateMaxLoanAmount, generateBreakEvenTimeline, calculateTimeValue } from '@lib/analysis/analysisHelpers';

export function registerAnalysisFormulas(pack: coda.PackDefinitionBuilder) {
  pack.addFormula({
    name: 'AnalyzeCredit',
    description: 'Return credit profile classification + factors',
    parameters: [ coda.makeParameter({ type: coda.ParameterType.Number, name: 'score', description: 'Credit score' }) ],
    resultType: coda.ValueType.Object,
    schema: coda.makeObjectSchema({
      properties: { category: { type: coda.ValueType.String }, scoreAdjustment: { type: coda.ValueType.Number } },
      displayProperty: 'category'
    }),
    execute: async ([score]) => {
      const r = analyzeCreditProfile(score);
      return { category: r.category, scoreAdjustment: r.scoreAdjustment };
    }
  });

  pack.addFormula({
    name: 'RequiredReserves',
    description: 'Compute required reserves (months) for occupancy & loan amount',
    parameters: [
      coda.makeParameter({ type: coda.ParameterType.String, name: 'occupancy', description: 'Occupancy type' }),
      coda.makeParameter({ type: coda.ParameterType.Number, name: 'loanAmount', description: 'Loan amount' }),
    ],
    resultType: coda.ValueType.Number,
    execute: async ([occ, loanAmount]) => calculateRequiredReserves(occ, loanAmount)
  });

  pack.addFormula({
    name: 'MaxLoanAmount',
    description: 'Estimate max loan amount given income, debts, credit score & down payment',
    parameters: [
      coda.makeParameter({ type: coda.ParameterType.Number, name: 'monthlyIncome', description: 'Monthly income' }),
      coda.makeParameter({ type: coda.ParameterType.Number, name: 'monthlyDebts', description: 'Monthly debts' }),
      coda.makeParameter({ type: coda.ParameterType.Number, name: 'creditScore', description: 'Credit score' }),
      coda.makeParameter({ type: coda.ParameterType.Number, name: 'downPayment', description: 'Down payment' }),
    ],
    resultType: coda.ValueType.Number,
    execute: async (args) => calculateMaxLoanAmount(args[0], args[1], args[2], args[3])
  });

  pack.addFormula({
    name: 'BreakEvenTimeline',
    description: 'Generate break-even timeline array for closing costs vs monthly savings',
    parameters: [
      coda.makeParameter({ type: coda.ParameterType.Number, name: 'closingCosts', description: 'Total closing costs' }),
      coda.makeParameter({ type: coda.ParameterType.Number, name: 'monthlySavings', description: 'Monthly savings' }),
      coda.makeParameter({ type: coda.ParameterType.Number, name: 'months', description: 'Months horizon' }),
    ],
    resultType: coda.ValueType.Array,
    items: coda.makeObjectSchema({
      properties: {
        month: { type: coda.ValueType.Number },
        cumulativeSavings: { type: coda.ValueType.Number },
        remainingToBreakEven: { type: coda.ValueType.Number },
      }
    }),
    execute: async ([closing, savings, months]) => generateBreakEvenTimeline(closing, savings, months)
  });

  pack.addFormula({
    name: 'TimeValue',
    description: 'Calculate time value (NPV-like surrogate) for monthly benefit stream',
    parameters: [
      coda.makeParameter({ type: coda.ParameterType.Number, name: 'months', description: 'Number of months' }),
      coda.makeParameter({ type: coda.ParameterType.Number, name: 'monthlyBenefit', description: 'Monthly benefit' }),
    ],
    resultType: coda.ValueType.Number,
    execute: async ([months, benefit]) => calculateTimeValue(months, benefit)
  });
}
