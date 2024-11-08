"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || function (mod) {
    if (mod && mod.__esModule) return mod;
    var result = {};
    if (mod != null) for (var k in mod) if (k !== "default" && Object.prototype.hasOwnProperty.call(mod, k)) __createBinding(result, mod, k);
    __setModuleDefault(result, mod);
    return result;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.DealSchema = exports.InvestorSchema = exports.MortgageSchema = exports.PropertySchema = exports.LoanSchema = exports.BorrowerSchema = void 0;
const coda = __importStar(require("@codahq/packs-sdk"));
// Borrower Schema
exports.BorrowerSchema = coda.makeObjectSchema({
    properties: {
        id: { type: coda.ValueType.Number },
        name: { type: coda.ValueType.String },
        email: { type: coda.ValueType.String },
    },
    displayProperty: "name",
    idProperty: "id",
});
// Loan Schema
exports.LoanSchema = coda.makeObjectSchema({
    properties: {
        id: { type: coda.ValueType.Number },
    },
    displayProperty: "id",
});
// Property Schema
exports.PropertySchema = coda.makeObjectSchema({
    properties: {
        address: { type: coda.ValueType.String },
        askingPrice: { type: coda.ValueType.Number },
        sqft: { type: coda.ValueType.Number },
        monthlyRent: { type: coda.ValueType.Number },
        monthlyTax: { type: coda.ValueType.Number },
        monthlyInsurance: { type: coda.ValueType.Number },
        pricePerSqft: { type: coda.ValueType.Number },
    },
    displayProperty: "address",
});
// Mortgage Schema
exports.MortgageSchema = coda.makeObjectSchema({
    properties: {
        loanAmount: { type: coda.ValueType.Number },
        interestRate: { type: coda.ValueType.Number },
        mortgageProgram: { type: coda.ValueType.String },
        initialPeriodicPayment: { type: coda.ValueType.Number },
        totalInterest: { type: coda.ValueType.Number },
    },
    displayProperty: "loanAmount",
});
// Investor Schema
exports.InvestorSchema = coda.makeObjectSchema({
    properties: {
        name: { type: coda.ValueType.String },
        cash: { type: coda.ValueType.Number },
        monthlyIncome: { type: coda.ValueType.Number },
        monthlyExpenses: { type: coda.ValueType.Number },
    },
    displayProperty: "name",
});
// Deal Schema
exports.DealSchema = coda.makeObjectSchema({
    properties: {
        mortgage: { type: coda.ValueType.Object, properties: exports.MortgageSchema.properties },
        downPayment: { type: coda.ValueType.Number },
        monthlyPropertyExpense: { type: coda.ValueType.Number },
        monthlyPropertyIncome: { type: coda.ValueType.Number },
        postDealCash: { type: coda.ValueType.Number },
        annualPercentRate: { type: coda.ValueType.Number },
    },
    displayProperty: "postDealCash",
});
//# sourceMappingURL=schemas.js.map