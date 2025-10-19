"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createMortgage = void 0;
const mortgagePayment_1 = require("./calculations/mortgagePayment");
const validators_1 = require("../core/validators");
const validation_error_1 = require("../core/validation-error");
/**
 * Creates a Mortgage object based on the provided MortgageInput.
 * @param mortgageInput - Input data for creating a mortgage
 * @returns A new Mortgage object
 */
const createMortgage = (mortgageInput) => {
    const { loanAmount, interestRate, mortgageProgram } = mortgageInput;
    try {
        (0, validators_1.requireValidLoanAmount)(loanAmount);
        (0, validators_1.requireValidInterestRate)(interestRate);
        (0, validators_1.requireDefined)(mortgageProgram, 'mortgageProgram');
    }
    catch (e) {
        if (e instanceof validation_error_1.ValidationError)
            throw e;
        else
            throw new validation_error_1.ValidationError('Invalid mortgage input');
    }
    const mortgagePayments = (0, mortgagePayment_1.calculateMortgagePayment)(mortgageInput);
    return Object.assign(Object.assign({}, mortgageInput), mortgagePayments);
};
exports.createMortgage = createMortgage;
//# sourceMappingURL=createMortgage.js.map