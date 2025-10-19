import * as coda from "@codahq/packs-sdk";

// Property Schema
export const PropertySchema = coda.makeObjectSchema({
  properties: {
    address: { type: coda.ValueType.String },
    askingPrice: { type: coda.ValueType.Number },
    sqft: { type: coda.ValueType.Number },
    monthlyRent: { type: coda.ValueType.Number },
    monthlyTax: { type: coda.ValueType.Number },
    monthlyInsurance: { type: coda.ValueType.Number },
    pricePerSqft: { type: coda.ValueType.Number },
    monthlyHOA: { type: coda.ValueType.Number, codaType: coda.ValueHintType.Currency, required: false },
    fairValue: { type: coda.ValueType.Number },
  },
  displayProperty: "address",
});

// Investor Schema
export const InvestorSchema = coda.makeObjectSchema({
  properties: {
    name: { type: coda.ValueType.String },
    cash: { type: coda.ValueType.Number },
    annualIncome: { type: coda.ValueType.Number },
    taxRate: { type: coda.ValueType.Number },
    monthlyFixedExpense: { type: coda.ValueType.Number },
    monthlyVariableExpense: { type: coda.ValueType.Number },
    monthlyPreTaxIncome: { type: coda.ValueType.Number },
    monthlyPostTaxIncome: { type: coda.ValueType.Number },
  },
  displayProperty: "name",
});

// Mortgage Schema (subset for display)
export const MortgageSchema = coda.makeObjectSchema({
  properties: {
    loanAmount: { type: coda.ValueType.Number },
    interestRate: { type: coda.ValueType.Number },
    mortgageProgram: { type: coda.ValueType.String },
    initialPeriodicPayment: { type: coda.ValueType.Number },
    totalInterest: { type: coda.ValueType.Number },
  },
  displayProperty: "loanAmount",
});

// Deal Schema
export const DealSchema = coda.makeObjectSchema({
  properties: {
    downPayment: { type: coda.ValueType.Number },
    annualPercentRate: { type: coda.ValueType.Number },
    monthlyPropertyIncome: { type: coda.ValueType.Number },
    discountedPropertyIncome: { type: coda.ValueType.Number },
    monthlyPropertyExpense: { type: coda.ValueType.Number },
    postDealOverallFixedExpense: { type: coda.ValueType.Number },
    postDealOverallMonthlyIncome: { type: coda.ValueType.Number },
    postDealOverallMonthlySavings: { type: coda.ValueType.Number },
    postDealCash: { type: coda.ValueType.Number },
    postDealCashPerEscrowInMonths: { type: coda.ValueType.Number },
    noIncomePaymentSurvivingMonths: { type: coda.ValueType.Number },
    noIncomeLifeSurvivingMonths: { type: coda.ValueType.Number },
    mortgage: { ...MortgageSchema, type: coda.ValueType.Object },
  },
  displayProperty: "downPayment",
});

