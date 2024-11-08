"use strict";
// Path: src/lib/investors/createInvestor.ts
// Description: Create investors
Object.defineProperty(exports, "__esModule", { value: true });
exports.createInvestor = void 0;
/**
 * Creates an Investor object based on the provided InvestorInput.
 * @param investorInput - Input data for creating an investor
 * @returns A new Investor object
 */
const createInvestor = (investorInput) => {
    const { annualIncome, taxRate } = investorInput;
    const monthlyPreTaxIncome = annualIncome / 12;
    const discountedRate = 1 - taxRate;
    const monthlyPostTaxIncome = monthlyPreTaxIncome * discountedRate;
    return Object.assign({ monthlyPreTaxIncome,
        monthlyPostTaxIncome }, investorInput);
};
exports.createInvestor = createInvestor;
//# sourceMappingURL=createInvestor.js.map