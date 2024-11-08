import { PropertyType } from '../common/types';
/**
 * Interface representing a Property.
 */
export interface Property extends PropertyInput {
    address: string;
    monthlyTax: number;
    monthlyInsurance: number;
    pricePerSqft: number;
}
/**
 * Interface representing input data for creating a Property.
 */
export interface PropertyInput {
    id: string;
    street: string;
    apt?: string;
    city: string;
    state: string;
    zipCode: string;
    type: PropertyType;
    fairValue: number;
    askingPrice: number;
    sqft: number;
    bedrooms: number | null;
    bathrooms: number | null;
    monthlyHOA: number | null;
    annualTax: number;
    monthlyRent: number;
    annualAppreciation: number;
    annualInsurance: number;
}
//# sourceMappingURL=types.d.ts.map