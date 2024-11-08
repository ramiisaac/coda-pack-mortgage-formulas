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
export declare const calculatePeriodicPayments: (paymentsContext: PaymentsContext) => number;
//# sourceMappingURL=calculatePeriodicPayment.d.ts.map