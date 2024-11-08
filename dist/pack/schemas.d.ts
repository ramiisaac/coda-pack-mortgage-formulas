import * as coda from "@codahq/packs-sdk";
export declare const BorrowerSchema: {
    readonly properties: {
        readonly id: {
            readonly type: coda.ValueType.Number;
        };
        readonly name: {
            readonly type: coda.ValueType.String;
        };
        readonly email: {
            readonly type: coda.ValueType.String;
        };
    };
    readonly displayProperty: "name";
    readonly idProperty: "id";
} & {
    identity?: coda.Identity;
    type: coda.ValueType.Object;
};
export declare const LoanSchema: {
    readonly properties: {
        readonly id: {
            readonly type: coda.ValueType.Number;
        };
    };
    readonly displayProperty: "id";
} & {
    identity?: coda.Identity;
    type: coda.ValueType.Object;
};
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
    };
    readonly displayProperty: "address";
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
export declare const InvestorSchema: {
    readonly properties: {
        readonly name: {
            readonly type: coda.ValueType.String;
        };
        readonly cash: {
            readonly type: coda.ValueType.Number;
        };
        readonly monthlyIncome: {
            readonly type: coda.ValueType.Number;
        };
        readonly monthlyExpenses: {
            readonly type: coda.ValueType.Number;
        };
    };
    readonly displayProperty: "name";
} & {
    identity?: coda.Identity;
    type: coda.ValueType.Object;
};
export declare const DealSchema: {
    readonly properties: {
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
        };
        readonly downPayment: {
            readonly type: coda.ValueType.Number;
        };
        readonly monthlyPropertyExpense: {
            readonly type: coda.ValueType.Number;
        };
        readonly monthlyPropertyIncome: {
            readonly type: coda.ValueType.Number;
        };
        readonly postDealCash: {
            readonly type: coda.ValueType.Number;
        };
        readonly annualPercentRate: {
            readonly type: coda.ValueType.Number;
        };
    };
    readonly displayProperty: "postDealCash";
} & {
    identity?: coda.Identity;
    type: coda.ValueType.Object;
};
//# sourceMappingURL=schemas.d.ts.map