"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.amortizePeriodicPayments = void 0;
const calculatePeriodicPayment_1 = require("./calculatePeriodicPayment");
/**
 * Generates an amortization table based on the provided context.
 * @param amortizationContext - Context for amortization calculations
 * @returns An array of AmortizedPeriodicFlow objects
 */
const amortizePeriodicPayments = (amortizationContext) => {
    const { startingPeriod, periodBeginningBalance, interestRate, loanLifeInMonths, periodsCount, paymentFreqPerYear, interestOnly, } = amortizationContext;
    const periodicPayment = (0, calculatePeriodicPayment_1.calculatePeriodicPayments)({
        loanAmount: periodBeginningBalance,
        interestRate,
        loanLifeInMonths,
        paymentFreqPerYear,
        interestOnly,
    });
    const amortizationTable = [
        {
            period: startingPeriod,
            payment: periodicPayment,
            rate: interestRate,
            interest: (interestRate / paymentFreqPerYear) * periodBeginningBalance,
            principal: periodicPayment - (interestRate / paymentFreqPerYear) * periodBeginningBalance,
            periodEndingBalance: periodBeginningBalance - (periodicPayment - (interestRate / paymentFreqPerYear) * periodBeginningBalance),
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
exports.amortizePeriodicPayments = amortizePeriodicPayments;
//# sourceMappingURL=amortizePeriodicPayments.js.map