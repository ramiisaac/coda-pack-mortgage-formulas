import { Property, PropertyInput } from './types';
import { formatAddress } from '../common/utils';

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