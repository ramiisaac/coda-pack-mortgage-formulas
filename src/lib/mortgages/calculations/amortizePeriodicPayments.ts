import { calculatePeriodicPayments } from './calculatePeriodicPayment';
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
export const amortizePeriodicPayments = (
    amortizationContext: AmortizationContext
): AmortizedPeriodicFlow[] => {
    const {
        startingPeriod,
        periodBeginningBalance,
        interestRate,
        loanLifeInMonths,
        periodsCount,
        paymentFreqPerYear,
        interestOnly,
    } = amortizationContext;

    const periodicPayment: number = calculatePeriodicPayments({
        loanAmount: periodBeginningBalance,
        interestRate,
        loanLifeInMonths,
        paymentFreqPerYear,
        interestOnly,
    });

    const amortizationTable: AmortizedPeriodicFlow[] = [
        {
            period: startingPeriod,
            payment: periodicPayment,
            rate: interestRate,
            interest: (interestRate / paymentFreqPerYear) * periodBeginningBalance,
            principal: periodicPayment - (interestRate / paymentFreqPerYear) * periodBeginningBalance,
            periodEndingBalance:
                periodBeginningBalance - (periodicPayment - (interestRate / paymentFreqPerYear) * periodBeginningBalance),
        },
    ];

    for (let i = 1; i < periodsCount; i++) {
        const lastFlow = amortizationTable[amortizationTable.length - 1];
        const beginningBalance = lastFlow.periodEndingBalance;
        const currentInterest = (interestRate / paymentFreqPerYear) * beginningBalance;
        const currentPrincipal = periodicPayment - currentInterest;
        const endingBalance = beginningBalance - currentPrincipal;

        amortizationTable.push({
            period: lastFlow.period + 1,
            payment: periodicPayment,
            rate: interestRate,
            interest: currentInterest,
            principal: currentPrincipal,
            periodEndingBalance: endingBalance,
        });
    }

    return amortizationTable;
}; 