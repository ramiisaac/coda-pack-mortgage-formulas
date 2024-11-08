"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.calculatePeriodicPayments = void 0;
/**
 * Calculates the periodic payment based on the provided context.
 * @param paymentsContext - Context for payment calculations
 * @returns The calculated periodic payment
 */
const calculatePeriodicPayments = (paymentsContext) => {
    const { loanAmount, interestRate, paymentFreqPerYear, loanLifeInMonths, interestOnly } = paymentsContext;
    const periodicRate = interestRate / paymentFreqPerYear;
    const totalPayments = (loanLifeInMonths / 12) * paymentFreqPerYear;
    return interestOnly
        ? loanAmount * periodicRate
        : loanAmount *
            (periodicRate * Math.pow(1 + periodicRate, totalPayments)) /
            (Math.pow(1 + periodicRate, totalPayments) - 1);
};
exports.calculatePeriodicPayments = calculatePeriodicPayments;
//# sourceMappingURL=calculatePeriodicPayment.js.map