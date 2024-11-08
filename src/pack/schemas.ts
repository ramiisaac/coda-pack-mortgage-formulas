import * as coda from "@codahq/packs-sdk";

// Borrower Schema
export const BorrowerSchema = coda.makeObjectSchema({
    properties: {
        id: { type: coda.ValueType.Number },
        name: { type: coda.ValueType.String },
        email: { type: coda.ValueType.String },
    },
    displayProperty: "name",
    idProperty: "id",
});


// Loan Schema
export const LoanSchema = coda.makeObjectSchema({
    properties: {
        id: { type: coda.ValueType.Number },
    },
});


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
    },
    displayProperty: "address",
});


// Mortgage Schema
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


// Investor Schema
export const InvestorSchema = coda.makeObjectSchema({
    properties: {
        name: { type: coda.ValueType.String },
        cash: { type: coda.ValueType.Number },
        monthlyIncome: { type: coda.ValueType.Number },
        monthlyExpenses: { type: coda.ValueType.Number },
    },
    displayProperty: "name",
});


// Deal Schema
export const DealSchema = coda.makeObjectSchema({
    properties: {
        mortgage: { type: coda.ValueType.Object, properties: MortgageSchema.properties },
        downPayment: { type: coda.ValueType.Number },
        monthlyPropertyExpense: { type: coda.ValueType.Number },
        monthlyPropertyIncome: { type: coda.ValueType.Number },
        postDealCash: { type: coda.ValueType.Number },
        annualPercentRate: { type: coda.ValueType.Number },
    },
});

