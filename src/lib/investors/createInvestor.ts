// Path: src/lib/investors/createInvestor.ts
// Description: Create investors

import { Investor, InvestorInput } from './types';

/**
 * Creates an Investor object based on the provided InvestorInput.
 * @param investorInput - Input data for creating an investor
 * @returns A new Investor object
 */
export const createInvestor = (investorInput: InvestorInput): Investor => {
    const { annualIncome, taxRate } = investorInput;
    const monthlyPreTaxIncome: number = annualIncome / 12;
    const discountedRate: number = 1 - taxRate;
    const monthlyPostTaxIncome: number = monthlyPreTaxIncome * discountedRate;

    return {
        monthlyPreTaxIncome,
        monthlyPostTaxIncome,
        ...investorInput,
    };
};