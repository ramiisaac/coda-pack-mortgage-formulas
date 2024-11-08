"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.calculateMortgagePayment = void 0;
const amortizeLifePayments_1 = require("./amortizeLifePayments");
const mortgageProgramConfig_1 = require("../config/mortgageProgramConfig");
/**
 * Calculates the mortgage payment details.
 * @param mortgageInput - Input data for the mortgage
 * @returns Mortgage payment details
 */
const calculateMortgagePayment = (mortgageInput) => {
    const amortizationTable = (0, amortizeLifePayments_1.amortizeLifePayments)(mortgageInput);
    const mortgageProgram = mortgageInput.mortgageProgram;
    const initialRateMonths = mortgageProgramConfig_1.mortgageProgramConfig[mortgageProgram].initialRateMonths;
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
exports.calculateMortgagePayment = calculateMortgagePayment;
//# sourceMappingURL=mortgagePayment.js.map