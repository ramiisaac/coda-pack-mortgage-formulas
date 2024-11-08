import { amortizeLifePayments } from './amortizeLifePayments';
import { mortgageProgramConfig } from '../config/mortgageProgramConfig';
import { MortgageInput, MortgagePayments } from '../types';

/**
 * Calculates the mortgage payment details.
 * @param mortgageInput - Input data for the mortgage
 * @returns Mortgage payment details
 */
export const calculateMortgagePayment = (mortgageInput: MortgageInput): MortgagePayments => {
    const amortizationTable = amortizeLifePayments(mortgageInput);
    const mortgageProgram = mortgageInput.mortgageProgram;
    const initialRateMonths = mortgageProgramConfig[mortgageProgram].initialRateMonths;

    const rateProgression = amortizationTable.map((period) => period.rate);
    const periodicPaymentProgression = amortizationTable.map((period) => period.payment);
    const periodicInterestProgression = amortizationTable.map((period) => period.interest);
    const totalInterest = periodicInterestProgression.reduce((acc, curr) => acc + curr, 0);
    const loanAmount = mortgageInput.loanAmount;

    return {
        initialPeriodicPayment: amortizationTable[0].payment,
        initialAdjustedPeriodicPayment: initialRateMonths
            ? amortizationTable[initialRateMonths].payment
            : amortizationTable[0].payment,
        lifeCappedAdjustedPeriodicPayment: initialRateMonths
            ? Math.max(...periodicPaymentProgression)
            : amortizationTable[0].payment,
        rateProgression,
        periodicPaymentProgression,
        totalInterest,
        interestToPrincipalRatio: totalInterest / loanAmount,
        amortizationTable,
    };
}; 