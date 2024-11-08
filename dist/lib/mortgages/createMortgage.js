"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createMortgage = void 0;
const mortgagePayment_1 = require("./calculations/mortgagePayment");
/**
 * Creates a Mortgage object based on the provided MortgageInput.
 * @param mortgageInput - Input data for creating a mortgage
 * @returns A new Mortgage object
 */
const createMortgage = (mortgageInput) => {
    const mortgagePayments = (0, mortgagePayment_1.calculateMortgagePayment)(mortgageInput);
    return Object.assign(Object.assign({}, mortgageInput), mortgagePayments);
};
exports.createMortgage = createMortgage;
//# sourceMappingURL=createMortgage.js.map