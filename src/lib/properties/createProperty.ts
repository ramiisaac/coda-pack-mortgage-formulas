import { Property, PropertyInput } from './types';
import { formatAddress } from '../common/utils';
import { requirePositive, requireDefined } from '../core/validators';
import { ValidationError } from '../core/validation-error';

export const createProperty = (propertyInput: PropertyInput): Property => {
    const {
        street,
        apt,
        city,
        state,
        zipCode,
        annualTax,
        askingPrice,
        sqft,
        fairValue,
        annualInsurance,
    } = propertyInput;

    // Basic validation (lightweight, throws ValidationError on failure)
    try {
        [street, city, state, zipCode].forEach((v, i) => requireDefined(v, ['street','city','state','zipCode'][i]));
        requirePositive(annualTax, 'annualTax');
        requirePositive(askingPrice, 'askingPrice');
        requirePositive(sqft, 'sqft');
        requirePositive(annualInsurance, 'annualInsurance');
    } catch (e) {
        if (e instanceof ValidationError) throw e; else throw new ValidationError('Invalid property input');
    }

    const address = formatAddress(street, apt, city, state, zipCode);
    const monthlyTax = annualTax / 12;
    const pricePerSqft = askingPrice / sqft;
    const monthlyInsurance = annualInsurance / 12;

    return {
        address,
        monthlyTax,
        pricePerSqft,
        monthlyInsurance,
        ...propertyInput,
        fairValue: fairValue ?? askingPrice,
    };
}; 