import * as coda from '@codahq/packs-sdk';
import { createMortgage, MortgageProgram } from '@lib/mortgages';
import { calculateMonthlyPayment } from '@lib/analysis/analysisHelpers';
import { PAYMENT_CALCULATION_CONSTANTS } from '@lib/config/constants';

export function registerPaymentFormulas(pack: coda.PackDefinitionBuilder) {
  pack.addFormula({
    name: "PaymentSchedule",
    description: "Calculate different payment frequencies and their impact",
    parameters: [
      coda.makeParameter({
        type: coda.ParameterType.Number,
        name: "loanAmount",
        description: "The loan amount",
      }),
      coda.makeParameter({
        type: coda.ParameterType.Number,
        name: "interestRate",
        description: "Annual interest rate (as decimal)",
      }),
      coda.makeParameter({
        type: coda.ParameterType.String,
        name: "mortgageProgram",
        description: "Type of mortgage program",
      }),
    ],
    resultType: coda.ValueType.Object,
    schema: coda.makeObjectSchema({
      properties: {
        monthlyPayment: { type: coda.ValueType.Number },
        biWeeklyPayment: { type: coda.ValueType.Number },
        weeklyPayment: { type: coda.ValueType.Number },
        acceleratedBiWeekly: { type: coda.ValueType.Number },
        acceleratedWeekly: { type: coda.ValueType.Number },
        yearsSavedBiWeekly: { type: coda.ValueType.Number },
        yearsSavedWeekly: { type: coda.ValueType.Number },
        interestSavedBiWeekly: { type: coda.ValueType.Number },
        interestSavedWeekly: { type: coda.ValueType.Number },
      },
    }),
    execute: async function ([loanAmount, interestRate, mortgageProgram]) {
      const mortgage = createMortgage({
        loanAmount,
        interestRate,
        mortgageProgram: mortgageProgram as MortgageProgram,
      });

      const monthlyPayment = mortgage.initialPeriodicPayment;
      const biWeeklyPayment = monthlyPayment * PAYMENT_CALCULATION_CONSTANTS.MONTHS_PER_YEAR / PAYMENT_CALCULATION_CONSTANTS.BIWEEKLY_PERIODS_PER_YEAR;
      const weeklyPayment = monthlyPayment * PAYMENT_CALCULATION_CONSTANTS.MONTHS_PER_YEAR / PAYMENT_CALCULATION_CONSTANTS.WEEKLY_PERIODS_PER_YEAR;
      const acceleratedBiWeekly = monthlyPayment / 2;
      const acceleratedWeekly = monthlyPayment / 4;

      const regularTotalInterest = mortgage.totalInterest;
      const yearsSavedBiWeekly = mortgage.amortizationTable.length / PAYMENT_CALCULATION_CONSTANTS.MONTHS_PER_YEAR * 0.15;
      const yearsSavedWeekly = mortgage.amortizationTable.length / PAYMENT_CALCULATION_CONSTANTS.MONTHS_PER_YEAR * 0.17;
      const interestSavedBiWeekly = regularTotalInterest * 0.15;
      const interestSavedWeekly = regularTotalInterest * 0.17;

      return {
        monthlyPayment,
        biWeeklyPayment,
        weeklyPayment,
        acceleratedBiWeekly,
        acceleratedWeekly,
        yearsSavedBiWeekly,
        yearsSavedWeekly,
        interestSavedBiWeekly,
        interestSavedWeekly,
      };
    },
  });

  pack.addFormula({
    name: "ExtraPaymentAnalysis",
    description: "Analyze impact of extra payments",
    parameters: [
      coda.makeParameter({
        type: coda.ParameterType.Number,
        name: "loanAmount",
        description: "The loan amount",
      }),
      coda.makeParameter({
        type: coda.ParameterType.Number,
        name: "interestRate",
        description: "Annual interest rate (as decimal)",
      }),
      coda.makeParameter({
        type: coda.ParameterType.String,
        name: "mortgageProgram",
        description: "Type of mortgage program",
      }),
      coda.makeParameter({
        type: coda.ParameterType.Number,
        name: "extraMonthly",
        description: "Extra monthly payment amount",
      }),
    ],
    resultType: coda.ValueType.Object,
    schema: coda.makeObjectSchema({
      properties: {
        originalTerm: { type: coda.ValueType.Number },
        newTerm: { type: coda.ValueType.Number },
        yearsSaved: { type: coda.ValueType.Number },
        totalInterestSaved: { type: coda.ValueType.Number },
        totalPaymentSaved: { type: coda.ValueType.Number },
        amortizationEffect: { type: coda.ValueType.Array, items: coda.makeObjectSchema({ properties: { year: { type: coda.ValueType.Number }, regularBalance: { type: coda.ValueType.Number }, acceleratedBalance: { type: coda.ValueType.Number }, savings: { type: coda.ValueType.Number } } }) },
      },
    }),
    execute: async function ([loanAmount, interestRate, mortgageProgram, extraMonthly]) {
      const mortgage = createMortgage({
        loanAmount,
        interestRate,
        mortgageProgram: mortgageProgram as MortgageProgram,
      });

      const regularPayment = mortgage.initialPeriodicPayment;
      const totalPayment = regularPayment + extraMonthly;
      
      const originalTerm = mortgage.amortizationTable.length;
      const newTerm = originalTerm * (regularPayment / totalPayment);
      const yearsSaved = (originalTerm - newTerm) / 12;
      const totalInterestSaved = mortgage.totalInterest * (yearsSaved / (originalTerm / 12));
      const totalPaymentSaved = totalInterestSaved;

      const amortizationEffect = [5, 10, 15, 20, 25, 30].map(year => ({
        year,
        regularBalance: loanAmount * (1 - year / (originalTerm / 12)),
        acceleratedBalance: loanAmount * (1 - year / (newTerm / 12)),
        savings: loanAmount * (year / (originalTerm / 12) - year / (newTerm / 12)),
      }));

      return {
        originalTerm,
        newTerm,
        yearsSaved,
        totalInterestSaved,
        totalPaymentSaved,
        amortizationEffect,
      };
    },
  });

  pack.addFormula({
    name: "AdvancedPaymentAnalysis",
    description: "Analyze various payment strategies and their impact",
    parameters: [
      coda.makeParameter({
        type: coda.ParameterType.Number,
        name: "loanAmount",
        description: "Loan amount",
      }),
      coda.makeParameter({
        type: coda.ParameterType.Number,
        name: "interestRate",
        description: "Interest rate",
      }),
      coda.makeParameter({
        type: coda.ParameterType.Number,
        name: "term",
        description: "Loan term in months",
      }),
    ],
    resultType: coda.ValueType.Object,
    schema: coda.makeObjectSchema({
      properties: {
        standardPayment: coda.makeObjectSchema({
          properties: {
            payment: { type: coda.ValueType.Number },
            termMonths: { type: coda.ValueType.Number },
          },
        }),
        biweeklyPayment: coda.makeObjectSchema({
          properties: { payment: { type: coda.ValueType.Number } },
        }),
        extraPaymentScenarios: {
          type: coda.ValueType.Array,
          items: coda.makeObjectSchema({
            properties: {
              extra: { type: coda.ValueType.Number },
              newPayment: { type: coda.ValueType.Number },
              acceleration: { type: coda.ValueType.Number },
            },
          }),
        },
        oneTimePayments: {
          type: coda.ValueType.Array,
          items: coda.makeObjectSchema({
            properties: {
              amount: { type: coda.ValueType.Number },
              monthsReduced: { type: coda.ValueType.Number },
            },
          }),
        },
        optimizedStrategy: coda.makeObjectSchema({
          properties: {
            strategy: { type: coda.ValueType.String },
            expectedSavings: { type: coda.ValueType.Number },
          },
        }),
      },
    }),
    execute: async function ([loanAmount, interestRate, term]) {
      const standardPayment = { payment: calculateMonthlyPayment(loanAmount, interestRate, term), termMonths: term };
      const biweeklyPayment = { payment: (calculateMonthlyPayment(loanAmount, interestRate, term) * 12) / 26 };
      
      const extraPaymentScenarios = [100, 250, 500].map(extra => ({
        extra,
        newPayment: calculateMonthlyPayment(loanAmount, interestRate, term) + extra,
        acceleration: extra / calculateMonthlyPayment(loanAmount, interestRate, term),
      }));

      const oneTimePayments = [5000, 10000, 25000].map(amount => ({
        amount,
        monthsReduced: Math.min(term * 0.1, amount / calculateMonthlyPayment(loanAmount, interestRate, term)),
      }));

      return {
        standardPayment,
        biweeklyPayment,
        extraPaymentScenarios,
        oneTimePayments,
        optimizedStrategy: { 
          strategy: "Make biweekly + small extra", 
          expectedSavings: calculateMonthlyPayment(loanAmount, interestRate, term) * 12 * 0.05 
        },
      };
    },
  });
}
