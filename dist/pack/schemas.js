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
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.LoanScenarioSchema = exports.REOSchema = exports.IncomeSchema = exports.LiabilitySchema = exports.DealSchema = exports.InvestorSchema = exports.MortgageSchema = exports.PropertySchema = exports.LoanSchema = exports.BorrowerSchema = void 0;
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
    idProperty: "id",
});
// Property Schema (Used for Sync Table)
exports.PropertySchema = coda.makeObjectSchema({
    properties: {
        id: { type: coda.ValueType.Number },
        address: { type: coda.ValueType.String },
        askingPrice: { type: coda.ValueType.Number },
        sqft: { type: coda.ValueType.Number },
        monthlyRent: { type: coda.ValueType.Number },
        monthlyTax: { type: coda.ValueType.Number },
        monthlyInsurance: { type: coda.ValueType.Number },
        pricePerSqft: { type: coda.ValueType.Number },
    },
    displayProperty: "address",
    idProperty: "id",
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
// Deal Schema (Used for Sync Table)
exports.DealSchema = coda.makeObjectSchema({
    properties: {
        id: { type: coda.ValueType.Number },
        mortgage: { type: coda.ValueType.Object, properties: exports.MortgageSchema.properties },
        downPayment: { type: coda.ValueType.Number },
        monthlyPropertyExpense: { type: coda.ValueType.Number },
        monthlyPropertyIncome: { type: coda.ValueType.Number },
        postDealCash: { type: coda.ValueType.Number },
        annualPercentRate: { type: coda.ValueType.Number },
    },
    displayProperty: "postDealCash",
    idProperty: "id",
});
// Liabilities Schema
exports.LiabilitySchema = coda.makeObjectSchema({
    properties: {
        id: { type: coda.ValueType.Number },
        type: { type: coda.ValueType.String },
        amount: { type: coda.ValueType.Number },
        interestRate: { type: coda.ValueType.Number },
        monthlyPayment: { type: coda.ValueType.Number },
    },
    displayProperty: "type",
    idProperty: "id",
});
// Income Schema
exports.IncomeSchema = coda.makeObjectSchema({
    properties: {
        id: { type: coda.ValueType.Number },
        source: { type: coda.ValueType.String },
        amount: { type: coda.ValueType.Number },
        frequency: { type: coda.ValueType.String },
    },
    displayProperty: "source",
    idProperty: "id",
});
// Real Estate Owned (REO) Schema
exports.REOSchema = coda.makeObjectSchema({
    properties: {
        id: { type: coda.ValueType.Number },
        address: { type: coda.ValueType.String },
        purchasePrice: { type: coda.ValueType.Number },
        currentValue: { type: coda.ValueType.Number },
        mortgageBalance: { type: coda.ValueType.Number },
    },
    displayProperty: "address",
    idProperty: "id",
});
// Loan Scenarios Schema
exports.LoanScenarioSchema = coda.makeObjectSchema({
    properties: {
        id: { type: coda.ValueType.Number },
        scenarioName: { type: coda.ValueType.String },
        loanAmount: { type: coda.ValueType.Number },
        interestRate: { type: coda.ValueType.Number },
        term: { type: coda.ValueType.Number },
    },
    displayProperty: "scenarioName",
    idProperty: "id",
});
//# sourceMappingURL=schemas.js.map