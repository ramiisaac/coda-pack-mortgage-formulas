import * as coda from "@codahq/packs-sdk";

import { createMortgage, MortgageProgram } from "@lib/mortgages";
import { createProperty } from "@lib/properties";
import { createDeal } from "@lib/deals";

import { PropertySchema, DealSchema } from "./schemas";
import { currencyFormatter, percentageFormatter, NumberFormatContext } from "./helpers";

export const pack = coda.newPack();

// Mortgage Calculation Formulas
pack.addFormula({
  name: "CalculateMonthlyPayment",
  description: "Calculate the monthly payment for a mortgage",
  parameters: [
    coda.makeParameter({
      type: coda.ParameterType.Number,
      name: "loanAmount",
      description: "The total loan amount",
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
      autocomplete: ["30_Year_Fixed", "15_Year_Fixed", "3_1_ARM", "5_1_ARM", "7_1_ARM", "10_1_ARM"],
    }),
  ],
  resultType: coda.ValueType.Number,
  execute: async function ([loanAmount, interestRate, mortgageProgram], context) {
    const mortgage = createMortgage({
      loanAmount,
      interestRate,
      mortgageProgram: mortgageProgram as MortgageProgram,
    });
    return mortgage.initialPeriodicPayment;
  },
});

pack.addFormula({
  name: "GenerateAmortizationSchedule",
  description: "Generate a complete amortization schedule",
  parameters: [
    coda.makeParameter({
      type: coda.ParameterType.Number,
      name: "loanAmount",
      description: "The total loan amount",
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
  resultType: coda.ValueType.Array,
  items: coda.makeObjectSchema({
    properties: {
      period: { type: coda.ValueType.Number },
      payment: { type: coda.ValueType.Number },
      principal: { type: coda.ValueType.Number },
      interest: { type: coda.ValueType.Number },
      balance: { type: coda.ValueType.Number },
    },
  }),
  execute: async function ([loanAmount, interestRate, mortgageProgram], context) {
    const mortgage = createMortgage({
      loanAmount,
      interestRate,
      mortgageProgram: mortgageProgram as MortgageProgram,
    });
    return mortgage.amortizationTable;
  },
});

// Property Analysis Formulas
pack.addFormula({
  name: "AnalyzeProperty",
  description: "Analyze a property's metrics",
  parameters: [
    coda.makeParameter({
      type: coda.ParameterType.String,
      name: "property",
      description: "Property details as JSON string",
    }),
  ],
  resultType: coda.ValueType.Object,
  schema: PropertySchema,
  execute: async function ([propertyJson], context) {
    const propertyInput = JSON.parse(propertyJson);
    return createProperty(propertyInput);
  },
});

// Deal Analysis Formulas
pack.addFormula({
  name: "AnalyzeDeal",
  description: "Analyze a real estate deal",
  parameters: [
    coda.makeParameter({
      type: coda.ParameterType.String,
      name: "dealInput",
      description: "Deal details as JSON string",
    }),
  ],
  resultType: coda.ValueType.Object,
  schema: DealSchema,
  execute: async function ([dealJson], context) {
    const dealInput = JSON.parse(dealJson);
    return createDeal(dealInput);
  },
});

// Sync Tables

pack.addSyncTable({
  name: "Properties",
  schema: PropertySchema,
  identityName: "Property",
  formula: {
    name: "SyncProperties",
    description: "Sync property data",
    parameters: [],
    execute: async function ([], context) {
      return {
        result: [], // Your property data would go here
      };
    },
  },
});

pack.addSyncTable({
  name: "Deals",
  schema: DealSchema,
  identityName: "Deal",
  formula: {
    name: "SyncDeals",
    description: "Sync deal data",
    parameters: [],
    execute: async function ([], context) {
      return {
        result: [], // Your deal data would go here
      };
    },
  },
});

// Column Formats

pack.addColumnFormat({
  name: "Currency",
  instructions: "Format as currency with optional decimals",
  formulaName: "FormatCurrency",
});

pack.addColumnFormat({
  name: "Percentage",
  formulaName: "FormatPercentage",
  instructions: "Format as percentage",
});

// Formulas for Column Formats
pack.addFormula({
  name: "FormatCurrency",
  description: "Format as currency with optional decimals",
  parameters: [
    coda.makeParameter({
      type: coda.ParameterType.Number,
      name: "amount",
      description: "Amount to format",
    }),
    coda.makeParameter({
      type: coda.ParameterType.Number,
      name: "decimals",
      description: "Number of decimal places",
      optional: true,
    }),
  ],
  resultType: coda.ValueType.String,
  execute: async function ([amount, decimals = 2], context) {
    const contextFormatter = new NumberFormatContext(currencyFormatter);
    return contextFormatter.executeStrategy(amount, decimals);
  },
});

pack.addFormula({
  name: "FormatPercentage",
  description: "Format as percentage",
  parameters: [
    coda.makeParameter({
      type: coda.ParameterType.Number,
      name: "value",
      description: "Value to format as percentage",
    }),
  ],
  resultType: coda.ValueType.String,
  execute: async function ([value], context) {
    const contextFormatter = new NumberFormatContext(percentageFormatter);
    return contextFormatter.executeStrategy(value);
  },
});
