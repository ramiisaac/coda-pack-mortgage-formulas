import { AmortizedPeriodicFlow } from '../types';
/**
 * Interface representing the context for amortization.
 */
export interface AmortizationContext {
    startingPeriod: number;
    periodBeginningBalance: number;
    interestRate: number;
    loanLifeInMonths: number;
    periodsCount: number;
    paymentFreqPerYear: number;
    interestOnly: boolean;
}
/**
 * Generates an amortization table based on the provided context.
 * @param amortizationContext - Context for amortization calculations
 * @returns An array of AmortizedPeriodicFlow objects
 */
export declare const amortizePeriodicPayments: (amortizationContext: AmortizationContext) => AmortizedPeriodicFlow[];
//# sourceMappingURL=amortizePeriodicPayments.d.ts.map