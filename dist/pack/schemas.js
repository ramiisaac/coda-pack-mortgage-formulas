"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
// // Borrower Schema
// export const BorrowerSchema = coda.makeObjectSchema({
//     properties: {
//         id: { type: coda.ValueType.Number },
//         name: { type: coda.ValueType.String },
//         email: { type: coda.ValueType.String },
//     },
//     displayProperty: "name",
//     idProperty: "id",
// });
// // Loan Schema
// export const LoanSchema = coda.makeObjectSchema({
//     properties: {
//         id: { type: coda.ValueType.Number },
//     },
//     displayProperty: "id",
//     idProperty: "id",
// });
// // Property Schema (Used for Sync Table)
// export const PropertySchema = coda.makeObjectSchema({
//     properties: {
//         id: { type: coda.ValueType.Number },
//         address: { type: coda.ValueType.String },
//         askingPrice: { type: coda.ValueType.Number },
//         sqft: { type: coda.ValueType.Number },
//         monthlyRent: { type: coda.ValueType.Number },
//         monthlyTax: { type: coda.ValueType.Number },
//         monthlyInsurance: { type: coda.ValueType.Number },
//         pricePerSqft: { type: coda.ValueType.Number },
//     },
//     displayProperty: "address",
//     idProperty: "id",
// });
// // Mortgage Schema
// export const MortgageSchema = coda.makeObjectSchema({
//     properties: {
//         loanAmount: { type: coda.ValueType.Number },
//         interestRate: { type: coda.ValueType.Number },
//         mortgageProgram: { type: coda.ValueType.String },
//         initialPeriodicPayment: { type: coda.ValueType.Number },
//         totalInterest: { type: coda.ValueType.Number },
//     },
//     displayProperty: "loanAmount",
// });
// // Investor Schema
// export const InvestorSchema = coda.makeObjectSchema({
//     properties: {
//         name: { type: coda.ValueType.String },
//         cash: { type: coda.ValueType.Number },
//         monthlyIncome: { type: coda.ValueType.Number },
//         monthlyExpenses: { type: coda.ValueType.Number },
//     },
//     displayProperty: "name",
// });
// // Deal Schema (Used for Sync Table)
// export const DealSchema = coda.makeObjectSchema({
//     properties: {
//         id: { type: coda.ValueType.Number },
//         mortgage: { type: coda.ValueType.Object, properties: MortgageSchema.properties },
//         downPayment: { type: coda.ValueType.Number },
//         monthlyPropertyExpense: { type: coda.ValueType.Number },
//         monthlyPropertyIncome: { type: coda.ValueType.Number },
//         postDealCash: { type: coda.ValueType.Number },
//         annualPercentRate: { type: coda.ValueType.Number },
//     },
//     displayProperty: "postDealCash",
//     idProperty: "id",
// });
// // Liabilities Schema
// export const LiabilitySchema = coda.makeObjectSchema({
//     properties: {
//         id: { type: coda.ValueType.Number },
//         type: { type: coda.ValueType.String },
//         amount: { type: coda.ValueType.Number },
//         interestRate: { type: coda.ValueType.Number },
//         monthlyPayment: { type: coda.ValueType.Number },
//     },
//     displayProperty: "type",
//     idProperty: "id",
// });
// // Income Schema
// export const IncomeSchema = coda.makeObjectSchema({
//     properties: {
//         id: { type: coda.ValueType.Number },
//         source: { type: coda.ValueType.String },
//         amount: { type: coda.ValueType.Number },
//         frequency: { type: coda.ValueType.String },
//     },
//     displayProperty: "source",
//     idProperty: "id",
// });
// // Real Estate Owned (REO) Schema
// export const REOSchema = coda.makeObjectSchema({
//     properties: {
//         id: { type: coda.ValueType.Number },
//         address: { type: coda.ValueType.String },
//         purchasePrice: { type: coda.ValueType.Number },
//         currentValue: { type: coda.ValueType.Number },
//         mortgageBalance: { type: coda.ValueType.Number },
//     },
//     displayProperty: "address",
//     idProperty: "id",
// });
// // Loan Scenarios Schema
// export const LoanScenarioSchema = coda.makeObjectSchema({
//     properties: {
//         id: { type: coda.ValueType.Number },
//         scenarioName: { type: coda.ValueType.String },
//         loanAmount: { type: coda.ValueType.Number },
//         interestRate: { type: coda.ValueType.Number },
//         term: { type: coda.ValueType.Number },
//     },
//     displayProperty: "scenarioName",
//     idProperty: "id",
// });
//# sourceMappingURL=schemas.js.map