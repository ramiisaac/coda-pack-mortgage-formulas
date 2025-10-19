"use strict";
// Path: src/lib/investors/createInvestor.ts
// Description: Create investors
Object.defineProperty(exports, "__esModule", { value: true });
exports.createInvestor = void 0;
const validators_1 = require("../core/validators");
const validation_error_1 = require("../core/validation-error");
const constants_1 = require("../config/constants");
/**
 * Creates an Investor object based on the provided InvestorInput.
 * @param investorInput - Input data for creating an investor
 * @returns A new Investor object
 */
const createInvestor = (investorInput) => {
    const { annualIncome, taxRate, name, cash, monthlyFixedExpense, monthlyVariableExpense } = investorInput;
    try {
        (0, validators_1.requireDefined)(name, 'name');
        (0, validators_1.requirePositive)(cash, 'cash');
        (0, validators_1.requirePositive)(annualIncome, 'annualIncome');
        (0, validators_1.requirePositive)(monthlyFixedExpense, 'monthlyFixedExpense');
        (0, validators_1.requirePositive)(monthlyVariableExpense, 'monthlyVariableExpense');
        (0, validators_1.requireInRange)(taxRate, 'taxRate', 0, constants_1.VALIDATION_LIMITS.MAX_TAX_RATE);
    }
    catch (e) {
        if (e instanceof validation_error_1.ValidationError)
            throw e;
        else
            throw new validation_error_1.ValidationError('Invalid investor input');
    }
    const monthlyPreTaxIncome = annualIncome / 12;
    const discountedRate = 1 - taxRate;
    const monthlyPostTaxIncome = monthlyPreTaxIncome * discountedRate;
    return Object.assign({ monthlyPreTaxIncome,
        monthlyPostTaxIncome }, investorInput);
};
exports.createInvestor = createInvestor;
//# sourceMappingURL=createInvestor.js.map