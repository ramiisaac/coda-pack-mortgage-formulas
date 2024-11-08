import { calculateMortgagePayment } from './calculations/mortgagePayment';
import { Mortgage, MortgageInput } from './types';

/**
 * Creates a Mortgage object based on the provided MortgageInput.
 * @param mortgageInput - Input data for creating a mortgage
 * @returns A new Mortgage object
 */
export const createMortgage = (mortgageInput: MortgageInput): Mortgage => {
    const mortgagePayments = calculateMortgagePayment(mortgageInput);
    return {
        ...mortgageInput,
        ...mortgagePayments,
    };
}; 