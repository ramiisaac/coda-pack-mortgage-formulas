// Path: src/lib/investors/types.ts
// Description: Investor types

import { OccupancyType } from '../common/types';
import { MortgageProgram } from '../mortgages/types';

/**
 * Interface representing an Investor.
 */
export interface Investor extends InvestorInput {
    monthlyPreTaxIncome: number;
    monthlyPostTaxIncome: number;
}

/**
 * Interface representing input data for creating an Investor.
 */
export interface InvestorInput {
    name: string;
    cash: number;
    annualIncome: number;
    taxRate: number;
    monthlyFixedExpense: number;
    monthlyVariableExpense: number;
    qualifiedMortgageRate: {
        [key in OccupancyType]?: {
            [key in MortgageProgram]?: {
                interestRate: number;
            }
        }
    };
}

export interface InvestorQualifiedMortgage {
    occupancy: OccupancyType;
    mortgageProgram: MortgageProgram;
}