import * as coda from "@codahq/packs-sdk";
export declare const PropertySchema: {
    readonly properties: {
        readonly address: {
            readonly type: coda.ValueType.String;
        };
        readonly askingPrice: {
            readonly type: coda.ValueType.Number;
        };
        readonly sqft: {
            readonly type: coda.ValueType.Number;
        };
        readonly monthlyRent: {
            readonly type: coda.ValueType.Number;
        };
        readonly monthlyTax: {
            readonly type: coda.ValueType.Number;
        };
        readonly monthlyInsurance: {
            readonly type: coda.ValueType.Number;
        };
        readonly pricePerSqft: {
            readonly type: coda.ValueType.Number;
        };
        readonly monthlyHOA: {
            readonly type: coda.ValueType.Number;
            readonly codaType: coda.ValueHintType.Currency;
            readonly required: false;
        };
        readonly fairValue: {
            readonly type: coda.ValueType.Number;
        };
    };
    readonly displayProperty: "address";
} & {
    identity?: coda.Identity;
    type: coda.ValueType.Object;
};
export declare const InvestorSchema: {
    readonly properties: {
        readonly name: {
            readonly type: coda.ValueType.String;
        };
        readonly cash: {
            readonly type: coda.ValueType.Number;
        };
        readonly annualIncome: {
            readonly type: coda.ValueType.Number;
        };
        readonly taxRate: {
            readonly type: coda.ValueType.Number;
        };
        readonly monthlyFixedExpense: {
            readonly type: coda.ValueType.Number;
        };
        readonly monthlyVariableExpense: {
            readonly type: coda.ValueType.Number;
        };
        readonly monthlyPreTaxIncome: {
            readonly type: coda.ValueType.Number;
        };
        readonly monthlyPostTaxIncome: {
            readonly type: coda.ValueType.Number;
        };
    };
    readonly displayProperty: "name";
} & {
    identity?: coda.Identity;
    type: coda.ValueType.Object;
};
export declare const MortgageSchema: {
    readonly properties: {
        readonly loanAmount: {
            readonly type: coda.ValueType.Number;
        };
        readonly interestRate: {
            readonly type: coda.ValueType.Number;
        };
        readonly mortgageProgram: {
            readonly type: coda.ValueType.String;
        };
        readonly initialPeriodicPayment: {
            readonly type: coda.ValueType.Number;
        };
        readonly totalInterest: {
            readonly type: coda.ValueType.Number;
        };
    };
    readonly displayProperty: "loanAmount";
} & {
    identity?: coda.Identity;
    type: coda.ValueType.Object;
};
export declare const DealSchema: {
    readonly properties: {
        readonly downPayment: {
            readonly type: coda.ValueType.Number;
        };
        readonly annualPercentRate: {
            readonly type: coda.ValueType.Number;
        };
        readonly monthlyPropertyIncome: {
            readonly type: coda.ValueType.Number;
        };
        readonly discountedPropertyIncome: {
            readonly type: coda.ValueType.Number;
        };
        readonly monthlyPropertyExpense: {
            readonly type: coda.ValueType.Number;
        };
        readonly postDealOverallFixedExpense: {
            readonly type: coda.ValueType.Number;
        };
        readonly postDealOverallMonthlyIncome: {
            readonly type: coda.ValueType.Number;
        };
        readonly postDealOverallMonthlySavings: {
            readonly type: coda.ValueType.Number;
        };
        readonly postDealCash: {
            readonly type: coda.ValueType.Number;
        };
        readonly postDealCashPerEscrowInMonths: {
            readonly type: coda.ValueType.Number;
        };
        readonly noIncomePaymentSurvivingMonths: {
            readonly type: coda.ValueType.Number;
        };
        readonly noIncomeLifeSurvivingMonths: {
            readonly type: coda.ValueType.Number;
        };
        readonly mortgage: {
            readonly type: coda.ValueType.Object;
            readonly properties: {
                readonly loanAmount: {
                    readonly type: coda.ValueType.Number;
                };
                readonly interestRate: {
                    readonly type: coda.ValueType.Number;
                };
                readonly mortgageProgram: {
                    readonly type: coda.ValueType.String;
                };
                readonly initialPeriodicPayment: {
                    readonly type: coda.ValueType.Number;
                };
                readonly totalInterest: {
                    readonly type: coda.ValueType.Number;
                };
            };
            readonly displayProperty: "loanAmount";
            readonly identity?: coda.Identity;
        };
    };
    readonly displayProperty: "downPayment";
} & {
    identity?: coda.Identity;
    type: coda.ValueType.Object;
};
