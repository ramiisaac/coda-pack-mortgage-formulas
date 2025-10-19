import { calculateMortgagePayment } from './calculations/mortgagePayment';
import { Mortgage, MortgageInput } from './types';
import { requireValidLoanAmount, requireValidInterestRate, requireDefined } from '../core/validators';
import { ValidationError } from '../core/validation-error';

/**
 * Creates a Mortgage object based on the provided MortgageInput.
 * @param mortgageInput - Input data for creating a mortgage
 * @returns A new Mortgage object
 */
export const createMortgage = (mortgageInput: MortgageInput): Mortgage => {
    const { loanAmount, interestRate, mortgageProgram } = mortgageInput;
    
    try {
        requireValidLoanAmount(loanAmount);
        requireValidInterestRate(interestRate);
        requireDefined(mortgageProgram, 'mortgageProgram');
    } catch (e) {
        if (e instanceof ValidationError) throw e;
        else throw new ValidationError('Invalid mortgage input');
    }
    
    const mortgagePayments = calculateMortgagePayment(mortgageInput);
    return {
        ...mortgageInput,
        ...mortgagePayments,
    };
};