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
exports.DealSchema = exports.MortgageSchema = exports.InvestorSchema = exports.PropertySchema = void 0;
const coda = __importStar(require("@codahq/packs-sdk"));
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
        monthlyHOA: { type: coda.ValueType.Number, codaType: coda.ValueHintType.Currency, required: false },
        fairValue: { type: coda.ValueType.Number },
    },
    displayProperty: "address",
});
// Investor Schema
exports.InvestorSchema = coda.makeObjectSchema({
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
// Deal Schema
exports.DealSchema = coda.makeObjectSchema({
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
        mortgage: Object.assign(Object.assign({}, exports.MortgageSchema), { type: coda.ValueType.Object }),
    },
    displayProperty: "downPayment",
});
