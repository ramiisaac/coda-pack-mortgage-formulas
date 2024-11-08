/**
 * Interface representing the context for calculating payments.
 */
export interface PaymentsContext {
    loanAmount: number;
    interestRate: number;
    paymentFreqPerYear: number;
    loanLifeInMonths: number;
    interestOnly: boolean;
}

/**
 * Calculates the periodic payment based on the provided context.
 * @param paymentsContext - Context for payment calculations
 * @returns The calculated periodic payment
 */
export const calculatePeriodicPayments = (paymentsContext: PaymentsContext): number => {
    const { loanAmount, interestRate, paymentFreqPerYear, loanLifeInMonths, interestOnly } = paymentsContext;
    const periodicRate: number = interestRate / paymentFreqPerYear;
    const totalPayments = (loanLifeInMonths / 12) * paymentFreqPerYear;

    return interestOnly
        ? loanAmount * periodicRate
        : loanAmount *
              (periodicRate * Math.pow(1 + periodicRate, totalPayments)) /
              (Math.pow(1 + periodicRate, totalPayments) - 1);
}; 