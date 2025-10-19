// Path: src/lib/investors/createInvestor.ts
// Description: Create investors

import { Investor, InvestorInput } from './types';
import { requirePositive, requireDefined, requireInRange } from '../core/validators';
import { ValidationError } from '../core/validation-error';
import { VALIDATION_LIMITS } from '../config/constants';

/**
 * Creates an Investor object based on the provided InvestorInput.
 * @param investorInput - Input data for creating an investor
 * @returns A new Investor object
 */
export const createInvestor = (investorInput: InvestorInput): Investor => {
    const { annualIncome, taxRate, name, cash, monthlyFixedExpense, monthlyVariableExpense } = investorInput;
    try {
        requireDefined(name, 'name');
        requirePositive(cash, 'cash');
        requirePositive(annualIncome, 'annualIncome');
        requirePositive(monthlyFixedExpense, 'monthlyFixedExpense');
        requirePositive(monthlyVariableExpense, 'monthlyVariableExpense');
        requireInRange(taxRate, 'taxRate', 0, VALIDATION_LIMITS.MAX_TAX_RATE);
    } catch (e) {
        if (e instanceof ValidationError) throw e; 
        else throw new ValidationError('Invalid investor input');
    }
    
    const monthlyPreTaxIncome: number = annualIncome / 12;
    const discountedRate: number = 1 - taxRate;
    const monthlyPostTaxIncome: number = monthlyPreTaxIncome * discountedRate;

    return {
        monthlyPreTaxIncome,
        monthlyPostTaxIncome,
        ...investorInput,
    };
};